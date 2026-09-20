---
intent: Make supplier-account order and supplier reconciliation cards open the correct settlement context.
success_criteria: Order cards open the related settlement order tab with the selected order visible, supplier cards open settlement summaries, operation buttons preserve their dedicated actions, and the application builds cleanly.
risk_level: low
auto_approve: true
worktree: host
dirty_worktree: allow
---

## Steps

- [ ] **Step 1: Add selected-order settlement state**
action: In src/app/components/miniapp/MiniAppRender.tsx, add state and an order-card handler so a clicked supplier purchase order opens its linked settlement in the orders tab with that order selected.
loop: false
max_iterations: 1
verify: npm run build
gate: auto

- [ ] **Step 2: Make supplier settlement cards open details**
action: In src/app/components/miniapp/MiniAppRender.tsx, make each supplier reconciliation card keyboard-accessible and clickable to open its settlement summary, while stopping propagation from its direct action button.
loop: false
max_iterations: 1
verify: npm run build
gate: auto

- [ ] **Step 3: Show selected order context in detail sheet**
action: In src/app/components/miniapp/MiniAppRender.tsx, highlight the selected order in the settlement orders tab and clear the selection when the sheet closes or another settlement is opened normally.
loop: false
max_iterations: 1
verify: npm run build
gate: auto

- [ ] **Step 4: Verify behavior and formatting**
action: Build the Vite application, check the diff for whitespace errors, and inspect the supplier-account interactions in the local preview when the application is accessible.
loop: until all checks pass
max_iterations: 3
verify:
  - type: shell
    command: npm run build && git diff --check
  - type: browser
    url: http://localhost:5186/
    check: Supplier-account order and reconciliation card interactions have accessible detail destinations.
gate: auto
