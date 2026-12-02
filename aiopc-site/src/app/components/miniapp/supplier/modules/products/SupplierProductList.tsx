// 供应商商品列表 - 赛博朋克黄绿黑风格改造版
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Package, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Search, 
  Upload, 
  DollarSign, 
  Image as ImageIcon,
  Edit,
  Eye,
  Archive
} from 'lucide-react';
import { useSupplier } from '../../SupplierContext';

interface Product {
  id: string;
  name: string;
  image: string;
  sku: string;
  stock: number;
  stockWarningLevel: number;
  price: number;
  cost: number;
  status: '在售' | '下架' | '审核中';
  supplyMethod: '囤货' | '代发' | 'CPS';
  sales7d: number;
  revenue7d: number;
  profitMargin: number;
}

interface SupplierProductListProps {
  onNavigateToMaterials?: () => void;
}

export function SupplierProductList({ onNavigateToMaterials }: SupplierProductListProps) {
  const { dashboardData } = useSupplier();
  const [currentTab, setCurrentTab] = useState<'all' | 'active' | 'warning' | 'review' | 'inactive'>('all');
  const [supplyMethodFilter, setSupplyMethodFilter] = useState<'all' | '囤货' | '代发' | 'CPS'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Mock data - 商品列表
  const [products] = useState<Product[]>([
    {
      id: 'SP001',
      name: '智能温控保温杯 500ml',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
      sku: 'SKU-CUP-001',
      stock: 320,
      stockWarningLevel: 50,
      price: 199,
      cost: 89,
      status: '在售',
      supplyMethod: '囤货',
      sales7d: 45,
      revenue7d: 8955,
      profitMargin: 55.3,
    },
    {
      id: 'SP002',
      name: '无线蓝牙耳机 降噪版',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      sku: 'SKU-BT-002',
      stock: 15,
      stockWarningLevel: 20,
      price: 299,
      cost: 138,
      status: '在售',
      supplyMethod: '囤货',
      sales7d: 28,
      revenue7d: 8372,
      profitMargin: 53.8,
    },
    {
      id: 'SP003',
      name: '有机花茶礼盒装',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
      sku: 'SKU-TEA-003',
      stock: 0,
      stockWarningLevel: 0,
      price: 158,
      cost: 68,
      status: '在售',
      supplyMethod: '代发',
      sales7d: 62,
      revenue7d: 9796,
      profitMargin: 57.0,
    },
    {
      id: 'SP004',
      name: '运动健身套装',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
      sku: 'SKU-FIT-004',
      stock: 89,
      stockWarningLevel: 30,
      price: 399,
      cost: 189,
      status: '审核中',
      supplyMethod: '囤货',
      sales7d: 0,
      revenue7d: 0,
      profitMargin: 52.6,
    },
    {
      id: 'SP005',
      name: '便携式蓝牙音箱',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      sku: 'SKU-SPEAK-005',
      stock: 200,
      stockWarningLevel: 50,
      price: 268,
      cost: 118,
      status: '下架',
      supplyMethod: '囤货',
      sales7d: 0,
      revenue7d: 0,
      profitMargin: 56.0,
    },
  ]);

  const filteredProducts = products.filter((product) => {
    // Tab筛选
    const matchesTab =
      currentTab === 'all' ||
      (currentTab === 'active' && product.status === '在售') ||
      (currentTab === 'warning' && product.stock > 0 && product.stock <= product.stockWarningLevel) ||
      (currentTab === 'review' && product.status === '审核中') ||
      (currentTab === 'inactive' && product.status === '下架');

    // 供货方式筛选
    const matchesSupplyMethod = supplyMethodFilter === 'all' || product.supplyMethod === supplyMethodFilter;

    // 搜索筛选
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSupplyMethod && matchesSearch;
  });

  // 计算KPI
  const kpi = {
    totalProducts: products.length,
    activeProducts: products.filter((p) => p.status === '在售').length,
    lowStockCount: products.filter((p) => p.stock > 0 && p.stock <= p.stockWarningLevel).length,
    totalRevenue7d: products.reduce((sum, p) => sum + p.revenue7d, 0),
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowDetailModal(true);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* KPI卡片 */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">全部</span>
            <span className="text-[16px] font-black text-black">{kpi.totalProducts}</span>
          </div>
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">在售</span>
            <span className="text-[16px] font-black text-green-600">{kpi.activeProducts}</span>
          </div>
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">预警</span>
            <span className="text-[16px] font-black text-orange-600">{kpi.lowStockCount}</span>
          </div>
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[8px] font-medium text-gray-500 block mb-1">7日GMV</span>
            <span className="text-[13px] font-black text-black">¥{Math.round(kpi.totalRevenue7d / 1000)}k</span>
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="flex gap-2">
          <button
            onClick={() => toast.info('上架商品功能开发中')}
            className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            上架商品
          </button>
          <button
            onClick={() => toast.info('批量补货功能开发中')}
            className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all"
          >
            批量补货
          </button>
          <button
            onClick={() => toast.info('批量改价功能开发中')}
            className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all"
          >
            批量改价
          </button>
        </div>

        {/* Tab切换 */}
        <div className="bg-white rounded-xl p-1 shadow-sm flex">
          {[
            { id: 'all', label: '全部', count: products.length },
            { id: 'active', label: '在售', count: products.filter((p) => p.status === '在售').length },
            { id: 'warning', label: '预警', count: kpi.lowStockCount },
            { id: 'review', label: '审核', count: products.filter((p) => p.status === '审核中').length },
            { id: 'inactive', label: '下架', count: products.filter((p) => p.status === '下架').length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              <br />
              <span className="text-[8px]">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white rounded-xl p-3 shadow-sm space-y-2">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索商品名称或SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] text-black placeholder:text-gray-400 outline-none focus:border-black focus:bg-white transition-all"
            />
          </div>

          {/* 供货方式筛选 */}
          <div className="flex gap-1.5">
            {(['all', '囤货', '代发', 'CPS'] as const).map((method) => (
              <button
                key={method}
                onClick={() => setSupplyMethodFilter(method)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  supplyMethodFilter === method
                    ? 'bg-black text-[#CCFF00] shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {method === 'all' ? '全部方式' : method}
              </button>
            ))}
          </div>
        </div>

        {/* 商品列表 */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Package className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-gray-400 text-[12px] font-bold">暂无商品</p>
            <p className="text-gray-300 text-[10px] mt-1">当前筛选条件下没有找到商品</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleProductClick(product)}
                className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-16 h-16 rounded-lg object-cover shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-black truncate mb-1">
                      {product.name}
                    </h4>
                    
                    {/* 状态徽章 */}
                    <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                      <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${
                        product.status === '在售' 
                          ? 'bg-green-100 text-green-700' 
                          : product.status === '审核中' 
                          ? 'bg-amber-100 text-amber-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {product.status}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${
                        product.supplyMethod === '囤货' ? 'bg-blue-100 text-blue-700' :
                        product.supplyMethod === '代发' ? 'bg-purple-100 text-purple-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {product.supplyMethod}
                      </span>
                      {product.stock > 0 && product.stock <= product.stockWarningLevel && (
                        <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[8px] font-bold rounded flex items-center gap-0.5">
                          <AlertTriangle className="w-2.5 h-2.5" />
                          预警
                        </span>
                      )}
                    </div>
                    
                    {/* 商品信息 */}
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[9px]">
                      <div className="text-gray-500">
                        库存: <span className={`font-bold ${
                          product.supplyMethod === '代发' || product.supplyMethod === 'CPS' ? 'text-gray-400' :
                          product.stock <= product.stockWarningLevel ? 'text-red-600' : 'text-black'
                        }`}>
                          {product.supplyMethod === '代发' || product.supplyMethod === 'CPS' ? '无需囤货' : product.stock}
                        </span>
                      </div>
                      <div className="text-gray-500">
                        SKU: <span className="font-bold text-black">{product.sku}</span>
                      </div>
                      <div className="text-gray-500">
                        售价: <span className="font-bold text-black">¥{product.price}</span>
                      </div>
                      <div className="text-gray-500">
                        毛利率: <span className="font-bold text-green-600">{product.profitMargin}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 底部占位 */}
        <div className="h-4"></div>
      </div>

      {/* 商品详情弹窗 */}
      {showDetailModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={() => setShowDetailModal(false)}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-[30px] max-h-[80vh] overflow-y-auto"
          >
            <div className="p-4 space-y-4">
              {/* 标题栏 */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="text-[14px] font-black text-black">商品详情</h3>
                <button 
                  onClick={() => setShowDetailModal(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                >
                  ✕
                </button>
              </div>

              {/* 商品基本信息 */}
              <div className="flex items-start gap-3">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-20 h-20 rounded-xl object-cover" 
                />
                <div className="flex-1">
                  <h4 className="text-[13px] font-bold text-black mb-1">{selectedProduct.name}</h4>
                  <p className="text-[10px] text-gray-500 mb-2">{selectedProduct.sku}</p>
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                      selectedProduct.status === '在售' 
                        ? 'bg-green-100 text-green-700' 
                        : selectedProduct.status === '审核中' 
                        ? 'bg-amber-100 text-amber-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {selectedProduct.status}
                    </span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-bold rounded">
                      {selectedProduct.supplyMethod}
                    </span>
                  </div>
                </div>
              </div>

              {/* 价格信息 */}
              <div className="bg-gray-50 rounded-xl p-3 space-y-2">
                <h5 className="text-[11px] font-bold text-black mb-2 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  价格信息
                </h5>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="text-gray-500">售价</span>
                    <p className="font-black text-black text-[14px]">¥{selectedProduct.price}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">成本</span>
                    <p className="font-black text-gray-600 text-[14px]">¥{selectedProduct.cost}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">毛利率</span>
                    <p className="font-black text-green-600 text-[14px]">{selectedProduct.profitMargin}%</p>
                  </div>
                </div>
              </div>

              {/* 库存信息 */}
              {selectedProduct.supplyMethod === '囤货' && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <h5 className="text-[11px] font-bold text-black mb-2 flex items-center gap-1">
                    <Package className="w-3.5 h-3.5" />
                    库存信息
                  </h5>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-500">当前库存</span>
                      <span className={`text-[12px] font-bold ${
                        selectedProduct.stock <= selectedProduct.stockWarningLevel ? 'text-red-600' : 'text-black'
                      }`}>
                        {selectedProduct.stock} 件
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-500">预警阈值</span>
                      <span className="text-[12px] font-bold text-gray-600">{selectedProduct.stockWarningLevel} 件</span>
                    </div>
                  </div>
                  {selectedProduct.stock <= selectedProduct.stockWarningLevel && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2 flex items-center gap-2 mt-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                      <p className="text-[9px] text-red-600 font-bold">库存不足，建议及时补货</p>
                    </div>
                  )}
                </div>
              )}

              {/* 7天数据 */}
              <div className="bg-gray-50 rounded-xl p-3">
                <h5 className="text-[11px] font-bold text-black mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  近7天数据
                </h5>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">销量</span>
                    <span className="text-[12px] font-bold text-black">{selectedProduct.sales7d} 件</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">营收</span>
                    <span className="text-[12px] font-bold text-black">¥{selectedProduct.revenue7d}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">利润</span>
                    <span className="text-[12px] font-bold text-green-600">
                      ¥{selectedProduct.sales7d * (selectedProduct.price - selectedProduct.cost)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 营销素材入口 */}
              <div 
                onClick={() => {
                  setShowDetailModal(false);
                  onNavigateToMaterials?.();
                }}
                className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-3 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <ImageIcon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h5 className="text-[11px] font-black text-black">营销素材管理</h5>
                      <p className="text-[8px] text-gray-600">海报、文案、视频等推广资料</p>
                    </div>
                  </div>
                  <div className="text-[20px]">→</div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all flex items-center justify-center gap-1.5">
                  <Edit className="w-3.5 h-3.5" />
                  编辑商品
                </button>
                <button className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-1.5">
                  <Archive className="w-3.5 h-3.5" />
                  {selectedProduct.status === '下架' ? '上架' : '下架'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
