#!/bin/bash
# 修复批量和筛选按钮样式的脚本

FILE="/components/miniapp/MiniSelectionPage.tsx"

echo "开始修复按钮样式..."

# 修改 1: 第353行 - 批量按钮（商品审核页面）
# bg-gray-100 → bg-[#EFF2E6]
sed -i "353s/bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}/bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white'}/g" "$FILE"

# 修改 2: 第358行 - 筛选按钮（商品审核页面）
# 对调三元运算符的两个分支
sed -i "358s/showFilters ? 'bg-black text-\[#CCFF00\] shadow-lg rotate-90 scale-105' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'/showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'/g" "$FILE"

echo "✅ 修复完成！"
echo ""
echo "修改内容："
echo "1. 第353行：批量按钮未激活时改为浅绿灰色 bg-[#EFF2E6]"
echo "2. 第358行：筛选按钮默认改为黑底黄字"
