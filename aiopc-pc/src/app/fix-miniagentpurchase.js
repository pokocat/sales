#!/usr/bin/env node
/**
 * 修复脚本：删除 MiniAgentPurchase.tsx 中的残留代码
 * 用法：node fix-miniagentpurchase.js
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'components/miniapp/MiniAgentPurchase.tsx');

console.log('🔧 开始修复 MiniAgentPurchase.tsx...');
console.log(`📂 文件路径: ${filePath}`);

try {
  // 读取文件
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  console.log(`📊 原始文件行数: ${lines.length}`);
  console.log(`❌ 将删除第 2224-2575 行的残留代码`);
  
  // 删除2224-2575行（数组索引从0开始，所以是lines[2223]到lines[2574]）
  const fixedLines = [
    ...lines.slice(0, 2223),  // 保留前2223行（0-2222）
    ...lines.slice(2575)       // 保留2576行及之后（从2575开始）
  ];
  
  console.log(`✅ 修复后行数: ${fixedLines.length}`);
  console.log(`📝 删除了 ${lines.length - fixedLines.length} 行残留代码`);
  
  // 写回文件
  fs.writeFileSync(filePath, fixedLines.join('\n'), 'utf-8');
  
  console.log('✨ 修复完成！文件已保存');
  console.log('\n下一步：');
  console.log('1. 检查应用是否能正常打开');
  console.log('2. 如有问题，请查看 /FIX_MiniAgentPurchase.md');
  
} catch (error) {
  console.error('❌ 修复失败:', error.message);
  process.exit(1);
}
