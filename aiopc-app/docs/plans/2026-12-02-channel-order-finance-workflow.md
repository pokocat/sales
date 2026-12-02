---
intent: 统一渠道商订单中心与财务明细的视觉层级，复用平台供应结算页的结算式结构并保持渠道商收益口径
success_criteria: 订单中心与财务明细完成统一排版，结算周期/状态/对账/提现交互可用，构建和浏览器预览通过
risk_level: low
auto_approve: false
dirty_worktree: allow
worktree: false
branch: master
---

## Steps

- [ ] **Step 1: 盘点渠道商页面现有结构与数据边界**
action: 阅读 `src/app/components/miniapp/AgentDataPages.tsx`、`src/app/components/miniapp/AgentPages.tsx` 及其关联财务组件，确认订单中心三类视图、状态筛选、收单渠道筛选、收益字段、详情抽屉和提现导航的现有实现；记录本次只允许调整的展示边界。
loop: false
max_iterations: 1
verify:
  type: shell
  command: grep -R "我的收单\|团队订单\|旗下出货\|待结算\|提现" src/app/components/miniapp/AgentDataPages.tsx src/app/components/miniapp/AgentPages.tsx src/app/components/miniapp/MiniSupplierFinancePages.tsx

- [ ] **Step 2: 优化渠道商订单中心的结算式布局**
action: 在现有渠道商订单中心组件中，将顶部统计、三类业务视图、收单渠道筛选、状态筛选和订单列表调整为与平台供应结算页一致的浅灰背景、荧光绿汇总头部、白色卡片、紧凑数字和状态徽标层级；保留“我的收单”才显示渠道筛选、三个 tab 的现有状态切换和订单详情行为。
loop: until npm run build succeeds
max_iterations: 3
verify:
  type: shell
  command: npm run build

- [ ] **Step 3: 将渠道商财务明细重组为收益结算页**
action: 在渠道商财务明细页面中，按现有渠道商收益数据重排为可用余额、待结算、冻结的顶部概览；以下方结算周期/结算单列表承载周期、金额、订单数、状态和日期；保留并接通详情抽屉、对账明细和提现入口，所有金额继续来自渠道商收益、佣金和提现数据，不引用供应商账款数据。
loop: until npm run build succeeds
max_iterations: 3
verify:
  type: shell
  command: npm run build

- [ ] **Step 4: 补全渠道账单到原订单的对账链路**
action: 在 AgentPages.tsx 从渠道订单示例明细计算账单及退款扣回、调整，补充收益来源筛选、账单预计或实际结算日期、冻结原因及独立提现记录；通过 MiniAppRender.tsx 将订单编号和视图传给 AgentDataPages.tsx，打开原单后返回对应账单。不接入真实资金服务，不变更其他角色。
loop: false
max_iterations: 1
verify:
  type: browser
  url: http://127.0.0.1:5185/?view=mobile
  check: 对账总额等于订单收益减退款加调整；点击原订单后显示对应订单，返回后恢复账单；演示提现仅更新冻结及提现记录

- [ ] **Step 5: 验证订单与财务页面交互和视觉结果**
action: 启动或复用本地 Vite 服务，分别打开渠道商订单中心和财务明细的现有预览入口；检查顶部概览、订单视图切换、状态/渠道筛选、结算周期列表、详情抽屉和提现入口，并查看控制台无运行时错误。
loop: false
max_iterations: 1
verify:
  type: browser
  url: http://127.0.0.1:5185/?view=mobile
  check: 渠道商订单中心和财务明细均可进入；页面使用统一结算式排版；筛选、详情抽屉和提现入口可操作；无空白页或 error-level 控制台错误

- [ ] **Step 6: 完成代码质量检查**
action: 对本次修改执行差异检查，确认没有调试输出、未使用导入、格式错误或无关文件变更，并复核业务口径没有引用平台供应商结算字段。
loop: false
max_iterations: 1
verify:
  - type: shell
    command: git diff --check
  - type: shell
    command: npm run build
