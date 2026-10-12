---
intent: 将项目市场的打开小程序动作接入独立项目小程序容器，先完成财运便利店模板和安全降级页面
success_criteria: 项目小程序不再渲染 Boss 养成计划首页；财运便利店拥有独立品牌首页与底部导航；返回链路为项目小程序到项目详情到项目市场；未识别项目安全降级；Vite 构建通过
risk_level: medium
auto_approve: false
branch: master
worktree: false
dirty_worktree: allow
---

## Steps

- [ ] **Step 1: 建立项目小程序配置模型**
action: 在 `src/app/components/miniapp/projectData.ts` 中新增独立项目小程序的类型和配置映射，至少覆盖财运便利店及现有项目的安全默认配置；配置包含项目 ID、名称、品牌色、首页标题、副标题、底部导航、首屏模块类型和启用状态；不删除或改写现有项目业务字段。
loop: until 配置导出可被页面组件类型安全地读取
max_iterations: 3
verify: ./node_modules/.bin/tsc --noEmit --pretty false

- [ ] **Step 2: 创建独立项目小程序容器**
action: 新建 `src/app/components/miniapp/ProjectMiniAppShell.tsx`，实现独立项目小程序的页面状态容器；接收 `projectId` 和 `onBack`；根据项目 ID 读取配置；渲染项目品牌头部、财运便利店首页模板、独立的商品/内容页、订单占位页、我的占位页和底部导航；未知或未启用项目显示通用降级页面；不得调用 Boss 养成计划首页或改变 `MiniAppRender.tsx` 的业务状态。
loop: until 独立容器可用项目 ID 渲染并能在四个内部 Tab 间切换
max_iterations: 3
verify:
  type: artifact
  path: src/app/components/miniapp/ProjectMiniAppShell.tsx
  assert:
    kind: exists

- [ ] **Step 3: 接入项目详情的独立小程序入口**
action: 在 `src/app/components/miniapp/MiniProjectDetail.tsx` 中保留现有申请流程和返回逻辑，将“打开小程序/预览项目”的行为接入 `ProjectMiniAppShell`；进入时传递当前项目 ID，独立小程序返回时恢复当前项目详情；删除或绕开会把项目内容渲染到 Boss 养成计划首页的旧预览路径，但保留必要的项目详情展示。
loop: until 详情页进入独立小程序且返回回到同一项目详情
max_iterations: 3
verify: ./node_modules/.bin/tsc --noEmit --pretty false

- [ ] **Step 4: 保持市场卡片动作与独立入口一致**
action: 在 `src/app/components/miniapp/MiniProjectMarket.tsx` 中检查并调整“打开小程序”与“查看项目/申请/进入经营”的动作边界；打开小程序只进入对应项目的独立小程序入口，查看项目继续进入项目详情，进入经营继续保持原有经营路径；不修改 Boss 信息、一级 Tab、搜索筛选和用户现有快捷操作布局。
loop: until 三类动作的目标路径彼此独立且项目 ID 传递一致
max_iterations: 3
verify: ./node_modules/.bin/tsc --noEmit --pretty false

- [ ] **Step 5: 同步独立详情页副本**
action: 将阶段 1 对 `MiniProjectDetail.tsx` 的必要改动同步到 `../aiopc-minips/src/app/components/miniapp/MiniProjectDetail.tsx`、`../aiopc-site/src/app/components/miniapp/MiniProjectDetail.tsx` 和 `../aiopc-pc/src/app/components/miniapp/MiniProjectDetail.tsx`；只同步相关详情页文件，不覆盖其他项目的用户改动。
loop: false
verify: cmp src/app/components/miniapp/MiniProjectDetail.tsx ../aiopc-minips/src/app/components/miniapp/MiniProjectDetail.tsx && cmp src/app/components/miniapp/MiniProjectDetail.tsx ../aiopc-site/src/app/components/miniapp/MiniProjectDetail.tsx && cmp src/app/components/miniapp/MiniProjectDetail.tsx ../aiopc-pc/src/app/components/miniapp/MiniProjectDetail.tsx

- [ ] **Step 6: 构建并验证独立项目小程序流程**
action: 执行 TypeScript 检查和 Vite 生产构建；启动或复用开发服务器，验证项目市场打开财运便利店时显示独立首页、底部导航切换不进入 Boss 首页、返回顺序为独立小程序到项目详情到项目市场，并验证未知项目显示降级页。
loop: until 类型检查与构建通过且关键返回链路无阻塞错误
max_iterations: 3
verify:
  - type: shell
    command: ./node_modules/.bin/tsc --noEmit --pretty false
  - type: shell
    command: ./node_modules/.bin/vite build
  - type: browser
    url: http://localhost:5173/
    check: 项目市场进入财运便利店独立小程序，显示项目品牌首页和独立底部导航，返回链路恢复项目详情和项目市场
  gate: human
