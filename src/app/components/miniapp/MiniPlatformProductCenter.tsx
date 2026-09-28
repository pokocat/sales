import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Package, Search, Filter, Grid3x3, List, ChevronDown, AlertCircle, FileText, Tag } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  image: string;
  sku: string;
  stock: number;
  price: number;
  source: '供应链平台' | '供应商供货' | '自营上架';
  status: '商品池' | '待上架配置' | '在售' | '下架' | '审核中';
  category: string;
  productLine: string;
  productType: string;
  form: string;
  positioning: string;
  supplyMethods: string[];
  channels: string[];
  authStatus: '已授权' | '未授权' | '申请中' | '需绑定渠道' | '需配置CPS';
  commissionRule: string;
  settlementCondition: string;
}

interface ReviewItem {
  id: string;
  product: Product;
  submittedBy: string;
  submittedAt: string;
  reviewStatus: '待审核' | '已驳回' | '申诉中';
  rejectReason?: string;
}

interface ViolationCase {
  id: string;
  product: Product;
  type: '投诉工单' | '下架封禁' | '违规日志';
  reason: string;
  reportedAt: string;
  status: '处理中' | '已处理' | '已关闭';
}

interface CategoryTemplate {
  id: string;
  name: string;
  type: '门槛品' | '引流品' | '利润品' | '组合产品' | '实物商品' | '虚拟商品' | '服务商品';
  fields: { label: string; required: boolean }[];
}

