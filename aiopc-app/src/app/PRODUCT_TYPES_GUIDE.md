# 📦 产品类型完整指南

## 概述

系统支持5种主要产品类型，每种类型都有专门的字段和管理方式。

---

## 1. 商品类产品 🛍️

### 产品类型
- **自营商品**: 平台自己采购和销售
- **非自营商品**: 供应商直接发货，平台提供服务

### 核心字段

#### 基础信息
```typescript
{
  name: string;              // 产品名称
  category: string;          // 商品分类
  price: number;             // 售价
  costPrice?: number;        // 成本价（自营必填）
  stock: number;             // 库存数量
  unit: string;              // 计量单位
}
```

#### 自营标识
```typescript
{
  isSelfOperated: boolean;   // 是否自营
  supplier: string;          // 供应商（非自营必填）
  profitMargin?: number;     // 利润率（自营）
}
```

#### 发货信息
```typescript
{
  shippingMethod: 'express' | 'offline' | 'virtual';
  // express: 快递发货
  // offline: 线下核销
  // virtual: 虚拟发货（如激活码）
  
  warehouseLocation?: string;     // 仓库位置
  deliveryTime: string;           // 预计发货时间
  expressCompany?: string[];      // 支持的快递公司
}
```

#### 规格参数
```typescript
{
  specifications: {
    [key: string]: string;
  };
  // 示例:
  // {
  //   "规格": "60粒/瓶",
  //   "含量": "9000mg/粒",
  //   "保质期": "24个月"
  // }
}
```

### 使用场景

#### 快递发货
```
1. 用户下单
2. 系统生成订单
3. 仓库拣货打包
4. 快递公司取件
5. 用户收货确认
```

#### 线下核销
```
1. 用户下单购买
2. 获得核销码
3. 到店出示核销码
4. 商家扫码核销
5. 完成交易
```

---

## 2. 知识付费产品 📚

### 产品子类型
- **在线课程**: 视频/音频/图文课程
- **激活码**: 需要激活使用
- **直接跳转**: 自动跳转学习
- **组合套餐**: 课程+商品组合

### 核心字段

#### 基础信息
```typescript
{
  name: string;              // 课程名称
  category: string;          // 课程分类
  price: number;             // 售价
  originalPrice?: number;    // 原价
  type: 'video' | 'audio' | 'text' | 'live';
  duration: string;          // 课程时长
  instructor: string;        // 讲师
}
```

#### 激活方式
```typescript
{
  activationMethod: 'code' | 'auto' | 'redirect';
  
  // 激活码模式
  codeConfig?: {
    batchGenerate: boolean;      // 批量生成
    validityDays: number;        // 有效天数
    maxUseCount: number;         // 最大使用次数
    codeFormat: string;          // 码格式
  };
  
  // 自动激活
  autoConfig?: {
    immediateAccess: boolean;    // 立即开通
    notifyUser: boolean;         // 通知用户
  };
  
  // 跳转听课
  redirectConfig?: {
    targetUrl: string;           // 目标URL
    ssoEnabled: boolean;         // SSO登录
    openMethod: 'new' | 'current'; // 打开方式
  };
}
```

#### 课程内容
```typescript
{
  chapters: Array<{
    title: string;               // 章节标题
    duration: string;            // 时长
    isFree: boolean;             // 是否试看
    content: string;             // 内容描述
  }>;
  
  materials: Array<{
    name: string;                // 资料名称
    type: 'pdf' | 'doc' | 'video';
    url: string;                 // 下载链接
  }>;
}
```

#### 组合套餐
```typescript
{
  isPackage: boolean;           // 是否套餐
  packageItems: Array<{
    type: 'course' | 'product';  // 商品类型
    id: string;                  // 商品ID
    quantity: number;            // 数量
    discount: number;            // 折扣
  }>;
  
  packagePrice: number;         // 套餐价格
  savingAmount: number;         // 优惠金额
}
```

### 使用场景

#### 激活码模式
```
1. 用户购买课程
2. 系统自动生成激活码
3. 发送激活码到用户
4. 用户输入激活码
5. 开通课程权限
```

