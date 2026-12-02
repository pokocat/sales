import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Boxes,
  Image as ImageIcon,
  Package,
  Search,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import { MiniProductMaterialManagerV2 } from './MiniProductMaterialManagerV2';

type ProductStatus = '在售' | '下架' | '审核中';
type SupplyMethod = '囤货' | '代发' | 'CPS';
type SupplierProductTab = 'all' | 'active' | 'warning' | 'review' | 'inactive';
type ActionSheetType = 'restock' | 'price' | 'batch-restock' | 'batch-price' | 'review' | 'detail';
type PlatformLink = { channel: string; status: '在售' | '待审核' | '已下架'; sales: number };
type StockRecord = { type: '入库' | '锁定' | '释放' | '出库'; quantity: number; time: string };

interface Product {
  id: string;
  name: string;
  image: string;
  sku: string;
  ecoCode: string;
  supplierCode: string;
  stock: number;
  lockedStock: number;
  inboundStock: number;
  stockWarningLevel: number;
  price: number;
  cost: number;
  status: ProductStatus;
  supplyMethod: SupplyMethod;
  sales7d: number;
  revenue7d: number;
  profitMargin: number;
  materialScore: number;
  platformListed: number;
  pendingIssues: number;
  updatedAt: string;
  platformLinks: PlatformLink[];
  stockRecords: StockRecord[];
  issueHints: string[];
}

const statusTabs: Array<{ id: SupplierProductTab; label: string }> = [
  { id: 'all', label: '全部' },
  { id: 'active', label: '在售' },
  { id: 'warning', label: '库存预警' },
  { id: 'review', label: '审核中' },
  { id: 'inactive', label: '已下架' },
];

const supplyMethods: Array<'all' | SupplyMethod> = ['all', '囤货', '代发', 'CPS'];

