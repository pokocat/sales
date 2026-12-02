# MiniAgentPurchase.tsx 修复指南

## 问题描述
文件中存在重复的代码块和乱码，导致JSX解析错误：
- **第一个List Drawer**（2224-2367行）：包含乱码"���踪物流"和残留的order.status代码
- **重复的Bottom Checkout Bar**（2370-2437行）
- **重复的Checkout Modal**（2439-2574行）

## 修复步骤

### 方法1：手动删除（最简单）
1. 打开 `/components/miniapp/MiniAgentPurchase.tsx`
2. 定位到第 **2224行**（`{/* List Drawer - 进货清单抽屉 */}`）
3. **选中并删除从2224行到2575行**的所有内容
4. 保存文件

### 方法2：使用编辑器的"转到行"功能
1. VSCode: 按 `Ctrl+G`（Mac: `Cmd+G`）
2. 输入 `2224` 并回车
3. 按住 `Shift`，再按 `Ctrl+G`
4. 输入 `2575` 并回车
5. 按 `Delete` 键删除选中内容
6. 保存

### 方法3：使用Node.js脚本（自动化）
创建一个临时文件 `fix.js`：

```javascript
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'components/miniapp/MiniAgentPurchase.tsx');
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

// 删除2224-2575行（数组索引从0开始，所以是2223-2574）
const fixedLines = [
  ...lines.slice(0, 2223),
  ...lines.slice(2575)
];

fs.writeFileSync(filePath, fixedLines.join('\n'), 'utf-8');
console.log('✅ 修复完成！');
```

然后运行：
```bash
node fix.js
```

## 验证修复
修复后，文件应该：
- ✅ 只有一个List Drawer（在原2576行位置）
- ✅ 只有一个Bottom Checkout Bar（在原2176行位置）
- ✅ 没有乱码字符
- ✅ JSX结构完整

## 预期结果
删除后，文件将从约2837行减少到约2485行，应用应该能够正常打开。
