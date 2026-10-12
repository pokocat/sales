# 授权订单数据关系说明

## 核心实体

```text
PA / PJ：平台身份 / 项目授权申请
CO：渠道进货订单
WD：提货单（仅已有云仓货权的渠道向指定地址发起）
SO：零售客户订单
FO：履约出库单
PR：合并采购方案（平台一次批量处理动作，不是客户交易单）
PO：平台向供应商下达的采购单
PAY：支付记录
BATCH?：可选库存批次
BILL：供应商或佣金结算账单
```

## 关键关系

```text
授权申请 → 渠道进货订单 → 履约来源 → 出库单 → 结算
多个订单 → 合并采购方案 PR → 按商品/供应商/报价配置拆采购单 PO → 供应商按平台指定地址供货 → 入库存管理 → 回原订单逐单履约
零售订单 → 归属渠道 → 履约来源 → 出库单 → 渠道收益
提货单 WD → 发起渠道的云仓货权 → 校验收件信息 → 提货出库 → 原进货/入库关系
```

## 批次字段

`BATCH` 是可选关系。只有商品配置了批次管理，且进入仓库出库执行时才关联 `inventoryBatchId`；普通商品只扣 SKU 库存。

## 防重复规则

- 渠道进货付款后形成渠道货权，不等于平台欠款。
- 提货不重复收款、不重复占用授权门槛。
- 采购单必须关联来源订单和采购数量；一个订单可由库存和多张采购单共同满足。
- 供应商账单由采购单采购行汇总，来源订单只做追溯，不直接作为供应商应付款事实。
- 供应商仅为平台供货。`shipToType` 可为 `PLATFORM_CLOUD_WAREHOUSE`、`PLATFORM_PHYSICAL_WAREHOUSE`、`CHANNEL_ADDRESS`、`CHANNEL_RETAIL_CUSTOMER_ADDRESS`；指定地址仍保留采购单、来源订单和签收凭据。
- `WD` 必须校验 `ownerChannelId`、收件信息、云仓货权、可提数量和原入库来源；实体仓库存不产生云仓提货单。
- 订单行满足关系由履约分配明细表达：`sourceOrderLineId`、`sourceType=EXISTING_INVENTORY|PURCHASE_ORDER`、`warehouseId`、`quantity`、`purchaseOrderLineId?`、`fulfillmentAddressSnapshot`。
- 佣金账单必须由订单级明细汇总，不维护独立的手工金额。

## 流程图

- [授权订单数据关系图](13-authorization-order-data-map.html)
- [业务逻辑总说明](业务逻辑总说明.md)
