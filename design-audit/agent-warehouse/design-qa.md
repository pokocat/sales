# Direct Pickup White Flow QA

## Comparison Target

- Source direction: the existing white `立即进货` interaction pattern in `MiniAgentPurchase` / `QuickSelectDialog`.
- Implementation screenshot: `04-white-pickup-portal.png`.
- Viewport: iPhone 16 Pro Max preview at 85% zoom.
- State: 云仓管理 → 直接提货 → 调拨给下级代理.
- Scope: adapt the procurement dialog's white surface, sectioned form structure, and fixed action area to the distinct inventory-transfer workflow. This is a design-language match, not a pixel-for-pixel clone.

## Findings

No actionable P0, P1, or P2 differences remain within the approved scope.

- Fonts and typography: the title, compact helper copy, form labels, and summary use the existing mobile hierarchy; labels remain readable at the captured density.
- Spacing and layout rhythm: the dialog uses a white header, a light-gray scroll surface, separated white cards, and a stable footer. Product, quantity, and destination each have independent spacing, rather than blending into one long dark panel.
- Colors and visual tokens: white and neutral gray are the base; black remains the primary confirmation action and lime is reserved for selected state and priority tags.
- Image quality and assets: the real product image is retained, and the existing Lucide icon library is used for operational controls.
- Copy and content: the flow uses `调拨` language instead of procurement language: `调拨去向`, `调拨至我的仓`, `调拨给下级代理`, `配送至门店`, and `确认调拨`.

## Interaction Checks

- Quantity control respects the available stock and provides 1 / 5 / 10 / 20 quick choices.
- Selecting a lower-level agent reveals a separate receiver list rather than nesting buttons inside a mode button.
- The confirmation action remains disabled until an agent or a sufficiently complete delivery address is selected.
- The summary reflects the selected destination and remaining stock.
- The dialog renders through `miniapp-modal-root`, placing it above the preview editor's floating AI tool so the confirmation action is unobstructed.
- Selecting `配送至门店` reveals the same saved-address pattern used by `立即进货`: selected address summary, receiver/contact, full address, shipping fee, and a `更换地址` list.
- Address switching updates the transfer summary and shipping fee; `新增门店地址` opens the existing address form and the saved address is immediately selected after submission.
- The receiving section now follows the reference UI's `收货方式` hierarchy: help affordance in the heading, a destination card with a lime selected state, and the address list expanded inside the selected destination.
- All four reference destinations are now available in direct pickup: cloud warehouse, physical warehouse, lower-level agent, and customer address. Each expands its own selection surface and updates validation and the transfer summary.

## Patches Since Previous QA

- Rebuilt `warehouse/PickupDialog.tsx` as the white procurement-style transfer sheet.
- Added destination validation and an explicit transfer summary.
- Fixed cloud-warehouse card pricing with `sourceOriginalPrice`, `distributionPrice`, and `marketPrice`; removed the visible `¥NaN` state.
- Replaced the free-form store-address textarea with saved-address cards and connected the existing `AddAddressDialog` form for new store addresses.
- Matched the reference selected-address treatment with a black selected address card, lime icon/tag, compact address metadata, and inline shipping fee.
- Matched the four reference receiving-mode layouts, including cloud and physical warehouse cards, searchable agent selection, and customer-address recognition input.

## Follow-up Polish

- [P3] Replace the current three-agent mock list with the backend agent search and eligibility data when those contracts are available.
- [P3] Add a post-confirmation transfer-record state once the transfer API is connected.

final result: passed
