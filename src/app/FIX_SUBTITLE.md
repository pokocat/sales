# 实体仓副标题修复说明

## 问题
文件 `/components/miniapp/product/QuickSelectDialog.tsx` 第1967行存在编码问题，导致自动化工具无法修改。

## 需要修改的位置
**文件**: `/components/miniapp/product/QuickSelectDialog.tsx`
**行号**: 第1967行

## 当前内容
```tsx
<p className="text-[11px] text-gray-400">选择实体仓库地址 · 线下收货提货</p>
```

## 修改后内容
```tsx
<p className="text-[11px] text-gray-400">每个你的收货地址都是你的虚拟实体仓</p>
```

## 手动修改步骤
1. 打开文件 `/components/miniapp/product/QuickSelectDialog.tsx`
2. 定位到第1967行
3. 找到包含 "选择实体仓库地址" 的 `<p>` 标签
4. 将整行替换为：
   ```tsx
   <p className="text-[11px] text-gray-400">每个你的收货地址都是你的虚拟实体仓</p>
   ```
5. 保存文件

## 其他副标题状态
✅ 云仓副标题 (第1874行): 已成功更新为 "虚拟库存管理·支持多仓统一调度·实时查看总库存"
❌ 实体仓副标题 (第1967行): 需要手动修复
✅ 代理地址副标题 (第2041行): 已成功更新为 "直接发货给下级代理或下级代理的客户·速分销补货"
✅ 客户地址副标题 (第2112行): 已成功更新为 "直接发给终端客户·灵活配送地址"
