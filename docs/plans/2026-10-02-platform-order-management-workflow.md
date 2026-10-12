---
intent: 将平台订单管理重构为平台收到订单后的处理台与渠道履约监督台，并把授权、平台模式、我的订单、云仓待提货和供应商结算关联成一条可追踪链路
success_criteria: 平台订单管理提供待处理、全部订单、待渠道提货、渠道订单四个视图；平台订单可生成并持久关联进货采购订单；采购成本、来源和完成结果可双向回写；入云仓订单与云仓渠道货权及待提货数量同步；渠道未及时订货或发货可提醒；现有结算、供应商账单和采购订单详情关联保持可用；应用构建、路由审计和差异检查通过
risk_level: medium
auto_approve: false
worktree: host
dirty_worktree: allow
---

## Steps

- [ ] **Step 1: 建立实施基线并确认受保护改动**
action: 在当前工作区检查 git 状态、读取 docs/superpowers/specs/2026-10-02-platform-order-management-business-logic-design.md，并定位 MiniAppRender.tsx 中平台订单、采购详情、结算弹层和供应商账单关联区域；记录当前未提交改动范围，后续只在现有内容上增量修改，不回滚用户已有改动。
loop: false
max_iterations: 1
verify:
  - type: shell
    command: git status --short --branch
  - type: shell
    command: git diff --check
  - type: artifact
    path: docs/superpowers/specs/2026-10-02-platform-order-management-business-logic-design.md
    assert:
      kind: exists
gate: auto

- [ ] **Step 2: 梳理跨模块订单数据入口与回写边界**
action: 检查 src/app/components/miniapp/MiniAppRender.tsx、MiniAgentPurchase.tsx、MyOrdersTab.tsx、MiniAgentWarehouse.tsx、MiniProjectMarket.tsx、MiniProjectDetail.tsx 和 platform-build/PlatformMode.tsx，明确平台订单、采购订单、出货订单、下级订单、授权渠道和云仓库存当前由哪些 props、state 或 mock 数据承载；输出实现所需的最小字段变更清单，并避免新增平行订单状态机。
loop: false
max_iterations: 1
verify:
  - type: shell
    command: grep -RInE "PlatformOrderRow|platformOrderPurchaseIntent|sourcePlatformOrderId|procurementOrderIds|pendingPickup|onProcurementCompleted|orderMgmtIntent" src/app/components/miniapp --include='*.tsx' --include='*.ts'
  - type: shell
    command: npm run build

gate: auto

- [ ] **Step 3: 扩展平台订单的兼容数据模型**
action: 在 src/app/components/miniapp/MiniAppRender.tsx 中基于当前用户修改后的文件扩展 PlatformOrderRow 和平台订单 mock 数据：增加 orderKind、deliverTo、financeRequired、financeStatus、reminder 及可持久化的 procurementOrderIds 等字段；为旧数据提供兼容派生值；保留现有 settlementId、purchaseOrderId、采购详情和供应商账单关联字段；不再新增平台自营零售订单语义。
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 4: 将平台订单管理 Tab 迁移为四个业务视图**
action: 在 src/app/components/miniapp/MiniAppRender.tsx 的 MiniPlatformOrderManagement 中把旧的渠道订货、渠道流转、渠道经营展示迁移为待处理、全部订单、待渠道提货、渠道订单四个 Tab；待处理只聚合待确认、待财务确认和待发货；全部订单保留渠道进货单与代发单台账；待渠道提货按云仓订单筛选；渠道订单只展示渠道客户订单监控；同步更新汇总卡、帮助弹层、空状态和筛选文案，不删除现有订单详情及结算入口。
loop: until npm run build passes
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: ! grep -RInE "渠道流转|平台自营零售|自营零售" src/app/components/miniapp/MiniAppRender.tsx

gate: auto

- [ ] **Step 5: 把平台订单操作改为交付结果驱动**
action: 在 MiniPlatformOrderManagement 中重写订单状态展示、任务文案、主操作和详情操作：待确认进入确认/拒绝与可选财务确认；待发货显示备货中或确认发货；发货到地址进入已发货；发到云仓进入已入云仓并等待提货；待渠道提货提供提醒动作；渠道订单提供提醒订货和提醒发货；平台订单侧不展示待采购、采购中、待采购入库等内部采购状态，采购进度只通过关联单据和备货标记表达。
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 6: 完善平台订单到我的订单的采购意图与双向绑定**
action: 在 src/app/components/miniapp/MiniAppRender.tsx 和 src/app/components/miniapp/MiniAgentPurchase.tsx 中整理 platformOrderPurchaseIntent 消费流程：采购意图携带 single/batch 流程、sourcePlatformOrderId、产品、SKU、数量、收货信息和渠道归因；单笔进入订单进货方案，批量进入合并采购汇总/订单明细页；平台采购仅走采购入库模式，不提供供应商直发模式；创建采购订单后将生成的采购单号写回平台订单 procurementOrderIds；无来源订单的独立购物车采购流程保持不变。
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 7: 修正采购成本与采购完成回写**
action: 在 src/app/components/miniapp/MiniAgentPurchase.tsx 中确保平台订单触发的采购订单从来源商品或平台订单明细读取非零 unitPrice 和 totalCost；平台采购单按平台指定地址供货，只有确认到货/供货后才增加对应库存或回写来源订单履约；不创建 supplier-direct/dropship 采购分支；完成结果按 sourcePlatformOrderId 应用并清理已消费意图，避免下一笔订单读取陈旧结果。
loop: until npm run build passes
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: grep -RInE "sourcePlatformOrderId|unitPrice|totalCost|onProcurementCompleted|platformOrderPurchaseIntent" src/app/components/miniapp/MiniAgentPurchase.tsx src/app/components/miniapp/MiniAppRender.tsx