const initialProducts: Product[] = [
  {
    id: 'SP001',
    name: '智能温控保温杯 500ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    sku: 'SKU-CUP-001',
    ecoCode: 'ECO-202607-000128',
    supplierCode: 'SUP-0286',
    stock: 320,
    lockedStock: 42,
    inboundStock: 120,
    stockWarningLevel: 50,
    price: 199,
    cost: 89,
    status: '在售',
    supplyMethod: '囤货',
    sales7d: 45,
    revenue7d: 8955,
    profitMargin: 55,
    materialScore: 92,
    platformListed: 4,
    pendingIssues: 0,
    updatedAt: '今日 10:28',
    platformLinks: [
      { channel: '平台小店', status: '在售', sales: 28 },
      { channel: '渠道选品池', status: '在售', sales: 17 },
      { channel: '快团团', status: '待审核', sales: 0 },
    ],
    stockRecords: [
      { type: '入库', quantity: 120, time: '今日 10:28' },
      { type: '锁定', quantity: 42, time: '今日 09:10' },
      { type: '出库', quantity: 18, time: '昨日 16:42' },
    ],
    issueHints: [],
  },
  {
    id: 'SP002',
    name: '无线蓝牙耳机 降噪版',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
    sku: 'SKU-BT-002',
    ecoCode: 'ECO-202607-000139',
    supplierCode: 'SUP-0286',
    stock: 15,
    lockedStock: 8,
    inboundStock: 0,
    stockWarningLevel: 20,
    price: 299,
    cost: 138,
    status: '在售',
    supplyMethod: '囤货',
    sales7d: 28,
    revenue7d: 8372,
    profitMargin: 54,
    materialScore: 76,
    platformListed: 2,
    pendingIssues: 1,
    updatedAt: '昨日 18:12',
    platformLinks: [
      { channel: '平台小店', status: '在售', sales: 19 },
      { channel: '渠道选品池', status: '在售', sales: 9 },
    ],
    stockRecords: [
      { type: '锁定', quantity: 8, time: '今日 11:02' },
      { type: '出库', quantity: 15, time: '昨日 20:12' },
    ],
    issueHints: ['库存低于预警线，建议补货或调整可售渠道。'],
  },
  {
    id: 'SP003',
    name: '有机花茶礼盒装',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
    sku: 'SKU-TEA-003',
    ecoCode: 'ECO-202607-000151',
    supplierCode: 'SUP-0312',
    stock: 0,
    lockedStock: 0,
    inboundStock: 0,
    stockWarningLevel: 0,
    price: 158,
    cost: 68,
    status: '在售',
    supplyMethod: '代发',
    sales7d: 62,
    revenue7d: 9796,
    profitMargin: 57,
    materialScore: 88,
    platformListed: 5,
    pendingIssues: 0,
    updatedAt: '今日 09:03',
    platformLinks: [
      { channel: '平台小店', status: '在售', sales: 32 },
      { channel: '微信小店', status: '在售', sales: 18 },
      { channel: '快团团', status: '在售', sales: 12 },
    ],
    stockRecords: [
      { type: '出库', quantity: 62, time: '近7天自动代发' },
    ],
    issueHints: [],
  },
  {
    id: 'SP004',
    name: '运动健身套装',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
    sku: 'SKU-FIT-004',
    ecoCode: 'ECO-202607-000176',
    supplierCode: 'SUP-0286',
    stock: 89,
    lockedStock: 0,
    inboundStock: 40,
    stockWarningLevel: 30,
    price: 399,
    cost: 189,
    status: '审核中',
    supplyMethod: '囤货',
    sales7d: 0,
    revenue7d: 0,
    profitMargin: 53,
    materialScore: 64,
    platformListed: 0,
    pendingIssues: 2,
    updatedAt: '待平台复核',
    platformLinks: [
      { channel: '平台小店', status: '待审核', sales: 0 },
    ],
    stockRecords: [
      { type: '入库', quantity: 40, time: '昨日 14:18' },
    ],
    issueHints: ['主图素材缺少场景图。', '规格参数需要补充材质与包装尺寸。'],
  },
  {
    id: 'SP005',
    name: '便携式蓝牙音箱',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    sku: 'SKU-SPEAK-005',
    ecoCode: 'ECO-202607-000183',
    supplierCode: 'SUP-0312',
    stock: 200,
    lockedStock: 0,
    inboundStock: 0,
    stockWarningLevel: 50,
    price: 268,
    cost: 118,
    status: '下架',
    supplyMethod: '囤货',
    sales7d: 0,
    revenue7d: 0,
    profitMargin: 56,
    materialScore: 70,
    platformListed: 0,
    pendingIssues: 1,
    updatedAt: '07/12 下架',
    platformLinks: [
      { channel: '平台小店', status: '已下架', sales: 0 },
    ],
    stockRecords: [
      { type: '释放', quantity: 26, time: '07/12 18:40' },
      { type: '出库', quantity: 11, time: '07/10 13:26' },
    ],
    issueHints: ['售卖链接已下架，需确认是否重新提审。'],
  },
];

