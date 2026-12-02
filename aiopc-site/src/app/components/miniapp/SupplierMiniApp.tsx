import { useState } from 'react';
import {
  Home,
  Package,
  TrendingUp,
  User,
  Share2,
  Upload,
  DollarSign,
  Award,
  Star,
  CheckCircle,
  Clock,
  ShoppingBag,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Gift,
  Users,
  BarChart3,
  Settings,
  Bell,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
} from 'lucide-react';

type MiniAppPage = 'home' | 'products' | 'earnings' | 'profile' | 'invite' | 'upload' | 'ai-optimize';

interface Product {
  id: string;
  name: string;
  price: number;
  sales: number;
  stock: number;
  status: 'active' | 'review' | 'draft';
  image: string;
}

interface Earnings {
  today: number;
  week: number;
  month: number;
  total: number;
  inviteReward: number;
  salesCommission: number;
}

export function SupplierMiniApp() {
  const [currentPage, setCurrentPage] = useState<MiniAppPage>('home');

  // 模拟数据
  const supplierInfo = {
    name: '优品国际贸易',
    level: 'A+',
    score: 92,
    avatar: 'from-blue-500 to-indigo-500',
  };

  const stats = {
    products: 156,
    activeSales: 3456,
    monthRevenue: 285000,
    invites: 12,
  };

  const earnings: Earnings = {
    today: 1250,
    week: 8500,
    month: 28500,
    total: 185000,
    inviteReward: 45000,
    salesCommission: 140000,
  };

  const products: Product[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 60粒',
      price: 299,
      sales: 3456,
      stock: 1250,
      status: 'active',
      image: 'from-blue-500 to-indigo-500',
    },
    {
      id: '2',
      name: '日本进口胶原蛋白粉',
      price: 458,
      sales: 2341,
      stock: 560,
      status: 'active',
      image: 'from-pink-500 to-rose-500',
    },
    {
      id: '3',
      name: '维生素C咀嚼片',
      price: 89,
      sales: 0,
      stock: 0,
      status: 'review',
      image: 'from-orange-500 to-red-500',
    },
  ];

  const renderHomePage = () => (
    <div className="pb-20">
      {/* 顶部横幅 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-16 h-16 bg-gradient-to-br ${supplierInfo.avatar} rounded-full flex items-center justify-center text-2xl`}>
              🏢
            </div>
            <div>
              <h2 className="text-lg font-semibold">{supplierInfo.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 bg-white/20 rounded text-xs">等级 {supplierInfo.level}</span>
                <span className="px-2 py-0.5 bg-white/20 rounded text-xs flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {supplierInfo.score}分
                </span>
              </div>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-lg">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {/* 数据卡片 */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.products}</p>
            <p className="text-xs text-blue-100 mt-1">产品数</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.activeSales}</p>
            <p className="text-xs text-blue-100 mt-1">总销量</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{(stats.monthRevenue / 10000).toFixed(0)}万</p>
            <p className="text-xs text-blue-100 mt-1">月营收</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.invites}</p>
            <p className="text-xs text-blue-100 mt-1">邀请数</p>
          </div>
        </div>
      </div>

      {/* 快捷操作 */}
      <div className="p-4">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="font-semibold mb-3">快捷操作</h3>
          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={() => setCurrentPage('upload')}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">上传产品</span>
            </button>
            <button
              onClick={() => setCurrentPage('ai-optimize')}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">AI优化</span>
            </button>
            <button
              onClick={() => setCurrentPage('invite')}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">邀请有礼</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">数据分析</span>
            </button>
          </div>
        </div>

        {/* 今日收益 */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-sm p-4 mb-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-green-100">今日收益</span>
            <button className="text-xs text-green-100">查看详情 →</button>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-semibold">¥{earnings.today.toLocaleString()}</span>
            <span className="text-sm text-green-100 mb-1">+12.5%</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div>
              <p className="text-xs text-green-100">本周</p>
              <p className="text-lg font-semibold mt-1">¥{(earnings.week / 1000).toFixed(1)}k</p>
            </div>
            <div>
              <p className="text-xs text-green-100">本月</p>
              <p className="text-lg font-semibold mt-1">¥{(earnings.month / 1000).toFixed(1)}k</p>
            </div>
            <div>
              <p className="text-xs text-green-100">累计</p>
              <p className="text-lg font-semibold mt-1">¥{(earnings.total / 10000).toFixed(0)}万</p>
            </div>
          </div>
        </div>

        {/* 热销产品 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">热销产品</h3>
            <button
              onClick={() => setCurrentPage('products')}
              className="text-sm text-blue-600"
            >
              查看全部 →
            </button>
          </div>
          <div className="space-y-3">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-16 h-16 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center`}>
                  <Package className="w-8 h-8 text-white opacity-50" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{product.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-red-600 font-semibold">¥{product.price}</span>
                    <span className="text-xs text-gray-500">销量 {product.sales}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductsPage = () => (
    <div className="pb-20">
      {/* 顶部搜索栏 */}
      <div className="bg-white p-4 sticky top-0 z-10 shadow-sm">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索产品..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <div className="flex gap-2 mt-3">
          <button className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs">
            全部 ({products.length})
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
            在售 ({products.filter(p => p.status === 'active').length})
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
            审核中 ({products.filter(p => p.status === 'review').length})
          </button>
        </div>
      </div>

      {/* 产品列表 */}
      <div className="p-4 space-y-3">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start gap-3">
              <div className={`w-20 h-20 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Package className="w-10 h-10 text-white opacity-50" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium">{product.name}</h3>
                  {product.status === 'active' && (
                    <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs rounded-full flex-shrink-0">
                      在售
                    </span>
                  )}
                  {product.status === 'review' && (
                    <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs rounded-full flex-shrink-0">
                      审核中
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-red-600 font-semibold">¥{product.price}</span>
                  <span className="text-gray-500">库存 {product.stock}</span>
                  <span className="text-gray-500">销量 {product.sales}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm">
                编辑
              </button>
              <button className="flex-1 py-2 bg-purple-50 text-purple-600 rounded-lg text-sm flex items-center justify-center gap-1">
                <Sparkles className="w-4 h-4" />
                AI优化
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 添加产品按钮 */}
      <button
        onClick={() => setCurrentPage('upload')}
        className="fixed right-4 bottom-24 w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );

  const renderInvitePage = () => (
    <div className="pb-20">
      {/* 邀请横幅 */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">邀请供应商有礼</h2>
        <p className="text-purple-100 text-sm">邀请好友成为供应商，获得丰厚奖励</p>
      </div>

      {/* 我的邀请数据 */}
      <div className="p-4">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="font-semibold mb-4">我的邀请数据</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-blue-600">12</p>
              <p className="text-xs text-gray-500 mt-1">累计邀请</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-green-600">10</p>
              <p className="text-xs text-gray-500 mt-1">已通过</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-orange-600">2</p>
              <p className="text-xs text-gray-500 mt-1">审核中</p>
            </div>
          </div>
        </div>

        {/* 邀请奖励 */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-sm p-4 mb-4 text-white">
          <h3 className="font-semibold mb-3">邀请奖励</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-green-100 text-xs mb-1">累计奖励</p>
              <p className="text-2xl font-semibold">¥{(earnings.inviteReward / 1000).toFixed(0)}k</p>
            </div>
            <div>
              <p className="text-green-100 text-xs mb-1">本月奖励</p>
              <p className="text-2xl font-semibold">¥4.2k</p>
            </div>
          </div>
        </div>

        {/* 奖励规则 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Gift className="w-5 h-5 text-purple-500" />
            奖励规则
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                1
              </div>
              <div>
                <p className="font-medium text-sm">注册奖励</p>
                <p className="text-xs text-gray-600 mt-1">供应商注册成功即得 ¥300</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                2
              </div>
              <div>
                <p className="font-medium text-sm">销售提成</p>
                <p className="text-xs text-gray-600 mt-1">永久获得2%销售提成</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                3
              </div>
              <div>
                <p className="font-medium text-sm">里程碑奖励</p>
                <p className="text-xs text-gray-600 mt-1">达成目标额外获得奖励</p>
              </div>
            </div>
          </div>
        </div>

        {/* 邀请按钮 */}
        <div className="space-y-3">
          <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5" />
            分享邀请链接
          </button>
          <button className="w-full py-4 bg-white border-2 border-purple-500 text-purple-600 rounded-xl font-semibold flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5" />
            生成邀请海报
          </button>
        </div>

        {/* 我的邀请码 */}
        <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-2">我的专属邀请码</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-mono font-semibold">ABC123</p>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm">
              复制
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUploadPage = () => (
    <div className="pb-20">
      {/* 顶部标题 */}
      <div className="bg-white p-4 border-b">
        <h2 className="text-lg font-semibold">上传产品</h2>
        <p className="text-sm text-gray-600 mt-1">选择上货方式，快速上架产品</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 上货方式 */}
        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">一键搬运</h3>
              <p className="text-xs text-gray-600 mt-1">粘贴淘宝/京东链接，AI自动抓取</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">图片识别</h3>
              <p className="text-xs text-gray-600 mt-1">上传产品图片，AI自动识别</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">批量导入</h3>
              <p className="text-xs text-gray-600 mt-1">Excel批量导入产品信息</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Edit className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">手动上传</h3>
              <p className="text-xs text-gray-600 mt-1">手动填写产品信息</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        {/* AI功能提示 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI智能辅助</h3>
              <ul className="space-y-1 text-xs text-gray-700">
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>自动生成产品标题和描述</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>智能推荐价格和标签</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>一键生成营销素材</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAIOptimizePage = () => (
    <div className="pb-20">
      {/* 顶部标题 */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-xl font-semibold">AI产品优化</h2>
        </div>
        <p className="text-purple-100 text-sm">让AI帮你优化产品，提升转化率</p>
      </div>

      <div className="p-4 space-y-4">
        {/* AI功能卡片 */}
        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">AI基础信息生成</h3>
              <p className="text-xs text-gray-600 mt-1">智能生成产品标题、描述、卖点</p>
              <div className="flex gap-1 mt-2">
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">标题</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">描述</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">卖点</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">AI智能定价</h3>
              <p className="text-xs text-gray-600 mt-1">根据市场数据推荐最优价格</p>
              <div className="flex gap-1 mt-2">
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">竞品分析</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">价格策略</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Share2 className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">AI朋友圈素材</h3>
              <p className="text-xs text-gray-600 mt-1">生成高转化朋友圈文案</p>
              <div className="flex gap-1 mt-2">
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">文案</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">配图</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">标签</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-pink-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">AI社群种草</h3>
              <p className="text-xs text-gray-600 mt-1">生成社群分享种草内容</p>
              <div className="flex gap-1 mt-2">
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">测评</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">话题</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">AI详情页优化</h3>
              <p className="text-xs text-gray-600 mt-1">生成高转化详情页结构</p>
              <div className="flex gap-1 mt-2">
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">8屏结构</span>
                <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">痛点分析</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        {/* 一键优化全部 */}
        <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5" />
          一键优化全部
        </button>
      </div>
    </div>
  );

  const renderProfilePage = () => (
    <div className="pb-20">
      {/* 个人信息卡片 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center gap-4">
          <div className={`w-20 h-20 bg-gradient-to-br ${supplierInfo.avatar} rounded-full flex items-center justify-center text-3xl`}>
            🏢
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold">{supplierInfo.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                等级 {supplierInfo.level}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center gap-1">
                <Star className="w-4 h-4" />
                {supplierInfo.score}分
              </span>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-lg">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* 功能菜单 */}
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-purple-500" />
              <span className="font-medium">我的评分</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{supplierInfo.score}分</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 border-t">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-500" />
              <span className="font-medium">资质认证</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-600 rounded-full">已认证</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 border-t">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-green-500" />
              <span className="font-medium">数据统计</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 border-t">
            <div className="flex items-center gap-3">
              <Gift className="w-5 h-5 text-orange-500" />
              <span className="font-medium">我的邀请</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{stats.invites}人</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="font-medium">消息通知</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 border-t">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-500" />
              <span className="font-medium">设置</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );

  // 底部导航
  const renderBottomNav = () => {
    const navItems = [
      { id: 'home' as MiniAppPage, label: '首页', icon: Home },
      { id: 'products' as MiniAppPage, label: '产品', icon: Package },
      { id: 'earnings' as MiniAppPage, label: '收益', icon: TrendingUp },
      { id: 'profile' as MiniAppPage, label: '我的', icon: User },
    ];

    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
        <div className="grid grid-cols-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex flex-col items-center justify-center py-2 ${
                  isActive ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      {/* 顶部状态栏 */}
      <div className="bg-white px-4 py-2 flex items-center justify-between text-xs text-gray-600">
        <span>9:41</span>
        <span>供应商小程序</span>
        <span>⚡ 📶</span>
      </div>

      {/* 页面内容 */}
      <div>
        {currentPage === 'home' && renderHomePage()}
        {currentPage === 'products' && renderProductsPage()}
        {currentPage === 'invite' && renderInvitePage()}
        {currentPage === 'upload' && renderUploadPage()}
        {currentPage === 'ai-optimize' && renderAIOptimizePage()}
        {currentPage === 'earnings' && (
          <div className="p-4 text-center">
            <p className="text-gray-500">收益页面开发中...</p>
          </div>
        )}
        {currentPage === 'profile' && renderProfilePage()}
      </div>

      {/* 底部导航 */}
      {renderBottomNav()}
    </div>
  );
}
