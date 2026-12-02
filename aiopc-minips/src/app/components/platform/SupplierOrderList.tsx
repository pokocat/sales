import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronDown, 
  MoreHorizontal, 
  Eye, 
  Copy, 
  Truck, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Package, 
  CreditCard, 
  Tag, 
  Smartphone, 
  Globe, 
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../figma/ImageWithFallback';

// Mock Data Types
interface Order {
  id: string;
  orderNo: string;
  platform: 'douyin' | 'kuaishou' | 'pdd' | 'taobao' | 'other';
  agentName: string;
  referrer: string;
  createTime: string;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled' | 'refunded';
  product: {
    name: string;
    image: string;
    spec: string;
    sku: string;
  };
  quantity: number;
  amount: number;
  promotionAmount: number;
  recipient: {
    name: string;
    phone: string;
    address: string;
  };
}

// Stats Component
const StatsCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <h3 className="text-xl font-bold text-gray-900">{value}</h3>
      {subtext && <p className="text-[10px] text-gray-400 mt-1">{subtext}</p>}
    </div>
    <div className={`p-2 rounded-lg ${color}`}>
      <Icon className="w-4 h-4 text-white" />
    </div>
  </div>
);

// Helper for Status Badge
const StatusBadge = ({ status }: { status: Order['status'] }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-gray-100 text-gray-700',
    refunded: 'bg-red-100 text-red-700'
  };
  
  const labels = {
    pending: '待付款',
    paid: '待发货',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消',
    refunded: '售后/退款'
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

// Helper for Platform
const PlatformBadge = ({ platform }: { platform: Order['platform'] }) => {
  const platforms = {
    douyin: { label: '抖音', color: 'bg-black text-white' },
    kuaishou: { label: '快手', color: 'bg-orange-500 text-white' },
    pdd: { label: '拼多多', color: 'bg-red-500 text-white' },
    taobao: { label: '淘宝', color: 'bg-orange-400 text-white' },
    other: { label: '其他', color: 'bg-gray-500 text-white' }
  };
  
  const p = platforms[platform];
  
  return (
    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1 ${p.color}`}>
      {platform === 'douyin' && <Smartphone className="w-2 h-2" />}
      {platform === 'pdd' && <ShoppingBag className="w-2 h-2" />}
      {p.label}
    </span>
  );
};

export function SupplierOrderList({ supplier }: { supplier: any }) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPlatform, setFilterPlatform] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Orders Data
  const orders: Order[] = [
    {
      id: '1',
      orderNo: 'ORD-20240115-001',
      platform: 'douyin',
      agentName: '极速供应链',
      referrer: '李佳琦',
      createTime: '2024-01-15 14:30:00',
      status: 'shipped',
      product: {
        name: '无线蓝牙耳机 Pro Max - 降噪版',
        image: 'figma:asset/76faf8f617b56e6f079c5a7ead8f927f5a5fee32.png', // Placeholder
        spec: '白色 / 256G',
        sku: 'SKU-001'
      },
      quantity: 2,
      amount: 598.00,
      promotionAmount: 50.00,
      recipient: {
        name: '张三',
        phone: '138****1234',
        address: '浙江省杭州市余杭区五常街道...'
      }
    },
    {
      id: '2',
      orderNo: 'ORD-20240115-002',
      platform: 'pdd',
      agentName: '拼拼优选',
      referrer: '王小二',
      createTime: '2024-01-15 15:45:12',
      status: 'pending',
      product: {
        name: '智能运动手表 GT4',
        image: 'figma:asset/f2dddff10fce8c5cc0468d3c13d16d6eeadcbdb7.png', // Placeholder
        spec: '黑色 / 运动版',
        sku: 'SKU-002'
      },
      quantity: 1,
      amount: 1299.00,
      promotionAmount: 100.00,
      recipient: {
        name: '李四',
        phone: '139****5678',
        address: '上海市浦东新区张江高科...'
      }
    },
    // Add more dummy data as needed
  ];

  const filteredOrders = orders.filter(order => {
    if (filterStatus !== 'all' && order.status !== filterStatus) return false;
    if (filterPlatform !== 'all' && order.platform !== filterPlatform) return false;
    if (searchTerm && !order.orderNo.includes(searchTerm) && !order.product.name.includes(searchTerm)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4">
        <StatsCard 
          title="今日订单" 
          value="128" 
          subtext="+12% 较昨日" 
          icon={ShoppingBag} 
          color="bg-blue-500" 
        />
        <StatsCard 
          title="今日销售额" 
          value="¥45,280" 
          subtext="客单价 ¥353" 
          icon={TrendingUp} 
          color="bg-green-500" 
        />
        <StatsCard 
          title="待发货" 
          value="42" 
          subtext="包含 3 个急单" 
          icon={Truck} 
          color="bg-orange-500" 
        />
        <StatsCard 
          title="售后处理" 
          value="5" 
          subtext="待介入 1 单" 
          icon={AlertCircle} 
          color="bg-red-500" 
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索订单号、商品名称、收件人..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <select 
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">全部平台</option>
            <option value="douyin">抖音</option>
            <option value="kuaishou">快手</option>
            <option value="pdd">拼多多</option>
          </select>

          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">全部状态</option>
            <option value="pending">待付款</option>
            <option value="paid">待发货</option>
            <option value="shipped">已发货</option>
            <option value="completed">已完成</option>
          </select>
          
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Order List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div key={order.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            {/* Order Header */}
            <div className="bg-gray-50/50 px-4 py-3 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <PlatformBadge platform={order.platform} />
                <div 
                  className="flex items-center gap-1 group/orderno cursor-pointer hover:bg-white px-1.5 py-0.5 rounded transition-colors" 
                  onClick={() => {
                    navigator.clipboard.writeText(order.orderNo);
                    toast.success('订单号已复制');
                  }}
                  title="点击复制订单号"
                >
                  <span className="text-xs text-gray-500">订单号:</span>
                  <span className="text-xs font-mono font-bold text-gray-700 group-hover/orderno:text-blue-600 transition-colors">
                    {order.orderNo}
                  </span>
                  <Copy className="w-3 h-3 text-gray-400 opacity-0 group-hover/orderno:opacity-100 transition-opacity" />
                </div>
                <span className="text-gray-300">|</span>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {order.createTime}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-gray-500">渠道商:</span>
                  <span className="font-medium text-gray-700">{order.agentName}</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-gray-500">推荐人:</span>
                  <span className="font-medium text-gray-700">{order.referrer}</span>
                </div>
                <StatusBadge status={order.status} />
              </div>
            </div>

            {/* Order Content */}
            <div className="p-4 flex flex-col md:flex-row gap-6">
              {/* Product Info */}
              <div className="flex-1 flex gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                   <img 
                      src={order.product.image} 
                      alt={order.product.name} 
                      className="w-full h-full object-cover"
                   />
                </div>
                <div className="flex-1 min-w-0">
                   <h4 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">{order.product.name}</h4>
                   <p className="text-xs text-gray-500 mb-2">{order.product.spec} | {order.product.sku}</p>
                   <div className="flex items-center gap-4 text-xs">
                      <div className="bg-gray-100 px-2 py-1 rounded text-gray-600">x{order.quantity}</div>
                      <div className="text-red-500 font-medium">活动优惠: -¥{order.promotionAmount}</div>
                   </div>
                </div>
              </div>

              {/* Amount Info */}
              <div className="w-32 flex flex-col justify-center border-l border-gray-100 pl-6 border-dashed">
                 <div className="text-xs text-gray-500 mb-1">实付金额</div>
                 <div className="text-lg font-bold text-gray-900">¥{order.amount}</div>
                 <div className="text-[10px] text-gray-400">含运费 ¥0.00</div>
              </div>

              {/* Recipient Info */}
              <div className="w-48 flex flex-col justify-center border-l border-gray-100 pl-6 border-dashed">
                 <div className="flex items-center gap-1 text-xs font-medium text-gray-900 mb-1">
                    <User className="w-3 h-3 text-gray-400" />
                    {order.recipient.name}
                 </div>
                 <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <Phone className="w-3 h-3 text-gray-400" />
                    {order.recipient.phone}
                 </div>
                 <div className="flex items-start gap-1 text-[10px] text-gray-400 leading-tight">
                    <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{order.recipient.address}</span>
                 </div>
              </div>
              
              {/* Actions */}
              <div className="w-24 flex flex-col justify-center gap-2 border-l border-gray-100 pl-6">
                 <button className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded hover:bg-gray-50 text-xs font-medium text-gray-700 transition-colors">
                    详情
                 </button>
                 <button className="w-full px-3 py-1.5 bg-blue-50 border border-blue-100 rounded hover:bg-blue-100 text-xs font-medium text-blue-600 transition-colors">
                    发货
                 </button>
              </div>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="text-center py-12 text-gray-400">
             <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
             <p>暂无符合条件的订单</p>
          </div>
        )}
      </div>
    </div>
  );
}
