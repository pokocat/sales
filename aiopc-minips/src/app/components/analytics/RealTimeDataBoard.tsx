import React, { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  Eye,
  MousePointerClick,
  DollarSign,
  Package,
  Sparkles,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Circle
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// 实时数据生成器
const generateRealtimeData = () => {
  const now = new Date();
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000);
    data.push({
      time: time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      views: Math.floor(Math.random() * 50 + 150),
      orders: Math.floor(Math.random() * 10 + 15),
      sales: Math.floor(Math.random() * 5000 + 8000),
    });
  }
  return data;
};

// 地区分布数据
const regionData = [
  { name: '广东', value: 2856, color: '#8b5cf6' },
  { name: '浙江', value: 2145, color: '#3b82f6' },
  { name: '江苏', value: 1985, color: '#10b981' },
  { name: '上海', value: 1628, color: '#f59e0b' },
  { name: '北京', value: 1456, color: '#ef4444' },
  { name: '其他', value: 3420, color: '#6b7280' },
];

// 热销产品排行
const topProducts = [
  { id: 1, name: '高端蓝牙耳机Pro', sales: 856, growth: 45, image: '🎧', revenue: 128400 },
  { id: 2, name: '智能手环X5', sales: 742, growth: 38, image: '⌚', revenue: 96460 },
  { id: 3, name: '无线充电宝', sales: 689, growth: -12, image: '🔋', revenue: 75790 },
  { id: 4, name: 'Type-C数据线', sales: 612, growth: 22, image: '🔌', revenue: 30600 },
  { id: 5, name: '手机支架', sales: 534, growth: 15, image: '📱', revenue: 26700 },
];

// 实时活动流
const realtimeActivities = [
  { id: 1, type: 'order', user: '张**', product: '高端蓝牙耳机Pro', time: '刚刚', location: '广东深圳' },
  { id: 2, type: 'view', user: '李**', product: '智能手环X5', time: '1分钟前', location: '浙江杭州' },
  { id: 3, type: 'order', user: '王**', product: '无线充电宝', time: '2分钟前', location: '江苏南京' },
  { id: 4, type: 'cart', user: '赵**', product: 'Type-C数据线', time: '3分钟前', location: '上海' },
  { id: 5, type: 'order', user: '刘**', product: '手机支架', time: '4分钟前', location: '北京' },
];

