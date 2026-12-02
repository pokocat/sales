export type CpsIdentityType = "mcn" | "leader";

export interface CpsChannelAccount {
  id: string;
  channel: "wechat_shop" | "taobao_union" | "jd_union" | "douyin_union";
  identityType: CpsIdentityType;
  accountName: string;
  accountId: string;
  authorizationStatus: "active" | "pending" | "expired" | "permission_denied";
  relationChainStatus: "valid" | "missing" | "expired";
  permissionScopes: string[];
  expiresAt: string;
  isDefault: boolean;
}

const STORAGE_KEY = "platform-cps-channel-accounts";

export const CPS_CHANNEL_LABELS: Record<CpsChannelAccount["channel"], string> = {
  wechat_shop: "微信小店 CPS",
  taobao_union: "淘宝联盟",
  jd_union: "京东联盟",
  douyin_union: "抖音精选联盟",
};

export const readCpsChannelAccounts = (): CpsChannelAccount[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveCpsChannelAccounts = (accounts: CpsChannelAccount[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // 预览环境可能禁用存储，不影响页面继续使用。
  }
};

export const isWechatCpsProduct = (product: any): boolean => {
  if (product?.supplyMethods && !Array.isArray(product.supplyMethods) && typeof product.supplyMethods === "object") {
    const cps = product.supplyMethods.cps;
    if (cps?.enabled) return !cps.platform || /wechat|微信|video/i.test(String(cps.platform));
  }
  const methods = Array.isArray(product?.supplyMethods)
    ? product.supplyMethods.map(String)
    : product?.supplyMethod
      ? [String(product.supplyMethod)]
      : [];
  const channels = Array.isArray(product?.cpsChannels) ? product.cpsChannels.map(String) : [];
  return product?.productType === "cps"
    ? channels.length === 0 || channels.some((channel) => /wechat|微信|video/i.test(channel))
    : methods.some((method) => /微信小店|视频号.*分销|wechat.*cps/i.test(method))
      || channels.some((channel) => /wechat|微信/i.test(channel));
};

export const hasValidWechatCpsAccount = (): boolean => {
  return readCpsChannelAccounts().some((account) =>
    account.channel === "wechat_shop" &&
    account.authorizationStatus === "active" &&
    account.relationChainStatus === "valid" &&
    account.permissionScopes.includes("relation_chain:create") &&
    account.permissionScopes.includes("commission:write")
  );
};

export const getDefaultWechatCpsAccount = (): CpsChannelAccount | undefined => {
  return readCpsChannelAccounts().find((account) => account.channel === "wechat_shop" && account.isDefault);
};