export default function MiniPlatformProductCenter({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [currentTab, setCurrentTab] = useState<'products' | 'review' | 'violations' | 'templates'>('products');
  const [sourceFilter, setSourceFilter] = useState<'all' | '供应链平台' | '供应商供货' | '自营上架'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | '商品池' | '待上架配置' | '在售' | '下架' | '审核中'>('all');
  const [reviewSubTab, setReviewSubTab] = useState<'待审核' | '已驳回' | '申诉中'>('待审核');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);

  // Mock data - 商品列表
  const [products] = useState<Product[]>([
    {
      id: 'P001',
      name: '智能温控保温杯 500ml 显示温度',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
      sku: 'SKU-TEMP-001',
      stock: 320,
      price: 199,
      source: '自营上架',
      status: '待上架配置',
      category: '生活用品',
      productLine: '美妆护肤线',
      productType: '普通实物',
      form: '单品',
      positioning: '引流品',
      supplyMethods: ['批采', '批采+代收'],
      channels: ['小程序', '私域'],
      authStatus: '已授权',
      commissionRule: '平台订单采购 · RC-G4-202609-v1 · 8%',
      settlementCondition: '支付完成且售后窗口结束',
    },
    {
      id: 'P002',
      name: '无线蓝牙耳机 降噪版',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      sku: 'SKU-BT-002',
      stock: 150,
      price: 299,
      source: '供应链平台',
      status: '商品池',
      category: '数码产品',
      productLine: '智能生活线',
      productType: '普通实物',
      form: '单品',
      positioning: '利润品',
      supplyMethods: ['一件代发', '一件代发+代收'],
      channels: ['小程序', '视频号'],
      authStatus: '申请中',
      commissionRule: '平台订单采购 · RC-G4-202609-v1 · 8%',
      settlementCondition: '支付完成且售后窗口结束',
    },
    {
      id: 'P003',
      name: '有机花茶礼盒装',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
      sku: 'SKU-TEA-003',
      stock: 0,
      price: 158,
      source: '供应商供货',
      status: '商品池',
      category: '食品饮料',
      productLine: '健康营养线',
      productType: '跨境保健',
      form: '组合套餐',
      positioning: '复购品',
      supplyMethods: ['平台CPS', '一件代发+代收'],
      channels: ['京东', '抖音', '私域'],
      authStatus: '需配置CPS',
      commissionRule: '供应商服务消费 · RC-G2-202609-v2 · 10%',
      settlementCondition: '服务交付确认后',
    },
    {
      id: 'P004',
      name: '运动健身套装',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
      sku: 'SKU-FIT-004',
      stock: 89,
      price: 399,
      source: '供应商供货',
      status: '审核中',
      category: '运动户外',
      productLine: '运动健康线',
      productType: '普通实物',
      form: '活动套装',
      positioning: '活动品',
      supplyMethods: ['供应商供货', '一件代发'],
      channels: ['小程序', '线下'],
      authStatus: '未授权',
      commissionRule: '平台订单采购 · RC-G5-202608-v1 · 8%',
      settlementCondition: '支付完成且售后窗口结束',
    },
  ]);

  // Mock data - 待审核列表
  const [reviewItems] = useState<ReviewItem[]>([
    {
      id: 'R001',
      product: products[3],
      submittedBy: '深圳运动装备有限公司',
      submittedAt: '2026-04-27 14:32',
      reviewStatus: '待审核',
    },
  ]);

  // Mock data - 违规处置
  const [violations] = useState<ViolationCase[]>([
    {
      id: 'V001',
      product: products[0],
      type: '投诉工单',
      reason: '用户投诉商品描述与实物不符',
      reportedAt: '2026-04-26 10:15',
      status: '处理中',
    },
  ]);

  // Mock data - 分类模板
  const [templates] = useState<CategoryTemplate[]>([
    {
      id: 'T001',
      name: '门槛品模板',
      type: '门槛品',
      fields: [
        { label: '商品名称', required: true },
        { label: '商品图片', required: true },
        { label: '成本价', required: true },
        { label: '建议零售价', required: true },
        { label: '库存数量', required: true },
      ],
    },
    {
      id: 'T002',
      name: '引流品模板',
      type: '引流品',
      fields: [
        { label: '商品名称', required: true },
        { label: '商品图片', required: true },
        { label: '特惠价格', required: true },
        { label: '原价', required: false },
        { label: '限购数量', required: true },
      ],
    },
    {
      id: 'T003',
      name: '利润品模板',
      type: '利润品',
      fields: [
        { label: '商品名称', required: true },
        { label: '商品图片', required: true },
        { label: '成本价', required: true },
        { label: '零售价', required: true },
        { label: '利润率', required: true },
        { label: '渠道价梯度', required: true },
      ],
    },
  ]);

  const filteredProducts = products.filter((product) => {
    const matchesSource = sourceFilter === 'all' || product.source === sourceFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSource && matchesStatus && matchesSearch;
  });

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case '自营上架': return 'bg-[#CCFF00]/30 text-gray-900 border-[#CCFF00]';
      case '供应链平台': return 'bg-blue-50 text-blue-700 border-blue-200';
      case '供应商供货': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case '商品池': return 'bg-blue-50 text-blue-700';
      case '待上架配置': return 'bg-purple-50 text-purple-700';
      case '在售': return 'bg-green-50 text-green-700';
      case '下架': return 'bg-gray-100 text-gray-600';
      case '审核中': return 'bg-yellow-50 text-yellow-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-800 rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black text-white">商品池管理</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toast.info('草稿箱功能')}
              className="px-3 py-1.5 bg-white/10 backdrop-blur-md text-white text-[11px] font-bold rounded-lg hover:bg-white/20 transition-colors"
            >
              草稿箱
            </button>
            <button
              onClick={() => toast.info('批量导入功能')}
              className="px-3 py-1.5 bg-white/10 backdrop-blur-md text-white text-[11px] font-bold rounded-lg hover:bg-white/20 transition-colors"
            >
              批量导入
            </button>
          </div>
        </div>

        {/* 主操作按钮 */}
        <button
          onClick={() => onNavigate('self_upload')}
          className="w-full py-3.5 bg-[#CCFF00] text-black rounded-xl text-[13px] font-black hover:bg-[#CCFF00]/90 transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          自营上架商品
        </button>
      </div>

      <div className="px-4 -mt-3 mb-1 flex-shrink-0">
        <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: '商品池', value: products.filter((p) => p.status === '商品池').length },
              { label: '待配置', value: products.filter((p) => p.status === '待上架配置').length },
              { label: '待审核', value: reviewItems.length },
            ].map((item) => (
              <div key={item.label} className="bg-[#F5F7F9] rounded-xl p-2">
                <p className="text-[9px] text-gray-500 font-bold">{item.label}</p>
                <p className="text-sm font-black text-black">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-500 leading-relaxed mt-2">
            商品审核通过后进入商品池/供品中心，平台运营再按产品线选品并进入上架配置。
          </p>
        </div>
      </div>

      {/* Tab栏 */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px]">
          {[
            { id: 'products', label: '商品池', count: products.length },
            { id: 'review', label: '待审核', count: reviewItems.length },
            { id: 'violations', label: '违规处置', count: violations.length },
            { id: 'templates', label: '分类模板', count: templates.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <AnimatePresence mode="wait">
          {/* Tab 1: 我的商品 */}
          {currentTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {/* 筛选栏 */}
              <div className="bg-white rounded-xl p-3 shadow-sm space-y-2.5">
                {/* 搜索框 */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索商品名称或SKU..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-[#F5F7F9] rounded-lg text-[11px] outline-none focus:ring-2 focus:ring-black/10"
                  />
                </div>

                {/* 筛选条件 */}
                <div className="flex items-center gap-2">
                  {/* 来源筛选 */}
                  <div className="relative flex-1">
                    <button
                      onClick={() => setShowSourceDropdown(!showSourceDropdown)}
                      className="w-full px-3 py-2 bg-[#F5F7F9] rounded-lg text-[10px] font-bold text-gray-700 flex items-center justify-between hover:bg-gray-200 transition-colors"
                    >
                      <span>来源: {sourceFilter === 'all' ? '全部' : sourceFilter}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    {showSourceDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-10">
                        {['all', '供应链平台', '供应商供货', '自营上架'].map((source) => (
                          <button
                            key={source}
                            onClick={() => {
                              setSourceFilter(source as any);
                              setShowSourceDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-[10px] font-bold text-left hover:bg-[#F5F7F9] transition-colors"
                          >
                            {source === 'all' ? '全部来源' : source}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 状态筛选 */}
                  <div className="flex gap-1 bg-[#F5F7F9] p-1 rounded-lg">
                    {['all', '商品池', '待上架配置', '在售', '下架', '审核中'].map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status as any)}
                        className={`px-2.5 py-1.5 rounded-md text-[9px] font-bold transition-colors ${
                          statusFilter === status
                            ? 'bg-black text-[#CCFF00]'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {status === 'all' ? '全部' : status}
                      </button>
                    ))}
                  </div>

                  {/* 视图切换 */}
                  <div className="flex gap-1 bg-[#F5F7F9] p-1 rounded-lg">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-md transition-colors ${
                        viewMode === 'grid' ? 'bg-black text-[#CCFF00]' : 'text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Grid3x3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded-md transition-colors ${
                        viewMode === 'list' ? 'bg-black text-[#CCFF00]' : 'text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 商品列表 */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-[11px] text-gray-400">暂无符合条件的商品</p>
                </div>
              ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-3' : 'space-y-3'}>
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md hover:border hover:border-black transition-all"
                    >
                      <img src={product.image} alt={product.name} className="w-full aspect-square rounded-lg object-cover mb-2" />
                      <h4 className="text-[11px] font-bold text-black leading-tight truncate mb-1.5">{product.name}</h4>
                      <div className="flex items-center gap-1 flex-wrap mb-1.5">
                        <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded border ${getSourceBadgeColor(product.source)}`}>
                          {product.source}
                        </span>
                        <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${getStatusBadgeColor(product.status)}`}>
                          {product.status}
                        </span>
                        <span className="px-1.5 py-0.5 text-[8px] font-bold rounded bg-gray-100 text-gray-600">
                          {product.authStatus}
                        </span>
                      </div>
                      <p className="text-[9px] text-gray-500 mb-1">{product.productLine} · {product.category}</p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {[product.productType, product.form, product.positioning].map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 rounded bg-[#F5F7F9] text-[8px] font-bold text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-[9px] text-gray-500 mb-1">供货: {product.supplyMethods.join(' / ')}</p>
                      <p className="text-[9px] text-gray-500 mb-2">销售渠道: {product.channels.join(' / ')}</p>
                      <div className="mb-2 rounded-lg bg-[#F7FFE8] px-2 py-1.5">
                        <p className="truncate text-[8px] font-black text-[#557400]">计佣规则: {product.commissionRule}</p>
                        <p className="mt-0.5 truncate text-[8px] font-bold text-gray-500">结算条件: {product.settlementCondition}</p>
                      </div>
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[9px] text-gray-500">库存 {product.stock} · {product.sku}</p>
                          <p className="text-[13px] font-black text-black font-mono">¥{product.price}</p>
                        </div>
                        <button
                          onClick={() => onNavigate(product.status === '商品池' ? 'supply_center' : 'platform_supply')}
                          className="px-2 py-1.5 rounded-lg bg-black text-[#CCFF00] text-[9px] font-black whitespace-nowrap"
                        >
                          {product.status === '商品池' ? '去选品' : '去配置'}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Tab 2: 待审核 */}
          {currentTab === 'review' && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {/* 子Tab */}
              <div className="flex gap-2 bg-white rounded-xl p-2 shadow-sm">
                {['待审核', '已驳回', '申诉中'].map((subTab) => (
                  <button
                    key={subTab}
                    onClick={() => setReviewSubTab(subTab as any)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-colors ${
                      reviewSubTab === subTab ? 'bg-black text-[#CCFF00]' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {subTab}
                  </button>
                ))}
              </div>

              {/* 审核列表 */}
              {reviewItems.filter((item) => item.reviewStatus === reviewSubTab).length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-[11px] text-gray-400">暂无{reviewSubTab}商品</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {reviewItems
                    .filter((item) => item.reviewStatus === reviewSubTab)
                    .map((item) => (
                      <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="flex items-start gap-3 mb-3">
                          <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[12px] font-bold text-black truncate mb-1">{item.product.name}</h4>
                            <p className="text-[9px] text-gray-500 mb-1">提交方: {item.submittedBy}</p>
                            <p className="text-[9px] text-gray-400">提交时间: {item.submittedAt}</p>
                          </div>
                        </div>
                        {reviewSubTab === '待审核' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => toast.error('驳回功能')}
                              className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-200 transition-colors"
                            >
                              驳回
                            </button>
                            <button
                              onClick={() => toast.success('审核通过')}
                              className="flex-1 py-2 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold hover:bg-gray-900 transition-colors"
                            >
                              通过
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Tab 3: 违规处置 */}
          {currentTab === 'violations' && (
            <motion.div
              key="violations"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {violations.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-[11px] text-gray-400">暂无违规处置记录</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {violations.map((violation) => (
                    <div key={violation.id} className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-start gap-3 mb-3">
                        <img src={violation.product.image} alt={violation.product.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-[12px] font-bold text-black truncate">{violation.product.name}</h4>
                            <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[8px] font-bold rounded whitespace-nowrap">
                              {violation.type}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-600 mb-1">{violation.reason}</p>
                          <p className="text-[9px] text-gray-400">举报时间: {violation.reportedAt}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toast.info('查看详情')}
                          className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg text-[10px] font-bold hover:bg-gray-200 transition-colors"
                        >
                          查看详情
                        </button>
                        <button
                          onClick={() => toast.success('已处理')}
                          className="flex-1 py-2 bg-black text-[#CCFF00] rounded-lg text-[10px] font-bold hover:bg-gray-900 transition-colors"
                        >
                          标记已处理
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Tab 4: 分类模板 */}
          {currentTab === 'templates' && (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              <button
                onClick={() => toast.info('新建模板功能')}
                className="w-full py-3 bg-black text-[#CCFF00] rounded-xl text-[12px] font-bold hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                新建分类模板
              </button>

              <div className="space-y-3">
                {templates.map((template) => (
                  <div key={template.id} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-gray-600" />
                        <h4 className="text-[13px] font-bold text-black">{template.name}</h4>
                      </div>
                      <span className="px-2 py-1 bg-[#CCFF00]/30 text-gray-900 text-[9px] font-bold rounded">
                        {template.type}
                      </span>
                    </div>
                    <div className="bg-[#F5F7F9] rounded-lg p-3">
                      <p className="text-[9px] font-bold text-gray-600 mb-2">字段配置:</p>
                      <div className="space-y-1.5">
                        {template.fields.map((field, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[10px]">
                            <span className="text-gray-700">{field.label}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                              field.required ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {field.required ? '必填' : '选填'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => toast.info('编辑模板')}
                        className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg text-[10px] font-bold hover:bg-gray-200 transition-colors"
                      >
                        编辑
                      </button>
                      <button
                        onClick={() => toast.error('删除模板')}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold hover:bg-red-100 transition-colors"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