#### 直接跳转模式
```
1. 用户购买课程
2. 系统自动开通权限
3. 点击"去学习"
4. 跳转到学习平台
5. 开始学习课程
```

#### 组合套餐
```
产品组合:
课程: 健康营养学 (¥199)
+ 商品: NMN胶囊 (¥299)
= 套餐价: ¥399
节省: ¥99
```

---

## 3. 跨境产品 🌍

### 产品特点
- 海外采购
- 跨境物流
- 清关手续
- 原产地认证

### 核心字段

#### 基础信息
```typescript
{
  name: string;              // 产品名称
  category: string;          // 商品分类
  price: number;             // 售价
  stock: number;             // 库存
  taxRate: number;           // 税率
}
```

#### 供应商信息（必填）
```typescript
{
  supplier: {
    name: string;            // 供应商名称
    country: string;         // 所在国家
    certification: string[]; // 资质认证
    contact: {
      name: string;          // 联系人
      email: string;         // 邮箱
      phone: string;         // 电话
    };
  };
}
```

#### 产地信息（必填）
```typescript
{
  origin: {
    country: string;         // 原产国家
    region?: string;         // 产区
    certificate: string;     // 原产地证明编号
    manufacturer: string;    // 生产厂家
  };
}
```

#### 发货方式（必填）
```typescript
{
  shippingConfig: {
    method: 'direct-mail' | 'bonded' | 'domestic';
    
    // 海外直邮
    directMail?: {
      fromCountry: string;        // 发货国家
      fromCity: string;           // 发货城市
      warehouse: string;          // 仓库名称
      estimatedDays: number;      // 预计天数
      trackingEnabled: boolean;   // 物流追踪
    };
    
    // 保税仓发货
    bonded?: {
      warehouseLocation: string;  // 保税仓位置
      warehouseName: string;      // 保税仓名称
      clearanceTime: number;      // 清关时间（小时）
      estimatedDays: number;      // 预计天数
    };
    
    // 国内现货
    domestic?: {
      warehouseCity: string;      // 仓库城市
      warehouseName: string;      // 仓库名称
      estimatedDays: number;      // 预计天数
    };
  };
}
```

#### 发货地展示（必填）
```typescript
{
  shippingFrom: {
    display: string;         // 显示文本
    location: {
      country: string;       // 国家
      province?: string;     // 省份
      city: string;          // 城市
      warehouse: string;     // 具体仓库
    };
    coordinates?: {
      latitude: number;      // 纬度
      longitude: number;     // 经度
    };
  };
}
```

#### 海关信息
```typescript
{
  customs: {
    hsCode: string;          // HS编码
    taxCategory: string;     // 税则分类
    declarationValue: number;// 申报价值
    dutyRate: number;        // 关税率
    vatRate: number;         // 增值税率
  };
}
```

### 展示要求

#### 前端展示必须包含
```
✅ 供应商名称和国家
✅ 原产国家
✅ 发货方式（海外直邮/保税仓/国内现货）
✅ 具体发货地点
✅ 预计到货时间
✅ 是否支持物流追踪
```

#### 显示示例
```
产品: 日本进口胶原蛋白粉
供应商: 跨境优选供应商（日本）
原产地: 日本
发货方式: 保税仓发货
发货地: 上海自贸区保税仓
预计: 下单后2-3天发货
```

### 使用场景

#### 海外直邮
```
1. 用户下单
2. 订单同步到海外仓
3. 海外仓打包发货
4. 国际物流运输
5. 海关清关
6. 国内配送
7. 用户收货
```

#### 保税仓发货
```
1. 用户下单
2. 保税仓拣货
3. 海关清关（已备案）
4. 国内快递发货
5. 用户收货
```

---

## 4. 药品类产品 💊

### 产品分类
- **处方药**: 需要处方才能购买
- **OTC药品**: 非处方药
- **保健品**: 保健功能产品

### 核心字段

#### 基础信息
```typescript
{
  name: string;              // 药品名称
  genericName: string;       // 通用名
  category: string;          // 药品分类
  price: number;             // 售价
  stock: number;             // 库存
  manufacturer: string;      // 生产厂家
}
```