export default function MiniSupplierProducts({
  initialTab = 'all',
  onNavigate,
}: {
  initialTab?: SupplierProductTab;
  onNavigate?: (page: string) => void;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [currentTab, setCurrentTab] = useState<SupplierProductTab>(initialTab);
  const [supplyMethodFilter, setSupplyMethodFilter] = useState<'all' | SupplyMethod>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [actionSheet, setActionSheet] = useState<ActionSheetType | null>(null);
  const [showMaterialManager, setShowMaterialManager] = useState(false);
  const [draftStock, setDraftStock] = useState('100');
  const [draftPrice, setDraftPrice] = useState('');

  const tabCounts = useMemo(() => ({
    all: products.length,
    active: products.filter((p) => p.status === '在售').length,
    warning: products.filter((p) => p.supplyMethod === '囤货' && p.stock > 0 && p.stock <= p.stockWarningLevel).length,
    review: products.filter((p) => p.status === '审核中').length,
    inactive: products.filter((p) => p.status === '下架').length,
  }), [products]);

  const filteredProducts = products.filter((product) => {
    const matchesTab =
      currentTab === 'all' ||
      (currentTab === 'active' && product.status === '在售') ||
      (currentTab === 'warning' && product.supplyMethod === '囤货' && product.stock > 0 && product.stock <= product.stockWarningLevel) ||
      (currentTab === 'review' && product.status === '审核中') ||
      (currentTab === 'inactive' && product.status === '下架');
    const matchesSupplyMethod = supplyMethodFilter === 'all' || product.supplyMethod === supplyMethodFilter;
    const lowerQuery = searchQuery.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(lowerQuery) ||
      product.sku.toLowerCase().includes(lowerQuery) ||
      product.ecoCode.toLowerCase().includes(lowerQuery);

    return matchesTab && matchesSupplyMethod && matchesSearch;
  });

  const kpi = useMemo(() => {
    return {
      totalProducts: products.length,
      activeProducts: tabCounts.active,
      lowStockCount: tabCounts.warning,
      pendingIssueCount: products.reduce((sum, p) => sum + p.pendingIssues, 0),
      materialTodoCount: products.filter((p) => p.materialScore < 80 || p.pendingIssues > 0).length,
      listedPlatforms: products.reduce((sum, p) => sum + p.platformListed, 0),
    };
  }, [products, tabCounts.active, tabCounts.warning]);

  const openSheet = (type: ActionSheetType, product?: Product) => {
    if (product) {
      setSelectedProduct(product);
      setDraftStock('100');
      setDraftPrice(String(product.price));
    }
    setActionSheet(type);
  };

  const closeSheet = () => setActionSheet(null);

  const handleRestock = () => {
    if (!selectedProduct) return;
    const quantity = Number(draftStock) || 0;
    if (quantity <= 0) {
      toast.error('请输入补货数量');
      return;
    }
    setProducts((prev) => prev.map((p) => (
      p.id === selectedProduct.id ? { ...p, stock: p.stock + quantity, inboundStock: 0, updatedAt: '刚刚补货' } : p
    )));
    toast.success(`已为 ${selectedProduct.name} 增加 ${quantity} 件库存`);
    closeSheet();
  };

  const handlePriceSave = () => {
    if (!selectedProduct) return;
    const nextPrice = Number(draftPrice) || 0;
    if (nextPrice <= 0) {
      toast.error('请输入供货价');
      return;
    }
    setProducts((prev) => prev.map((p) => (
      p.id === selectedProduct.id ? { ...p, price: nextPrice, profitMargin: Math.round(((nextPrice - p.cost) / nextPrice) * 100), updatedAt: '刚刚改价' } : p
    )));
    toast.success('供货价已更新，等待平台同步确认');
    closeSheet();
  };

  const handleBatchConfirm = () => {
    toast.success(actionSheet === 'batch-restock' ? '已生成批量补货任务' : '已生成批量改价任务');
    closeSheet();
  };

  const selectedStockLabel = selectedProduct?.supplyMethod === '囤货'
    ? `${selectedProduct.stock} 件`
    : '无需囤货';

  if (showMaterialManager && selectedProduct) {
    return (
      <div className="fixed inset-0 z-50 bg-[#F5F7F9]">
        <MiniProductMaterialManagerV2
          productId={selectedProduct.id}
          productName={selectedProduct.name}
          productImage={selectedProduct.image}
          onBack={() => setShowMaterialManager(false)}
        />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#F4F6F8]">
      <section className="shrink-0 rounded-b-[26px] bg-[#C8FF00] px-4 pb-7 pt-3 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <div>
            <p className="text-[18px] font-black leading-none text-black">供货商品</p>
            <p className="mt-1 text-[11px] font-black text-black/55">库存、价格、素材和渠道状态维护</p>
          </div>
          <button
            onClick={() => onNavigate?.('self_upload')}
            className="flex h-9 items-center gap-1.5 rounded-full bg-black px-3.5 text-[11px] font-black text-[#C8FF00] shadow-md"
          >
            <Upload className="h-4 w-4" />
            商品上货
          </button>
        </div>

        <div className="mb-2.5 flex gap-1 rounded-[16px] bg-black/10 p-1">
          {supplyMethods.map((method) => {
            const active = supplyMethodFilter === method;
            return (
              <button
                key={method}
                onClick={() => setSupplyMethodFilter(method)}
                className={`min-w-0 flex-1 rounded-[12px] px-1.5 py-2 text-[10px] font-black transition ${
                  active ? 'bg-black text-[#C8FF00] shadow-md' : 'text-black/45'
                }`}
              >
                <span className="block truncate">{method === 'all' ? '全部方式' : method}</span>
                <span className={active ? 'text-[#C8FF00]' : 'text-black/35'}>
                  {method === 'all' ? kpi.totalProducts : products.filter((product) => product.supplyMethod === method).length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索商品名称 / SKU / 生态编号..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-10 w-full rounded-[13px] border border-white bg-white pl-9 pr-3 text-[12px] font-bold text-gray-900 shadow-sm outline-none placeholder:text-gray-400"
            />
          </div>
          <button
            onClick={() => openSheet('batch-restock')}
            className="flex h-10 shrink-0 items-center gap-1 rounded-[13px] bg-white px-3 text-[11px] font-black text-gray-900 shadow-sm"
          >
            <Boxes className="h-4 w-4" />
            补货
          </button>
          <button
            onClick={() => openSheet('batch-price')}
            className="flex h-10 shrink-0 items-center gap-1 rounded-[13px] bg-black px-3 text-[11px] font-black text-[#C8FF00] shadow-sm"
          >
            <SlidersHorizontal className="h-4 w-4" />
            改价
          </button>
        </div>
      </section>

      <div className="shrink-0 -mt-3 px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto">
          {statusTabs.map((tab) => {
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`shrink-0 rounded-[15px] border px-4 py-2.5 text-[12px] font-black shadow-sm transition ${
                  active ? 'border-black bg-black text-[#C8FF00]' : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {tab.label} <span className={active ? 'text-[#C8FF00]' : 'text-gray-400'}>{tabCounts[tab.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24">
        <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-bold text-gray-400">
          <span>商品 {filteredProducts.length} 个 · 渠道链接 {kpi.listedPlatforms} 个</span>
          <span>待处理 {kpi.pendingIssueCount} 项</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-[20px] border border-dashed border-gray-200 bg-white p-10 text-center">
            <Package className="mb-3 h-10 w-10 text-gray-300" />
            <p className="text-[14px] font-black text-gray-900">暂无商品</p>
            <p className="mt-1 text-[11px] font-bold text-gray-400">换个状态或搜索条件再看看</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product, index) => (
              <SupplierProductCard
                key={product.id}
                product={product}
                index={index}
                onDetail={() => openSheet('detail', product)}
                onRestock={() => openSheet('restock', product)}
                onPrice={() => openSheet('price', product)}
                onMaterial={() => {
                  setSelectedProduct(product);
                  setShowMaterialManager(true);
                }}
                onReview={() => openSheet('review', product)}
              />
            ))}
          </div>
        )}
      </div>

      {actionSheet && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/45">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="max-h-[82vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[20px] font-black text-gray-950">
                  {actionSheet === 'restock' && '库存补货'}
                  {actionSheet === 'price' && '调整供货价'}
                  {actionSheet === 'batch-restock' && '批量补货'}
                  {actionSheet === 'batch-price' && '批量改价'}
                  {actionSheet === 'review' && '审核资料确认'}
                  {actionSheet === 'detail' && '商品详情'}
                </h2>
                <p className="mt-1 text-[11px] font-bold text-gray-400">
                  {selectedProduct ? `${selectedProduct.id} · ${selectedProduct.name}` : '按当前筛选商品生成批量任务'}
                </p>
              </div>
              <button onClick={closeSheet} className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProduct && (actionSheet === 'detail' || actionSheet === 'restock' || actionSheet === 'price' || actionSheet === 'review') && (
              <div className="mb-4 flex gap-3 rounded-[18px] bg-gray-50 p-3">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="h-16 w-16 rounded-[14px] object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-black text-gray-950">{selectedProduct.name}</div>
                  <div className="mt-1 text-[11px] font-bold text-gray-400">{selectedProduct.supplierCode} · {selectedProduct.ecoCode}</div>
                  <div className="mt-2 flex gap-2 text-[11px] font-black">
                    <span className="rounded-full bg-black px-2 py-1 text-[#C8FF00]">{selectedProduct.status}</span>
                    <span className="rounded-full bg-lime-50 px-2 py-1 text-lime-700">{selectedProduct.supplyMethod}</span>
                  </div>
                </div>
              </div>
            )}

            {actionSheet === 'restock' && selectedProduct && (
              <div className="space-y-4">
                <SheetStats items={[
                  ['当前库存', selectedStockLabel],
                  ['锁定库存', `${selectedProduct.lockedStock} 件`],
                  ['预警线', `${selectedProduct.stockWarningLevel} 件`],
                ]} />
                <label className="block">
                  <span className="mb-2 block text-[12px] font-black text-gray-700">补货数量</span>
                  <input value={draftStock} onChange={(event) => setDraftStock(event.target.value)} className="h-14 w-full rounded-[16px] border border-gray-200 px-4 text-[22px] font-black outline-none" />
                </label>
                <PrimaryAction onClick={handleRestock}>确认补货</PrimaryAction>
              </div>
            )}

            {actionSheet === 'price' && selectedProduct && (
              <div className="space-y-4">
                <SheetStats items={[
                  ['当前供货价', `¥${selectedProduct.price}`],
                  ['成本', `¥${selectedProduct.cost}`],
                  ['当前毛利率', `${selectedProduct.profitMargin}%`],
                ]} />
                <label className="block">
                  <span className="mb-2 block text-[12px] font-black text-gray-700">新供货价</span>
                  <input value={draftPrice} onChange={(event) => setDraftPrice(event.target.value)} className="h-14 w-full rounded-[16px] border border-gray-200 px-4 text-[22px] font-black outline-none" />
                </label>
                <PrimaryAction onClick={handlePriceSave}>提交改价</PrimaryAction>
              </div>
            )}

            {(actionSheet === 'batch-restock' || actionSheet === 'batch-price') && (
              <div className="space-y-4">
                <div className="rounded-[18px] bg-gray-50 p-4">
                  <div className="text-[13px] font-black text-gray-950">当前任务范围</div>
                  <p className="mt-1 text-[11px] font-bold leading-5 text-gray-500">
                    系统会按当前状态、供货方式和搜索条件生成待处理清单，提交后进入供应商任务队列。
                  </p>
                </div>
                <SheetStats items={[
                  ['命中商品', `${filteredProducts.length} 个`],
                  ['预警商品', `${tabCounts.warning} 个`],
                  ['审核中', `${tabCounts.review} 个`],
                ]} />
                <div className="rounded-[18px] border border-gray-100 bg-white p-3">
                  <div className="mb-2 text-[12px] font-black text-gray-900">任务清单预览</div>
                  <div className="space-y-2">
                    {filteredProducts.slice(0, 3).map((product) => (
                      <div key={product.id} className="flex items-center justify-between rounded-[14px] bg-gray-50 px-3 py-2">
                        <div className="min-w-0">
                          <div className="truncate text-[12px] font-black text-gray-950">{product.name}</div>
                          <div className="mt-0.5 text-[10px] font-bold text-gray-400">{product.id} · {product.supplyMethod}</div>
                        </div>
                        <span className="shrink-0 rounded-full bg-white px-2 py-1 text-[10px] font-black text-gray-500">
                          {actionSheet === 'batch-restock' ? '待补货' : '待改价'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <PrimaryAction onClick={handleBatchConfirm}>
                  {actionSheet === 'batch-restock' ? '生成补货任务' : '生成改价任务'}
                </PrimaryAction>
              </div>
            )}

            {actionSheet === 'review' && selectedProduct && (
              <div className="space-y-3">
                {[
                  ['基础资料', selectedProduct.pendingIssues > 0 ? '需补充' : '完整'],
                  ['素材完整度', `${selectedProduct.materialScore}%`],
                  ['库存信息', selectedProduct.supplyMethod === '囤货' ? selectedStockLabel : '代发/CPS'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-[16px] bg-gray-50 px-4 py-3">
                    <span className="text-[12px] font-black text-gray-500">{label}</span>
                    <span className="text-[14px] font-black text-gray-950">{value}</span>
                  </div>
                ))}
                {selectedProduct.issueHints.length > 0 && (
                  <IssueList issues={selectedProduct.issueHints} />
                )}
                <PrimaryAction onClick={() => {
                  toast.success('已提交平台复核');
                  closeSheet();
                }}>
                  提交复核
                </PrimaryAction>
              </div>
            )}

            {actionSheet === 'detail' && selectedProduct && (
              <div className="space-y-4">
                <SheetStats items={[
                  ['供货状态', selectedProduct.status],
                  ['素材分', `${selectedProduct.materialScore}%`],
                  ['渠道链接', `${selectedProduct.platformLinks.length} 个`],
                ]} />
                <SheetStats items={[
                  ['可售库存', selectedStockLabel],
                  ['锁定', `${selectedProduct.lockedStock} 件`],
                  ['在途', `${selectedProduct.inboundStock} 件`],
                ]} />
                <SheetStats items={[
                  ['供货价', `¥${selectedProduct.price}`],
                  ['成本', `¥${selectedProduct.cost}`],
                  ['7日GMV', `¥${selectedProduct.revenue7d}`],
                ]} />
                <div className="rounded-[18px] border border-gray-100 bg-white p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-[12px] font-black text-gray-900">平台售卖链接</div>
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-black text-gray-500">{selectedProduct.platformLinks.length} 个</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedProduct.platformLinks.map((link) => (
                      <div key={link.channel} className="flex items-center justify-between rounded-[14px] bg-gray-50 px-3 py-2">
                        <div>
                          <div className="text-[12px] font-black text-gray-950">{link.channel}</div>
                          <div className="mt-0.5 text-[10px] font-bold text-gray-400">近7天 {link.sales} 单</div>
                        </div>
                        <span className={`rounded-full px-2 py-1 text-[10px] font-black ${
                          link.status === '在售'
                            ? 'bg-lime-50 text-lime-700'
                            : link.status === '待审核'
                              ? 'bg-orange-50 text-orange-600'
                              : 'bg-gray-100 text-gray-500'
                        }`}>
                          {link.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[18px] border border-gray-100 bg-white p-3">
                  <div className="mb-2 text-[12px] font-black text-gray-900">库存流水</div>
                  <div className="space-y-2">
                    {selectedProduct.stockRecords.map((record) => (
                      <div key={`${record.type}-${record.time}`} className="flex items-center justify-between rounded-[14px] bg-gray-50 px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[10px] font-black text-[#C8FF00]">{record.type.slice(0, 1)}</span>
                          <div>
                            <div className="text-[12px] font-black text-gray-950">{record.type} {record.quantity} 件</div>
                            <div className="mt-0.5 text-[10px] font-bold text-gray-400">{record.time}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {selectedProduct.issueHints.length > 0 && (
                  <IssueList issues={selectedProduct.issueHints} />
                )}
                <div className="grid grid-cols-2 gap-3">
                  <SecondaryAction onClick={() => openSheet('restock', selectedProduct)}>补货</SecondaryAction>
                  <SecondaryAction onClick={() => openSheet('price', selectedProduct)}>改价</SecondaryAction>
                  <SecondaryAction onClick={() => {
                    setShowMaterialManager(true);
                    closeSheet();
                  }}>素材管理</SecondaryAction>
                  <SecondaryAction onClick={() => toast.success(selectedProduct.status === '在售' ? '已提交下架申请' : '已提交上架申请')}>
                    {selectedProduct.status === '在售' ? '申请下架' : '申请上架'}
                  </SecondaryAction>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

function SupplierProductCard({
  product,
  index,
  onDetail,
  onRestock,
  onPrice,
  onMaterial,
  onReview,
}: {
  product: Product;
  index: number;
  onDetail: () => void;
  onRestock: () => void;
  onPrice: () => void;
  onMaterial: () => void;
  onReview: () => void;
}) {
  const isLowStock = product.supplyMethod === '囤货' && product.stock > 0 && product.stock <= product.stockWarningLevel;
  const stockPercent = product.supplyMethod === '囤货'
    ? Math.min(100, Math.max(8, Math.round((product.stock / Math.max(product.stockWarningLevel * 4, 1)) * 100)))
    : 100;
  const stockLabel = product.supplyMethod === '囤货' ? `可售 ${product.stock} 件` : `${product.supplyMethod}履约`;
  const channelSummary = product.platformLinks
    .map((link) => `${link.channel}${link.status === '在售' ? '' : link.status}`)
    .join(' / ');

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className={`overflow-hidden rounded-[20px] border bg-white shadow-sm ${isLowStock ? 'border-orange-300' : 'border-gray-200'}`}
    >
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-3">
        <div className="min-w-0 flex items-center gap-2 text-[11px] font-black text-gray-400">
          <span className="rounded-[6px] bg-[#C8FF00] px-2 py-0.5 text-[10px] text-black">#{String(index + 1).padStart(2, '0')}</span>
          <span className="truncate">{product.id}</span>
          <span>·</span>
          <span className="truncate">{product.supplierCode}</span>
        </div>
        <StatusPill status={product.status} />
      </div>

      <div className="grid grid-cols-[118px_1fr] gap-3 px-3">
        <div>
          <div className="relative overflow-hidden rounded-[14px] border border-gray-200 bg-gray-50">
            <img src={product.image} alt={product.name} className="h-[118px] w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 rounded-[6px] bg-black px-1.5 py-0.5 text-[9px] font-black text-[#C8FF00]">
              素材 {product.materialScore}%
            </span>
          </div>
          <div className="mt-2 h-5 overflow-hidden rounded-[6px] bg-gray-100">
            <div
              className={`${isLowStock ? 'bg-orange-400' : 'bg-[#C8FF00]'} h-full rounded-[6px] text-center text-[10px] font-black leading-5 text-black`}
              style={{ width: `${stockPercent}%` }}
            >
              {product.supplyMethod === '囤货' ? `${product.stock} 件` : product.supplyMethod}
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-center">
            <MiniMetric label="锁定" value={product.lockedStock} />
            <MiniMetric label="在途" value={product.inboundStock} />
            <MiniMetric label="7日销量" value={product.sales7d} />
            <MiniMetric label="待确认" value={product.pendingIssues} tone={product.pendingIssues > 0 ? 'warn' : 'default'} />
          </div>
        </div>

        <div className="min-w-0">
          <button onClick={onDetail} className="block w-full text-left">
            <h3 className="line-clamp-2 text-[16px] font-black leading-tight text-gray-950">{product.name}</h3>
          </button>

          <div className="mt-1.5 flex flex-wrap gap-1">
            <Tag tone="dark">普通实物</Tag>
            <Tag>{product.supplyMethod}</Tag>
            <Tag tone={isLowStock ? 'warn' : 'soft'}>{isLowStock ? '库存预警' : `${product.platformListed}平台在售`}</Tag>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-1.5">
            <PriceBlock label="供货价" value={`¥${product.price}`} />
            <PriceBlock label="成本" value={`¥${product.cost}`} />
            <PriceBlock label="毛利率" value={`${product.profitMargin}%`} muted={false} />
          </div>
        </div>
      </div>

      <div className="mx-3 mt-3 border-t border-gray-100 pt-2">
        <div className="flex items-center justify-between gap-3 text-[10px] font-bold text-gray-500">
          <span className="truncate">{stockLabel} · 在途 {product.inboundStock} 件</span>
          <button onClick={onDetail} className="shrink-0 font-black text-lime-700">渠道详情</button>
        </div>
        <p className="mt-1 truncate text-[9px] font-bold text-gray-400">{channelSummary} · 7日销量 {product.sales7d}</p>
      </div>

      <div className="mt-3 grid grid-cols-[1fr_1fr_52px_52px] gap-1.5 border-t border-gray-100 bg-gray-50 px-3 py-3">
        <button onClick={onRestock} className="h-9 rounded-[11px] bg-[#C8FF00] text-[11px] font-black text-black">
          补库存
        </button>
        <button onClick={onPrice} className="h-9 rounded-[11px] bg-black text-[11px] font-black text-[#C8FF00]">
          调价格
        </button>
        <button onClick={onMaterial} className="flex h-9 items-center justify-center gap-1 rounded-[11px] border border-gray-200 bg-white text-[11px] font-black text-gray-700">
          <ImageIcon className="h-4 w-4" />
        </button>
        <button onClick={product.status === '审核中' ? onReview : onDetail} className="flex h-9 items-center justify-center rounded-[11px] border border-gray-200 bg-white text-[11px] font-black text-gray-700">
          {product.status === '审核中' ? '补' : '详'}
        </button>
      </div>
    </motion.article>
  );
}

function StatusPill({ status }: { status: ProductStatus }) {
  const className = status === '在售'
    ? 'bg-black text-[#C8FF00]'
    : status === '审核中'
      ? 'bg-orange-50 text-orange-600 border border-orange-200'
      : 'bg-gray-100 text-gray-500 border border-gray-200';

  return <span className={`shrink-0 rounded-[8px] px-2 py-1 text-[10px] font-black ${className}`}>{status}</span>;
}

function Tag({ children, tone = 'default' }: { children: string; tone?: 'default' | 'dark' | 'warn' | 'soft' }) {
  const styles = {
    default: 'border-gray-200 bg-white text-gray-600',
    dark: 'border-black bg-black text-[#C8FF00]',
    warn: 'border-orange-200 bg-orange-50 text-orange-600',
    soft: 'border-lime-200 bg-lime-50 text-lime-700',
  };

  return <span className={`rounded-[6px] border px-2 py-1 text-[10px] font-black ${styles[tone]}`}>{children}</span>;
}

function PriceBlock({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div>
      <div className="mb-0.5 inline-flex rounded-[5px] border border-black bg-[#C8FF00] px-1.5 py-0.5 text-[9px] font-black leading-none text-black">
        {label}
      </div>
      <div className={`text-[17px] font-black leading-none ${muted ? 'text-gray-500' : 'text-gray-950'}`}>{value}</div>
    </div>
  );
}

function MiniMetric({ label, value, tone = 'default' }: { label: string; value: string | number; tone?: 'default' | 'warn' }) {
  return (
    <div>
      <div className="text-[9px] font-black text-gray-400">{label}</div>
      <div className={`mt-0.5 text-[13px] font-black leading-none ${tone === 'warn' ? 'text-orange-500' : 'text-gray-950'}`}>{value}</div>
    </div>
  );
}

function SheetStats({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-[16px] bg-gray-50 p-3">
          <div className="text-[10px] font-black text-gray-400">{label}</div>
          <div className="mt-1 truncate text-[16px] font-black text-gray-950">{value}</div>
        </div>
      ))}
    </div>
  );
}

function IssueList({ issues }: { issues: string[] }) {
  return (
    <div className="rounded-[18px] border border-orange-100 bg-orange-50 p-3">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-[12px] font-black text-orange-700">需要确认和优化</div>
        <span className="rounded-full bg-white px-2 py-1 text-[10px] font-black text-orange-600">{issues.length} 项</span>
      </div>
      <div className="space-y-2">
        {issues.map((issue) => (
          <div key={issue} className="flex items-start justify-between gap-3 rounded-[14px] bg-white px-3 py-2">
            <p className="text-[11px] font-bold leading-5 text-gray-700">{issue}</p>
            <button
              onClick={() => toast.success('已创建资料优化任务')}
              className="shrink-0 rounded-full bg-black px-3 py-1.5 text-[10px] font-black text-[#C8FF00]"
            >
              优化
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrimaryAction({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="h-[52px] w-full rounded-[16px] bg-black py-4 text-[14px] font-black text-[#C8FF00] shadow-lg">
      {children}
    </button>
  );
}

function SecondaryAction({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="h-12 rounded-[14px] border border-gray-200 bg-white text-[13px] font-black text-gray-800 shadow-sm">
      {children}
    </button>
  );
}