export function RealTimeDataBoard() {
  const [realtimeData, setRealtimeData] = useState(generateRealtimeData());
  const [currentTime, setCurrentTime] = useState(new Date());

  // 模拟实时数据更新
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setRealtimeData((prev) => {
        const newData = [...prev.slice(1)];
        const lastPoint = prev[prev.length - 1];
        newData.push({
          time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
          views: Math.floor(Math.random() * 50 + 150),
          orders: Math.floor(Math.random() * 10 + 15),
          sales: Math.floor(Math.random() * 5000 + 8000),
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // 计算实时指标
  const latestData = realtimeData[realtimeData.length - 1];
  const previousData = realtimeData[realtimeData.length - 2];
  
  const viewsTrend = ((latestData.views - previousData.views) / previousData.views) * 100;
  const ordersTrend = ((latestData.orders - previousData.orders) / previousData.orders) * 100;
  const salesTrend = ((latestData.sales - previousData.sales) / previousData.sales) * 100;

  return (
    <div className="space-y-6">
      {/* 实时状态指示器 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-200">
            <Circle className="w-2 h-2 fill-green-500 text-green-500 animate-pulse" />
            <span className="text-sm text-green-700">实时监控中</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>最后更新: {currentTime.toLocaleTimeString('zh-CN')}</span>
          </div>
        </div>
        <Badge variant="outline" className="gap-2">
          <Activity className="w-4 h-4" />
          5秒自动刷新
        </Badge>
      </div>

      {/* 核心实时指标 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-2 text-purple-600 mb-3">
              <Eye className="w-5 h-5" />
              <span className="text-sm">实时浏览</span>
            </div>
            <div className="text-3xl mb-2">{latestData.views}</div>
            <div className="flex items-center gap-2">
              {viewsTrend >= 0 ? (
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+{viewsTrend.toFixed(1)}%</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-red-600 text-sm">
                  <ArrowDownRight className="w-4 h-4" />
                  <span>{viewsTrend.toFixed(1)}%</span>
                </div>
              )}
              <span className="text-sm text-gray-500">vs 上一分钟</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-2 text-blue-600 mb-3">
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm">实时订单</span>
            </div>
            <div className="text-3xl mb-2">{latestData.orders}</div>
            <div className="flex items-center gap-2">
              {ordersTrend >= 0 ? (
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+{ordersTrend.toFixed(1)}%</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-red-600 text-sm">
                  <ArrowDownRight className="w-4 h-4" />
                  <span>{ordersTrend.toFixed(1)}%</span>
                </div>
              )}
              <span className="text-sm text-gray-500">vs 上一分钟</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-2 text-green-600 mb-3">
              <DollarSign className="w-5 h-5" />
              <span className="text-sm">实时销售额</span>
            </div>
            <div className="text-3xl mb-2">¥{(latestData.sales / 1000).toFixed(1)}K</div>
            <div className="flex items-center gap-2">
              {salesTrend >= 0 ? (
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+{salesTrend.toFixed(1)}%</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-red-600 text-sm">
                  <ArrowDownRight className="w-4 h-4" />
                  <span>{salesTrend.toFixed(1)}%</span>
                </div>
              )}
              <span className="text-sm text-gray-500">vs 上一分钟</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-2 text-orange-600 mb-3">
              <Users className="w-5 h-5" />
              <span className="text-sm">在线用户</span>
            </div>
            <div className="text-3xl mb-2">1,284</div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-green-600 text-sm">
                <ArrowUpRight className="w-4 h-4" />
                <span>+18.5%</span>
              </div>
              <span className="text-sm text-gray-500">较昨日同期</span>
            </div>
          </div>
        </Card>
      </div>

      {/* 实时趋势图 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">实时流量趋势</h3>
            <p className="text-sm text-gray-500">最近30分钟浏览量变化</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={realtimeData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#8b5cf6"
                fillOpacity={1}
                fill="url(#colorViews)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">实时销售趋势</h3>
            <p className="text-sm text-gray-500">最近30分钟销售额变化</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={realtimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* 热销产品 & 地区分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 热销产品排行 */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">热销产品TOP 5</h3>
            <p className="text-sm text-gray-500">实时销量排行榜</p>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100">
                  <span className="text-2xl">{product.image}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="truncate">{product.name}</span>
                    {product.growth >= 0 ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +{product.growth}%
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-red-100 text-red-700">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        {product.growth}%
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>销量: {product.sales}</span>
                    <span>¥{product.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div
                  className={`text-2xl ${
                    index === 0
                      ? 'text-yellow-500'
                      : index === 1
                      ? 'text-gray-400'
                      : index === 2
                      ? 'text-orange-400'
                      : 'text-gray-300'
                  }`}
                >
                  #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 地区分布 */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">销售地区分布</h3>
            <p className="text-sm text-gray-500">各地区订单量统计</p>
          </div>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={250}>
              <PieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {regionData.map((region) => (
                <div key={region.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: region.color }}
                    />
                    <span className="text-sm">{region.name}</span>
                  </div>
                  <span className="text-sm">{region.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* 实时活动流 */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg mb-1">实时活动流</h3>
          <p className="text-sm text-gray-500">用户行为实时动态</p>
        </div>
        <div className="space-y-3">
          {realtimeActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-gradient-to-r from-gray-50 to-transparent border-l-4 border-purple-500"
            >
              <div
                className={`p-2 rounded-lg ${
                  activity.type === 'order'
                    ? 'bg-green-100 text-green-600'
                    : activity.type === 'cart'
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {activity.type === 'order' ? (
                  <ShoppingCart className="w-4 h-4" />
                ) : activity.type === 'cart' ? (
                  <MousePointerClick className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1">
                <div className="text-sm mb-1">
                  <span className="text-purple-600">{activity.user}</span>
                  {activity.type === 'order' && ' 购买了 '}
                  {activity.type === 'cart' && ' 加购了 '}
                  {activity.type === 'view' && ' 浏览了 '}
                  <span>{activity.product}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {activity.location}
                  </span>
                </div>
              </div>
              {activity.type === 'order' && (
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  已成交
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