#### 药品信息（必填）
```typescript
{
  drugInfo: {
    approvalNumber: string;       // 批准文号
    type: 'prescription' | 'otc' | 'health';
    specification: string;        // 规格
    dosageForm: string;          // 剂型
    ingredients: string[];        // 成分
    indications: string;         // 适应症
  };
}
```

#### 处方要求（处方药必填）
```typescript
{
  prescriptionRequired: boolean;
  prescriptionConfig?: {
    uploadRequired: boolean;      // 需要上传处方
    pharmacistReview: boolean;    // 药师审核
    maxQuantity: number;          // 最大购买量
    reviewTime: string;           // 审核时长
  };
}
```

#### 使用说明
```typescript
{
  usage: {
    dosage: string;              // 用法用量
    frequency: string;           // 服用频率
    duration: string;            // 疗程
    timing: string;              // 服用时间
    precautions: string[];       // 注意事项
    contraindications: string[]; // 禁忌
    sideEffects: string[];       // 副作用
  };
}
```

#### 储存要求
```typescript
{
  storage: {
    temperature: string;         // 储存温度
    humidity: string;            // 湿度要求
    lightProtection: boolean;    // 避光
    specialRequirements: string[];// 特殊要求
    shelfLife: string;           // 保质期
  };
}
```

### 展示要求

#### 必须显示
```
✅ 批准文号
✅ 药品类型
✅ 生产厂家
✅ 规格剂型
✅ 适应症
✅ 用法用量
✅ 注意事项
✅ 处方要求（处方药）
```

#### 安全提示
```
⚠️ 处方药提示:
"本品为处方药，需上传有效处方，经药师审核后方可购买"

⚠️ OTC药品提示:
"请仔细阅读说明书并在医师指导下使用"

⚠️ 保健品提示:
"本品不能代替药物，不宜超过推荐量"
```

### 使用场景

#### 处方药购买流程
```
1. 用户选择药品
2. 上传处方图片
3. 提交订单
4. 药师审核处方
5. 审核通过后发货
6. 用户收货
```

#### OTC药品购买
```
1. 用户选择药品
2. 阅读说明书
3. 确认购买
4. 直接下单
5. 发货配送
```

---

## 5. CPS产品 🔗

### 平台类型
- 淘宝联盟
- 京东联盟
- 微信小店
- 快手小店
- 小红书
- 其他平台

### 核心字段

#### 基础信息
```typescript
{
  name: string;              // 产品名称
  category: string;          // 商品分类
  price: number;             // 售价
  sales: number;             // 销量
}
```

#### 平台信息（必填）
```typescript
{
  platform: {
    name: 'taobao' | 'jd' | 'wechat' | 'kuaishou' | 'xiaohongshu' | 'other';
    displayName: string;     // 显示名称
    logo?: string;           // 平台Logo
    platformId: string;      // 平台商品ID
  };
}
```

#### 佣金信息（必填）
```typescript
{
  commission: {
    rate: number;            // 佣金比例 (如 0.2 表示20%)
    amount: number;          // 预估佣金金额
    settlementCycle: string; // 结算周期
    settlementMethod: string;// 结算方式
  };
}
```

#### 推广链接（必填）
```typescript
{
  promotion: {
    link: string;            // 推广链接
    shortLink?: string;      // 短链接
    qrCode?: string;         // 二维码
    clickCount: number;      // 点击次数
    conversionRate: number;  // 转化率
  };
}
```

#### 平台标识（必填）
```typescript
{
  platformBadge: {
    text: string;            // 标识文本 如"淘宝"
    color: string;           // 标识颜色
    icon?: string;           // 标识图标
  };
}
```

### 平台标识设计

#### 淘宝联盟
```
标识: 🔶 淘宝
颜色: #FF6A00
特点: 橙色系，淘宝橙
```

#### 京东联盟
```
标识: 🔴 京东  
颜色: #E4393C
特点: 红色系，京东红
```

