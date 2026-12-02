import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Truck,
  Database,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Tag,
  DollarSign,
  Layers,
  ChevronRight,
  Zap,
  BarChart3,
  FileText,
  Building2
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MiniSupplyChainPageProps {
  currentIdentity?: 'super-eco' | 'eco' | 'saas' | 'platform';
  initialTab?: 'inventory' | 'pending' | 'suppliers';
  onNavigate?: (page: string, params?: any) => void;
}

export function MiniSupplyChainPage({ currentIdentity, initialTab = 'inventory', onNavigate }: MiniSupplyChainPageProps) {
  const [activeTab, setActiveTab] = useState<'inventory' | 'pending' | 'suppliers'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  // 库存统计
  const inventoryStats = [
    { label: '在售商品', value: 256, change: '+12', color: 'blue', icon: Package },
    { label: '库存预警', value: 18, change: '+3', color: 'orange', icon: AlertTriangle },
    { label: '待上架', value: 32, change: '-5', color: 'purple', icon: Clock },
    { label: '今日出库', value: 145, change: '+28', color: 'green', icon: Truck },
  ];

  // 在售商品数据
  const inventoryProducts = [
    {
      id: 1,
      name: '玻尿酸精华液套装',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop',
      sku: 'SKU001',
      stock: 458,
      safeStock: 100,
      sales: 328,
      status: 'normal',
      price: 158,
      category: '美妆个护'
    },
    {
      id: 2,
      name: '胶原蛋白肽粉',
      image: 'https://images.unsplash.com/photo-1556228852-80980e0e6308?w=200&h=200&fit=crop',
      sku: 'SKU002',
      stock: 45,
      safeStock: 100,
      sales: 256,
      status: 'low',
      price: 299,
      category: '保健品'
    },
    {
      id: 3,
      name: '维生素C片剂',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop',
      sku: 'SKU003',
      stock: 0,
      safeStock: 50,
      sales: 189,
      status: 'out',
      price: 89,
      category: '保健品'
    },
  ];

  // 待上架商品
  const pendingProducts = [
    {
      id: 1,
      name: '玫瑰精油面膜套装',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&h=200&fit=crop',
      score: 92,
      status: 'reviewing',
      submitTime: '2小时前'
    },
    {
      id: 2,
      name: '益生菌粉剂',
      image: 'https://images.unsplash.com/photo-1587334207863-c5d917adfded?w=200&h=200&fit=crop',
      score: 88,
      status: 'approved',
      submitTime: '5小时前'
    },
  ];

  // 供应商数据
  const suppliers = [
    {
      id: 1,
      name: '优质美妆供应商A',
      products: 128,
      rating: 4.8,
      cooperation: '2年',
      status: 'active'
    },
    {
      id: 2,
      name: '健康品供应商B',
      products: 86,
      rating: 4.6,
      cooperation: '1年',
      status: 'active'
    },
  ];

  const getStatusBadge = (status: string) => {
    const badges = {
      normal: { text: '正常', color: 'bg-green-100 text-green-600' },
      low: { text: '库存低', color: 'bg-orange-100 text-orange-600' },
      out: { text: '缺货', color: 'bg-red-100 text-red-600' },
      reviewing: { text: '审核中', color: 'bg-blue-100 text-blue-600' },
      approved: { text: '已通过', color: 'bg-green-100 text-green-600' },
      active: { text: '合作中', color: 'bg-green-100 text-green-600' },
    };
    return badges[status as keyof typeof badges] || badges.normal;
  };

  const renderInventory = () => (
    <div className="space-y-3 pb-4">
      {inventoryProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-white rounded-xl shadow-sm overflow-hidden"
        >
          <div className="flex gap-3 p-3">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 mb-1 truncate">
                {product.name}
              </h3>
              <div className="text-xs text-gray-500 mb-2">{product.sku} · {product.category}</div>
              
              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="text-gray-500">库存:</span>
                  <span className={`ml-1 font-medium ${
                    product.status === 'out' ? 'text-red-600' :
                    product.status === 'low' ? 'text-orange-600' : 'text-green-600'
                  }`}>
                    {product.stock}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">销量:</span>
                  <span className="ml-1 font-medium text-blue-600">{product.sales}</span>
                </div>
                <div>
                  <span className="text-gray-500">售价:</span>
                  <span className="ml-1 font-medium text-gray-900">¥{product.price}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex border-t border-gray-100">
            <button className="flex-1 py-2 text-center text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              查看
            </button>
            <div className="w-px bg-gray-100" />
            <button className="flex-1 py-2 text-center text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
              <Edit className="w-3.5 h-3.5" />
              编辑
            </button>
            <div className="w-px bg-gray-100" />
            <button className="flex-1 py-2 text-center text-xs text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              补货
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderPending = () => (
    <div className="space-y-3 pb-4">
      {pendingProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-white rounded-xl shadow-sm p-3"
        >
          <div className="flex gap-3">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-900 truncate flex-1">
                  {product.name}
                </h3>
                <span className={`px-2 py-0.5 rounded text-[10px] ${getStatusBadge(product.status).color} ml-2`}>
                  {getStatusBadge(product.status).text}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                <span>AI评分: <span className="text-purple-600 font-medium">{product.score}</span></span>
                <span>{product.submitTime}</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-1.5 px-3 bg-gray-100 text-gray-700 rounded-lg text-xs hover:bg-gray-200 transition-colors">
                  查看详情
                </button>
                {product.status === 'approved' && (
                  <button className="flex-1 py-1.5 px-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-xs hover:opacity-90 transition-opacity">
                    立即上架
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderSuppliers = () => (
    <div className="space-y-3 pb-4">
      {suppliers.map((supplier, index) => (
        <motion.div
          key={supplier.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-white rounded-xl shadow-sm p-4"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 mb-1">{supplier.name}</h3>
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] ${getStatusBadge(supplier.status).color}`}>
                {getStatusBadge(supplier.status).text}
              </span>
            </div>
            <button className="p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600">{supplier.products}</div>
              <div className="text-xs text-gray-500">供应商品</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-orange-600">{supplier.rating}</div>
              <div className="text-xs text-gray-500">评分</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-purple-600">{supplier.cooperation}</div>
              <div className="text-xs text-gray-500">合作时长</div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-1">
              <Package className="w-3.5 h-3.5" />
              商品
            </button>
            <button 
              onClick={() => onNavigate?.('supplier_archive', { id: supplier.id, name: supplier.name })}
              className="flex-1 py-2 bg-[#CCFF00] text-black rounded-lg text-[10px] font-bold hover:bg-[#b3e600] transition-colors flex items-center justify-center gap-1 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              档案
            </button>
            <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
              <BarChart3 className="w-3.5 h-3.5" />
              数据
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-[#F5F7F9]">
      {/* 📐 顶部导航区 - 黄绿色区域 */}
      <div className="bg-[#CCFF00] px-4 pt-4 pb-8 rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* 标题 */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <h1 className="text-xl font-black text-black">供应链管理</h1>
          </div>

          {/* 库存统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            {inventoryStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-2.5 text-center shadow-sm"
                >
                  <div className="flex items-center justify-center mb-1">
                    <Icon className="w-4 h-4 text-black" />
                  </div>
                  <div className="text-base font-black text-black">{stat.value}</div>
                  <div className="text-[9px] text-gray-500 font-bold truncate">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          {/* 标签页切换 */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative">
            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === 'inventory'
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              <Package className="w-3 h-3" />
              在售商品
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === 'pending'
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              <Clock className="w-3 h-3" />
              待上架
            </button>
            <button
              onClick={() => setActiveTab('suppliers')}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === 'suppliers'
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              <Building2 className="w-3 h-3" />
              供应商
            </button>
          </div>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="px-4 pt-3 pb-2 shrink-0 bg-[#F5F7F9]">
        <div className="bg-black/10 p-2 rounded-[14px]">
          <div className="bg-white rounded-[8px] h-7 flex items-center shadow-sm px-3">
            <Search className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`搜索${activeTab === 'inventory' ? '商品' : activeTab === 'pending' ? '待审商品' : '供应商'}...`}
              className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
            />
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {activeTab === 'inventory' && renderInventory()}
        {activeTab === 'pending' && renderPending()}
        {activeTab === 'suppliers' && renderSuppliers()}
      </div>
    </div>
  );
}