gate: auto

- [ ] **Step 8: 让我的订单明确区分进货、出货和下级订单来源**
action: 在 src/app/components/miniapp/MyOrdersTab.tsx 中为平台来源采购单补充来源标签、关联平台订单入口和采购完成后的状态展示；确保 procurement、sales、subordinate 三类订单仍使用现有订单池和操作逻辑；平台订单关联的出货或下级执行单可以反查来源订单；不把平台订单管理的交付状态复制成第二套采购状态机。
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 9: 联动云仓货权、待提货和渠道提货完成**
action: 在 src/app/components/miniapp/MiniAgentWarehouse.tsx 与 MiniAppRender.tsx 的平台订单回写逻辑中建立同源联动：云仓订单确认发货后增加对应渠道货权和 pendingPickup，平台订单进入待渠道提货；渠道提货操作减少 pendingPickup 并将平台订单更新为已提货/已完成；云仓仓储费、强制扣款仍只在云仓管理展示；对既有 mock 数据提供稳定的派生结果，避免重复增加库存或待提货数。
loop: until npm run build passes
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: grep -RInE "pendingPickup|inventoryBatches|lockedStock|已入云仓|待渠道提货|已提货" src/app/components/miniapp/MiniAgentWarehouse.tsx src/app/components/miniapp/MiniAppRender.tsx

gate: auto

- [ ] **Step 10: 接入授权渠道与平台模式的展示归因**
action: 在订单管理展示层复用项目市场已授权渠道和 PlatformMode 的 D1-D5/G1-G5 等级关系：订单链路显示授权渠道名称、渠道等级和递交关系；平台订单与渠道订单监控使用同一渠道身份来源；不改动申请授权、授权审核、平台模式已有页面结构，只补齐订单展示所需的兼容字段和跳转入口。
loop: until npm run build passes
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: grep -RInE "G1|G2|G3|G4|G5|D1|D2|D3|D4|D5|agentChain|授权" src/app/components/miniapp/MiniAppRender.tsx src/app/components/miniapp/MiniProjectMarket.tsx src/app/components/miniapp/platform-build/PlatformMode.tsx

gate: auto

- [ ] **Step 11: 保持采购、供应商账单与结算关联完整**
action: 在当前 MiniAppRender.tsx 采购订单详情、供应商账单、结算详情和平台订单关联区域进行兼容性检查并修复必要的类型或字段引用，使平台订单拆分到多家供应商时仍可分别查看采购单、供应商账单、成本明细和结算；不得删除或回滚 paymentView、commissionView、activeSheet、settlementActionLog、selectedPlatformOrderRow 及相关按钮和摘要展示。
loop: until npm run build passes
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: git diff --check

gate: auto

- [ ] **Step 12: 增加渠道订货与发货提醒**
action: 在 MiniPlatformOrderManagement 的渠道订单 Tab 中根据订单时间、是否已产生关联订货单和是否已发货派生待渠道订货、渠道处理中、渠道已发货、已完成；为超时订单显示提醒原因并记录 reminder 类型与时间；提醒动作只通知渠道，不创建平台采购单、不替渠道下单；保留渠道订单归因和跳转渠道管理入口。
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 13: 执行静态文案和路由一致性检查**
action: 检查平台订单管理和相关入口，清理与新方案冲突的“渠道流转”“平台自营零售”“待采购”“采购中”“待采购入库”等平台侧展示文案；运行小程序路由审计，确认订单管理、进货采购、云仓管理、项目市场和渠道管理入口仍可访问。
loop: until all checks pass
max_iterations: 3
verify:
  - type: shell
    command: npm run audit:miniapp-routes
  - type: shell
    command: ! grep -RInE "渠道流转|平台自营零售|自营零售|待采购|采购中|待采购入库" src/app/components/miniapp/MiniAppRender.tsx

gate: auto

- [ ] **Step 14: 完成构建、差异与端到端预览验收**
action: 启动现有 Vite 预览或复用可用本地服务，在移动端平台工作区验证四个订单 Tab、平台订单进入我的订单、采购完成回写、入云仓待提货、渠道提货完成、渠道催订货和催发货、供应商账单关联详情；同时确认近期用户修改的结算与采购详情区域仍可见且可交互。
loop: until all checks pass
max_iterations: 3
verify:
  - type: shell
    command: npm run build && npm run audit:miniapp-routes && git diff --check
  - type: browser
    url: http://localhost:5173/?view=mobile
    check: 平台订单管理可显示待处理、全部订单、待渠道提货、渠道订单四个视图；采购订单来源、云仓待提货和供应商账单关联可在详情中追踪
  - type: human-review
    check: 订单术语与进货采购“我的订单”一致，未出现平台自营零售或平台侧重复采购状态机，且现有结算与供应商账单改动未被覆盖
gate: human