#### 微信小店
```
标识: 🟢 微信
颜色: #07C160
特点: 绿色系，微信绿
```

#### 快手小店
```
标识: 🟠 快手
颜色: #FF6A3B
特点: 橙红色系
```

#### 小红书
```
标识: 🔴 小红书
颜色: #FF2442
特点: 红色系
```

### 展示要求

#### 前端必须显示
```
✅ 产品名称和图片
✅ 价格
✅ 平台标识（显著位置）
✅ 佣金比例
✅ 预估佣金
✅ 销量数据
✅ 推广链接
```

#### 显示示例
```
产品: 美的电饭煲 4L智能款
平台: [🔴 京东]
价格: ¥399
佣金: 20% (预估¥79.8)
销量: 4532
[复制推广链接] [生成海报]
```

### 使用场景

#### 推广流程
```
1. 选择CPS产品
2. 生成专属推广链接
3. 分享给用户
4. 用户点击链接购买
5. 订单确认收货
6. 获得佣金
7. 结算到账
```

#### 数据追踪
```
✅ 点击量统计
✅ 转化率分析
✅ 佣金实时计算
✅ 订单追踪
✅ 收益报表
```

---

## 🎨 统一展示规范

### 产品卡片基础结构
```
┌────────────────────────┐
│ [产品类型标识]          │
│                        │
│     产品图片            │
│                        │
│ 产品名称               │
│ 价格信息               │
│ 特殊信息（根据类型）    │
│ [操作按钮]             │
└────────────────────────┘
```

### 类型标识颜色
```
商品类: 🔵 蓝色 (Blue)
知识付费: 🟣 紫色 (Purple)
跨境产品: 🌸 粉色 (Pink)
药品类: 🟢 绿色 (Green)
CPS产品: 🟠 橙色 (Orange)
```

### 标签系统
```
自营: [自营]
热销: [热销]
新品: [新品]
跨境: [跨境]
海外直邮: [海外直邮]
处方药: [处方药]
需凭证: [需凭证]
CPS: [CPS]
佣金X%: [佣金20%]
套餐: [套餐]
组合优惠: [组合优惠]
```

---

## 💡 最佳实践

### 1. 产品创建建议
```
✅ 使用AI智能上货提高效率
✅ 完整填写所有必填字段
✅ 添加清晰的产品图片
✅ 详细的产品描述
✅ 准确的规格参数
✅ 合理的价格定位
```

### 2. 产品分类建议
```
✅ 按产品类型分类
✅ 按销售场景分类
✅ 按目标人群分类
✅ 按价格区间分类
✅ 按供应商分类
```

### 3. 数据维护建议
```
✅ 定期更新库存
✅ 及时调整价格
✅ 更新产品描述
✅ 补充用户评价
✅ 优化搜索关键词
```

---

## 📋 检查清单

### 商品类产品
- [ ] 填写基础信息
- [ ] 标记是否自营
- [ ] 设置发货方式
- [ ] 添加规格参数
- [ ] 上传产品图片
- [ ] 设置库存数量

### 知识付费产品
- [ ] 选择激活方式
- [ ] 配置课程章节
- [ ] 上传学习资料
- [ ] 设置有效期
- [ ] 配置讲师信息
- [ ] 是否组合套餐

### 跨境产品
- [ ] 选择供应商 ✅
- [ ] 填写原产国家 ✅
- [ ] 选择发货方式 ✅
- [ ] 填写发货地点 ✅
- [ ] 上传资质证明
- [ ] 设置税率信息

### 药品类产品
- [ ] 填写批准文号 ✅
- [ ] 选择药品类型 ✅
- [ ] 填写生产厂家 ✅
- [ ] 添加使用说明 ✅
- [ ] 设置处方要求
- [ ] 添加安全提示

### CPS产品
- [ ] 选择推广平台 ✅
- [ ] 设置佣金比例 ✅
- [ ] 生成推广链接 ✅
- [ ] 添加平台标识 ✅
- [ ] 配置结算信息
- [ ] 设置追踪参数

---

© 2025 DMS Pro - 产品类型完整指南
