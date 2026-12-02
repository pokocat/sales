---
intent: Keep platform order handling in order management, route only purchase-required orders into procurement with their source context, and return stocked orders to pending shipment after receipt.
success_criteria: Platform orders can be handled with cloud or physical warehouse fulfillment without leaving order management; single and batch purchase actions open linked procurement with source-order context; supplier delivery destinations are stored on platform purchase orders rather than modeled as a supplier-direct fulfillment mode; and purchase completion returns affected source orders to the correct fulfillment state.
risk_level: medium
auto_approve: true
worktree: host
dirty_worktree: allow
---

## Steps

- [ ] **Step 1: Define purchase-handoff intent and source-order contract**
action: In src/app/components/miniapp/projectData.ts, add a module-level purchase handoff intent for platform orders. The intent must carry sourceOrderId, productId, product name, product image when available, quantity, recipient name and city, order source, optional linkedOrderId, and the permitted procurement modes stock and/or dropship. Export a setter and clear the intent after a completed handoff.
loop: false
max_iterations: 1
verify: npm run build
gate: auto

- [ ] **Step 2: Normalize platform order fulfillment names and status choices**
action: In src/app/components/miniapp/MiniAppRender.tsx, replace the displayed and stored physical fulfillment variants 自营仓发货 and 转门店发货 with the single fulfillment value 实体仓发货, and replace their logistics output with 实体仓出库. Keep 云仓发货, 实体仓发货, 采购入仓, and 延期等货 as order outcomes. Supplier delivery destination is configured on the platform purchase order; it is not a separate order fulfillment mode. Do not add physical address, address tag, warehouse owner, or other warehouse-detail fields to PlatformOrderRow.
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 3: Add a purchase action from platform order management**
action: In src/app/components/miniapp/MiniAppRender.tsx, change the purchase-required path in MiniPlatformOrderManagement so selecting a procurement option or clicking 去采购 creates the purchase handoff intent and navigates to s2b2c_purchase. Keep cloud warehouse and physical warehouse fulfillment actions inside order management. The order must remain linked by its original ID and transition to 采购处理中 while procurement is open; do not send non-procurement orders to the purchase page.
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 4: Consume platform-order context in procurement**
action: In src/app/components/miniapp/MiniAppRender.tsx and src/app/components/miniapp/MiniAgentPurchase.tsx, pass the purchase handoff context into MiniAgentPurchase. Preselect the source product and quantity, show the linked platform order reference, and distinguish single-order procurement from batch aggregation. Preserve CPS attribution as order-source context only; platform orders use the platform purchase-order flow, while ordinary product supply offers remain in the catalog.
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 5: Use the platform purchase-order flow for order replenishment**
action: In src/app/components/miniapp/MiniAgentPurchase.tsx, extend ProcurementOrder with an optional sourcePlatformOrderId and platform purchase context. Create a procurement record without immediately adding inventory or marking it arrived; completion must represent confirmed supply at the platform-designated destination. Do not create a separate supplier-direct mode for platform orders. Preserve the existing independent-cart purchase experience when no source platform order is present.
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 6: Return completed procurement results to the original platform order**
action: In src/app/components/miniapp/projectData.ts, src/app/components/miniapp/MiniAppRender.tsx, and src/app/components/miniapp/MiniAgentPurchase.tsx, add a purchase completion result channel keyed by sourcePlatformOrderId. When platform supply is confirmed, record the configured purchase destination and update each original platform order from its own fulfillment result; if inventory was received, return it to 待发货 and dispatch from stock. Clear the handoff and completion intents after the result is applied so a later order cannot consume stale data.
loop: until npm run build passes
max_iterations: 3
verify: npm run build
gate: auto

- [ ] **Step 7: Add focused automated behavior coverage**
action: Inspect the existing test tooling in package.json and add the smallest matching automated coverage for: physical warehouse fulfillment displays 实体仓发货 and 实体仓出库; single and batch purchase actions preserve their source order IDs and SKU data; platform procurement completion updates only the allocated source orders; and received inventory changes are applied once. Do not introduce a new test framework.
loop: until the discovered test command and npm run build pass
max_iterations: 3
verify:
  - type: shell
    command: npm run build
  - type: shell
    command: npm test -- --runInBand
gate: auto

- [ ] **Step 8: Verify the end-to-end mobile order flow**
action: Run the available local Vite preview and verify in the platform mobile workspace that order management keeps warehouse fulfillment local, purchase-required orders enter procurement with their context, and the two procurement completion paths return the expected platform order statuses.
loop: until all checks pass
max_iterations: 3
verify:
  - type: shell
    command: npm run build && git diff --check
  - type: browser
    url: http://localhost:5186/?view=mobile
    check: Platform order management can hand a purchase-required order to procurement and receive a stock or dropship completion result without losing its original order reference.
gate: auto
