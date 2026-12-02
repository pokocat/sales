import { useState } from 'react';
import {
  Package,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Sparkles,
  Grid,
  List,
  Tag,
  ShoppingCart,
  BookOpen,
  Globe,
  Pill,
  Link,
  Store,
  Star,
  TrendingUp,
} from 'lucide-react';

type ProductType = 'physical' | 'knowledge' | 'cross-border' | 'medicine' | 'cps';
type ProductStatus = 'active' | 'draft' | 'sold-out';
type ViewMode = 'grid' | 'list';

interface Product {
  id: string;
  name: string;
  type: ProductType;
  status: ProductStatus;
  price: number;
  stock?: number;
  sales: number;
  category: string;
  supplier?: string;
  platform?: string;
  country?: string;
  shippingMethod?: string;
  isSelfOperated?: boolean;
  thumbnail: string;
  tags: string[];
}

export function ProductManagementHub() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedType, setSelectedType] = useState<ProductType | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAIUpload, setShowAIUpload] = useState(false);

  // 模拟产品数据
  const products: Product[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 60粒装',
      type: 'physical',
      status: 'active',
      price: 299,
      stock: 1250,
      sales: 3456,
      category: '营养补充剂',
      supplier: '优品国际贸易',
      isSelfOperated: true,
      thumbnail: 'from-blue-500 to-indigo-500',
      tags: ['自营', '热销', '新品'],
    },
    {
      id: '2',
      name: '健康营养学精品课程',
      type: 'knowledge',
      status: 'active',
      price: 199,
      sales: 876,
      category: '健康课程',
      supplier: '健康知识学院',
      thumbnail: 'from-purple-500 to-pink-500',
      tags: ['知识付费', '热门'],
    },
    {
      id: '3',
      name: '日本进口胶原蛋白粉',
      type: 'cross-border',
      status: 'active',
      price: 458,
      stock: 560,
      sales: 2341,
      category: '美妆个护',
      supplier: '跨境优选供应商',
      country: '日本',
      shippingMethod: '保税仓发货',
      thumbnail: 'from-pink-500 to-rose-500',
      tags: ['跨境', '海外直邮'],
    },
    {
      id: '4',
      name: '阿莫西林胶囊 500mg*24粒',
      type: 'medicine',
      status: 'active',
      price: 28.5,
      stock: 3200,
      sales: 1567,
      category: 'OTC药品',
      supplier: '良品药业供应链',
      thumbnail: 'from-green-500 to-emerald-500',
      tags: ['处方药', '需凭证'],
    },
    {
      id: '5',
      name: '美的电饭煲 4L智能款',
      type: 'cps',
      status: 'active',
      price: 399,
      sales: 4532,
      category: '家电数码',
      platform: '淘宝联盟',
      thumbnail: 'from-orange-500 to-red-500',
      tags: ['CPS', '佣金20%'],
    },
    {
      id: '6',
      name: '保健品组合套餐+在线课程',
      type: 'knowledge',
      status: 'active',
      price: 599,
      stock: 450,
      sales: 678,
      category: '组合套餐',
      supplier: '健康知识学院',
      thumbnail: 'from-indigo-500 to-purple-500',
      tags: ['套餐', '组合优惠'],
    },
    {
      id: '7',
      name: '美国进口鱼油软胶囊',
      type: 'cross-border',
      status: 'active',
      price: 328,
      stock: 890,
      sales: 3210,
      category: '营养补充剂',
      supplier: '优品国际贸易',
      country: '美国',
      shippingMethod: '海外直邮',
      isSelfOperated: false,
      thumbnail: 'from-cyan-500 to-blue-500',
      tags: ['跨境', '非自营'],
    },
    {
      id: '8',
      name: '小米手环7 NFC版',
      type: 'cps',
      status: 'active',
      price: 269,
      sales: 8765,
      category: '智能穿戴',
      platform: '京东联盟',
      thumbnail: 'from-red-500 to-pink-500',
      tags: ['CPS', '京东'],
    },
  ];

  const productTypes = [
    { value: 'all' as const, label: '全部产品', icon: Package, color: 'gray' },
    { value: 'physical' as const, label: '商品类', icon: ShoppingCart, color: 'blue' },
    { value: 'knowledge' as const, label: '知识付费', icon: BookOpen, color: 'purple' },
    { value: 'cross-border' as const, label: '跨境产品', icon: Globe, color: 'pink' },
    { value: 'medicine' as const, label: '药品类', icon: Pill, color: 'green' },
    { value: 'cps' as const, label: 'CPS产品', icon: Link, color: 'orange' },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || product.type === selectedType;
    return matchesSearch && matchesType;
  });

  // 统计数据
  const stats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    totalSales: products.reduce((sum, p) => sum + p.sales, 0),
    avgPrice: (products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(0),
  };

  const getTypeColor = (type: ProductType) => {
    const typeInfo = productTypes.find(t => t.value === type);
    return typeInfo?.color || 'gray';
  };

  const getTypeIcon = (type: ProductType) => {
    const typeInfo = productTypes.find(t => t.value === type);
    return typeInfo?.icon || Package;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">产品管理中心</h1>
        <p className="text-gray-600">管理所有产品类型，支持AI智能上货和多样化展示</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">产品总数</p>
              <p className="text-3xl font-semibold">{stats.total}</p>
            </div>
            <Package className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">在售中</p>
              <p className="text-3xl font-semibold">{stats.active}</p>
            </div>
            <ShoppingCart className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">总销量</p>
              <p className="text-3xl font-semibold">{(stats.totalSales / 1000).toFixed(1)}k</p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm mb-1">平均价格</p>
              <p className="text-3xl font-semibold">¥{stats.avgPrice}</p>
            </div>
            <Star className="w-12 h-12 opacity-30" />
          </div>
        </div>
      </div>

      {/* 产品类型导航 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-wrap gap-3">
          {productTypes.map((type) => {
            const Icon = type.icon;
            const isActive = selectedType === type.value;
            const count = type.value === 'all' 
              ? products.length 
              : products.filter(p => p.type === type.value).length;

            return (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? `bg-${type.color}-500 text-white shadow-lg`
                    : `bg-${type.color}-50 text-${type.color}-700 hover:bg-${type.color}-100`
                }`}
                style={isActive ? {
                  backgroundColor: `var(--${type.color}-500)`,
                } : {}}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{type.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  isActive ? 'bg-white/20' : `bg-${type.color}-200`
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 操作栏 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 搜索框 */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索产品名称、分类、供应商..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          {/* 视图切换 */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          {/* 批量操作 */}
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-5 h-5" />
              <span>导出</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              <Upload className="w-5 h-5" />
              <span>批量导入</span>
            </button>
          </div>

          {/* AI上货按钮 */}
          <button
            onClick={() => setShowAIUpload(true)}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
          >
            <Sparkles className="w-5 h-5" />
            <span>AI智能上货</span>
          </button>

          {/* 添加产品 */}
          <button className="flex items-center gap-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            <Plus className="w-5 h-5" />
            <span>添加产品</span>
          </button>
        </div>
      </div>

      {/* 产品列表 - 网格视图 */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const TypeIcon = getTypeIcon(product.type);
            const typeColor = getTypeColor(product.type);

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden group"
              >
                {/* 产品图片 */}
                <div className={`h-48 bg-gradient-to-br ${product.thumbnail} flex items-center justify-center relative`}>
                  <Package className="w-16 h-16 text-white opacity-50" />
                  
                  {/* 产品标签 */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 产品类型图标 */}
                  <div className="absolute top-3 right-3">
                    <div className={`p-2 bg-white/90 backdrop-blur-sm rounded-lg`}>
                      <TypeIcon className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* 产品信息 */}
                <div className="p-4">
                  <h3 className="font-medium mb-2 line-clamp-2 h-12">{product.name}</h3>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-semibold text-red-600">
                      ¥{product.price}
                    </span>
                    {product.stock !== undefined && (
                      <span className="text-sm text-gray-500">
                        库存: {product.stock}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>销量: {product.sales}</span>
                    <span>{product.category}</span>
                  </div>

                  {/* 额外信息 */}
                  {product.platform && (
                    <div className="text-xs text-gray-500 mb-2">
                      平台: {product.platform}
                    </div>
                  )}
                  {product.country && (
                    <div className="text-xs text-gray-500 mb-2">
                      产地: {product.country} · {product.shippingMethod}
                    </div>
                  )}
                  {product.supplier && (
                    <div className="text-xs text-gray-500 mb-3">
                      供应商: {product.supplier}
                    </div>
                  )}

                  {/* 操作按钮 */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                      编辑
                    </button>
                    <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                      详情
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 产品列表 - 列表视图 */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filteredProducts.map((product) => {
            const TypeIcon = getTypeIcon(product.type);

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-6">
                  {/* 产品图片 */}
                  <div className={`w-24 h-24 bg-gradient-to-br ${product.thumbnail} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Package className="w-12 h-12 text-white opacity-50" />
                  </div>

                  {/* 产品信息 */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{product.name}</h3>
                          <div className="flex items-center gap-2">
                            <TypeIcon className="w-4 h-4 text-gray-500" />
                            {product.tags.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <span>分类: {product.category}</span>
                          {product.supplier && <span>供应商: {product.supplier}</span>}
                          {product.platform && <span>平台: {product.platform}</span>}
                          {product.country && <span>产地: {product.country}</span>}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-semibold text-red-600 mb-1">
                          ¥{product.price}
                        </p>
                        <p className="text-sm text-gray-500">销量: {product.sales}</p>
                      </div>
                    </div>

                    {/* 额外信息栏 */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        {product.stock !== undefined && (
                          <span>库存: {product.stock}</span>
                        )}
                        {product.shippingMethod && (
                          <span>发货: {product.shippingMethod}</span>
                        )}
                        <span className={`px-2 py-1 rounded ${
                          product.status === 'active' 
                            ? 'bg-green-50 text-green-600'
                            : 'bg-gray-50 text-gray-600'
                        }`}>
                          {product.status === 'active' ? '在售' : '草稿'}
                        </span>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                          编辑
                        </button>
                        <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                          详情
                        </button>
                        <button className="px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm flex items-center gap-1">
                          <Sparkles className="w-4 h-4" />
                          AI优化
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 空状态 */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">暂无符合条件的产品</p>
          <p className="text-sm text-gray-400">尝试调整搜索条件或使用AI智能上货</p>
        </div>
      )}
    </div>
  );
}
