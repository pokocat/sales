import React from "react";
import { PickupDialog } from "./PickupDialog";

interface ReplenishDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    marketPrice: number;
    sourceOriginalPrice: number;
    sourceMode: string;
    sourceName: string;
    sku?: string;
    productType?: string;
    tags?: string[];
    supplyMethod?: string;
    supplyMethods?: string[];
  };
}

/** 补货只保留业务入口，视觉和交互统一由采购弹窗维护。 */
export function ReplenishDialog({ open, onClose, product }: ReplenishDialogProps) {
  return (
    <PickupDialog
      open={open}
      onClose={onClose}
      flow="replenish"
      product={{
        id: product.id,
        name: product.name,
        image: product.image,
        stock: product.stock,
        sourceOriginalPrice: product.sourceOriginalPrice,
        sourceMode: product.sourceMode === "self" ? "self" : "dropship",
        sourceName: product.sourceName,
        type: "physical",
        productType: product.productType || "普通商品",
        sku: product.sku || product.id,
        tags: product.tags,
        supplyMethod: product.supplyMethod,
        supplyMethods: product.supplyMethods,
      }}
    />
  );
}
