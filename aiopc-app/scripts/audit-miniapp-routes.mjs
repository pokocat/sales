import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";

const projectRoot = process.cwd();
const entryFile = path.join(
  projectRoot,
  "src/app/components/miniapp/MiniAppRender.tsx",
);
const sourceExtensions = ["", ".tsx", ".ts", ".jsx", ".js"];

const fail = (message) => {
  console.error(`✗ ${message}`);
  process.exitCode = 1;
};

const resolveSource = (source, importer) => {
  const basePath = path.resolve(path.dirname(importer), source);
  for (const extension of sourceExtensions) {
    const candidate = `${basePath}${extension}`;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  for (const extension of sourceExtensions.slice(1)) {
    const candidate = path.join(basePath, `index${extension}`);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
};

if (!fs.existsSync(entryFile)) {
  fail(`入口文件不存在：${path.relative(projectRoot, entryFile)}`);
  process.exit();
}

const source = fs.readFileSync(entryFile, "utf8");
let ast;
try {
  ast = parse(source, {
    sourceType: "module",
    plugins: ["jsx", "typescript"],
  });
} catch (error) {
  fail(
    `入口文件解析失败：${error.message}${error.loc ? `（第 ${error.loc.line} 行，第 ${error.loc.column} 列）` : ""}`,
  );
  process.exit();
}

const relativeImports = [];
const routeNames = new Set();
const walk = (node) => {
  if (!node || typeof node !== "object") return;
  if (node.type === "ImportDeclaration" && node.source?.value?.startsWith(".")) {
    relativeImports.push({ source: node.source.value, line: node.loc?.start.line });
  }
  if (
    node.type === "StringLiteral" &&
    typeof node.value === "string" &&
    node.value.length > 0
  ) {
    const parent = node.extra?.parent;
    if (parent?.type === "BinaryExpression") {
      routeNames.add(node.value);
    }
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object" && value.type) walk(value);
  }
};
walk(ast);

const missingImports = relativeImports
  .map((item) => ({ ...item, resolved: resolveSource(item.source, entryFile) }))
  .filter((item) => !item.resolved);

for (const item of missingImports) {
  fail(
    `相对导入不存在：${item.source}${item.line ? `（第 ${item.line} 行）` : ""}`,
  );
}

const routeComparisonPattern = /activePage\s*===\s*["'`]([^"'`]+)["'`]/g;
const routeAssignmentPattern = /setActivePage\(\s*["'`]([^"'`]+)["'`]\s*\)/g;
const referencedRoutes = new Set();
for (const pattern of [routeComparisonPattern, routeAssignmentPattern]) {
  for (const match of source.matchAll(pattern)) referencedRoutes.add(match[1]);
}

if (referencedRoutes.size === 0) {
  fail("没有找到 activePage 路由引用，请检查路由入口是否发生结构性变化");
}

const routeSummary = [...referencedRoutes].sort();
console.log(`✓ JSX/TSX 解析通过：${path.relative(projectRoot, entryFile)}`);
console.log(`✓ 相对导入检查通过：${relativeImports.length} 个`);
console.log(`✓ activePage 路由引用：${routeSummary.length} 个`);
console.log(routeSummary.map((route) => `  - ${route}`).join("\n"));

if (process.exitCode) {
  console.error("路由审计未通过");
} else {
  console.log("路由审计通过");
}
