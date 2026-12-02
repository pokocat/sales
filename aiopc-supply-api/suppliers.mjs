// The supplier catalogue is the canonical seed for both platform clients.
// Fields intentionally match the mini-program supplier management contract.
export const platformSupplierSeeds = [
  {
    id: "P001-SUP001", companyName: "深圳市优品供应链有限公司", shortName: "张伟-优品", contact: "张伟",
    phone: "138-0000-1234", email: "zhangwei@youpin.com", address: "广东省深圳市南山区科技园",
    category: "电子产品", productType: "跨境电商", purchaseType: "一件代发", status: "pending",
    submittedDate: "2024-12-10", wechatName: "张伟-优品", wechatId: "zhangwei_s...",
    wechatAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
    referrerName: "李明", referrerId: "138****0001",
    referrerAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&h=120&fit=crop",
    auditStage: "申请", auditStatus: "待审核", uploadCount: 0, supplyCount: 0, listedCount: 0, onSaleCount: 0,
  },
  {
    id: "P001-SUP002", companyName: "广州创新科技供应商", shortName: "王芳-创新", contact: "王芳",
    phone: "139-0000-5678", email: "wangfang@cxtech.com", address: "广东省广州市天河区软件园",
    category: "家居用品", productType: "普通商品", purchaseType: "一件代发", status: "pending",
    submittedDate: "2024-12-09", wechatName: "王芳-创新", wechatId: "wangfang_i...",
    wechatAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
    referrerName: "陈立", referrerId: "139****8899",
    referrerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
    auditStage: "推荐人", auditStatus: "待审核", uploadCount: 6, supplyCount: 0, listedCount: 0, onSaleCount: 0,
  },
  {
    id: "P001-SUP128", companyName: "杭州极速供应链有限公司", shortName: "刘总-极速", contact: "刘总",
    phone: "137-0000-8800", email: "liuzong@jisu.com", address: "浙江省杭州市余杭区未来科技城",
    category: "日用品", productType: "品牌供货", purchaseType: "批采+代收", status: "approved",
    submittedDate: "2024-11-18", wechatName: "刘总-极速", wechatId: "liuzong_j...",
    wechatAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop",
    referrerName: "赵敏", referrerId: "136****1024",
    referrerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
    auditStage: "公司", auditStatus: "已通过", uploadCount: 146, supplyCount: 98, listedCount: 64, onSaleCount: 42,
  },
  {
    id: "P001-SUP203", companyName: "义乌小商品集合仓", shortName: "赵总-义乌", contact: "赵总",
    phone: "135-0000-6718", email: "zhaozong@yiwu.com", address: "浙江省义乌市国际商贸城",
    category: "百货", productType: "供应链平台", purchaseType: "现货批发", status: "rejected",
    submittedDate: "2024-12-05", wechatName: "赵总-义乌", wechatId: "zhaozong_y...",
    wechatAvatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=120&h=120&fit=crop",
    referrerName: "周杰", referrerId: "135****2288",
    referrerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop",
    auditStage: "公司", auditStatus: "已拒绝", rejectReason: "营业执照主体与联系人提交资料不一致",
    uploadCount: 52, supplyCount: 0, listedCount: 0, onSaleCount: 0,
  },
  {
    id: "P001-SUP301", companyName: "东莞速采贸易有限公司", shortName: "陈某-速采", contact: "陈某",
    phone: "134-0000-9088", email: "chen@su-cai.com", address: "广东省东莞市南城街道",
    category: "综合货盘", productType: "供应链平台", purchaseType: "一件代发", status: "blacklist",
    submittedDate: "2024-11-29", wechatName: "陈某-速采", wechatId: "chen_sucai...",
    wechatAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop",
    referrerName: "平台风控", referrerId: "risk_control",
    referrerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop",
    auditStage: "风控", auditStatus: "黑名单", rejectReason: "多次提交虚假资质，已加入供应商黑名单",
    uploadCount: 18, supplyCount: 0, listedCount: 0, onSaleCount: 0,
  },
];

export function createPlatformSupplierSeeds() {
  return structuredClone(platformSupplierSeeds);
}
