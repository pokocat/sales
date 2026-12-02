// 供应商数据看板 - 赛博朋克黄绿黑风格改造版
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Target,
  Award,
  Calendar,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Crown,
  Medal,
  Zap,
} from "lucide-react";
import { useSupplier } from "../../SupplierContext";
import { SupplierStatCard } from "../../components/SupplierStatCard";

// 热销商品
interface TopProduct {
  id: string;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  rank: number;
}

// 优秀渠道商
interface TopAgent {
  id: string;
  name: string;
  avatar: string;
  level: string;
  sales: number;
  orders: number;
  rank: number;
}

export function SupplierDataCenter() {
  const { dashboardData } = useSupplier();
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "week" | "month" | "year">("today");
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "agents" | "finance">("overview");

  // 时间周期配置
  const periods = [
    { id: "today", label: "今日", icon: "📅" },
    { id: "week", label: "本周", icon: "📊" },
    { id: "month", label: "本月", icon: "📈" },
    { id: "year", label: "本年", icon: "🎯" },
  ];

  // 热销商品TOP4
  const topProducts: TopProduct[] = [
    {
      id: "P001",
      name: "智能温控保温杯",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
      sales: 456,
      revenue: 90720,
      rank: 1,
    },
    {
      id: "P002",
      name: "无线蓝牙耳机",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      sales: 389,
      revenue: 77800,
      rank: 2,
    },
    {
      id: "P003",
      name: "有机花茶礼盒",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
      sales: 312,
      revenue: 49296,
      rank: 3,
    },
    {
      id: "P004",
      name: "便携蓝牙音箱",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
      sales: 267,
      revenue: 71556,
      rank: 4,
    },
  ];

  // 优秀渠道商TOP4
  const topAgents: TopAgent[] = [
    {
      id: "A001",
      name: "张小美",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      level: "G4-招商经理",
      sales: 128900,
      orders: 234,
      rank: 1,
    },
    {
      id: "A002",
      name: "李明",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      level: "G4-招商经理",
      sales: 98650,
      orders: 198,
      rank: 2,
    },
    {
      id: "A003",
      name: "王丽",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      level: "G5-招商专员",
      sales: 76340,
      orders: 156,
      rank: 3,
    },
    {
      id: "A004",
      name: "赵强",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      level: "G5-招商专员",
      sales: 62100,
      orders: 134,
      rank: 4,
    },
  ];

  // 获取排名徽章
  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return <Star className="w-5 h-5 text-gray-300" />;
    }
  };

  // 获取周期数据（根据selectedPeriod返回不同数据）
  const getPeriodData = () => {
    const dataMap = {
      today: {
        sales: dashboardData.todaySales,
        orders: dashboardData.todayOrders,
        profit: dashboardData.todayProfit,
      },
      week: {
        sales: dashboardData.monthSales * 0.25,
        orders: dashboardData.monthOrders * 0.25,
        profit: dashboardData.monthProfit * 0.25,
      },
      month: {
        sales: dashboardData.monthSales,
        orders: dashboardData.monthOrders,
        profit: dashboardData.monthProfit,
      },
      year: {
        sales: dashboardData.monthSales * 12,
        orders: dashboardData.monthOrders * 12,
        profit: dashboardData.monthProfit * 12,
      },
    };
    return dataMap[selectedPeriod];
  };

  const periodData = getPeriodData();

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
      {/* 时间周期选择 */}
      <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
        {periods.map((period) => (
          <button
            key={period.id}
            onClick={() => setSelectedPeriod(period.id as any)}
            className={`shrink-0 px-4 py-2 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap ${
              selectedPeriod === period.id
                ? "bg-black text-[#CCFF00] shadow-md"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {period.icon} {period.label}
          </button>
        ))}
      </div>

      {/* Tab切换 */}
      <div className="flex bg-white rounded-xl p-1 shadow-sm">
        {[
          { id: "overview", name: "总览" },
          { id: "products", name: "商品" },
          { id: "agents", name: "渠道商" },
          { id: "finance", name: "财务" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 rounded-lg text-[11px] font-black transition-all ${
              activeTab === tab.id
                ? "bg-black text-[#CCFF00] shadow-sm"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* 总览Tab */}
      {activeTab === "overview" && (
        <motion.div
          key="overview"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          {/* 核心指标 */}
          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">核心指标</h3>
            <div className="grid grid-cols-2 gap-2">
              <SupplierStatCard
                icon={DollarSign}
                iconColor="text-green-600"
                label="销售额"
                value={`¥${(periodData.sales / 1000).toFixed(1)}k`}
                trend="up"
                trendValue="18%"
              />
              <SupplierStatCard
                icon={ShoppingBag}
                iconColor="text-blue-600"
                label="订单数"
                value={periodData.orders}
                subValue="笔"
                trend="up"
                trendValue="12%"
              />
              <SupplierStatCard
                icon={TrendingUp}
                iconColor="text-purple-600"
                label="利润"
                value={`¥${(periodData.profit / 1000).toFixed(1)}k`}
                trend="up"
                trendValue="15%"
              />
              <SupplierStatCard
                icon={Target}
                iconColor="text-orange-600"
                label="转化率"
                value="23.5"
                subValue="%"
                trend="up"
                trendValue="3%"
              />
            </div>
          </div>

          {/* 本月业绩 */}
          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">本月业绩</h3>
            <div className="bg-gradient-to-br from-black/40 to-black/20 border border-[#CCFF00]/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[11px] font-bold text-[#CCFF00]">2026年5月</span>
                </div>
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[9px] text-[#CCFF00]/60 mb-1">销售额</p>
                  <p className="text-[16px] font-black text-[#CCFF00]">
                    ¥{(dashboardData.monthSales / 1000).toFixed(1)}k
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-[#CCFF00]/60 mb-1">订单量</p>
                  <p className="text-[16px] font-black text-[#CCFF00]">{dashboardData.monthOrders}</p>
                </div>
                <div>
                  <p className="text-[9px] text-[#CCFF00]/60 mb-1">利润</p>
                  <p className="text-[16px] font-black text-green-400">
                    ¥{(dashboardData.monthProfit / 1000).toFixed(1)}k
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 热销商品TOP4 */}
          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">热销商品 TOP4</h3>
            <div className="space-y-2">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3"
                >
                  {/* 排名 */}
                  <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                    {getRankBadge(product.rank)}
                  </div>

                  {/* 商品图片 */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />

                  {/* 商品信息 */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold text-black truncate">{product.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[9px] text-gray-500">
                        销量: <span className="font-bold text-black">{product.sales}</span>
                      </span>
                      <span className="text-[9px] text-gray-500">
                        营收: <span className="font-bold text-green-600">¥{(product.revenue / 1000).toFixed(1)}k</span>
                      </span>
                    </div>
                  </div>

                  {/* 增长 */}
                  <div className="flex items-center gap-0.5 text-green-600">
                    <ArrowUpRight className="w-3 h-3" />
                    <span className="text-[9px] font-bold">12%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 优秀渠道商TOP4 */}
          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">优秀渠道商 TOP4</h3>
            <div className="space-y-2">
              {topAgents.map((agent, index) => (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3"
                >
                  {/* 排名 */}
                  <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                    {getRankBadge(agent.rank)}
                  </div>

                  {/* 头像 */}
                  <img
                    src={agent.avatar}
                    alt={agent.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />

                  {/* 渠道商信息 */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold text-black">{agent.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-[8px] font-bold">
                        {agent.level}
                      </span>
                      <span className="text-[9px] text-gray-500">
                        {agent.orders}单
                      </span>
                    </div>
                  </div>

                  {/* 销售额 */}
                  <div className="text-right">
                    <p className="text-[9px] text-gray-500">销售额</p>
                    <p className="text-[13px] font-black text-green-600">
                      ¥{(agent.sales / 1000).toFixed(1)}k
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* 商品Tab */}
      {activeTab === "products" && (
        <motion.div
          key="products"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            <SupplierStatCard
              icon={Package}
              iconColor="text-blue-600"
              label="在售商品"
              value={dashboardData.onSaleProducts}
              subValue="个"
            />
            <SupplierStatCard
              icon={TrendingUp}
              iconColor="text-green-600"
              label="总销量"
              value="1.2k"
              trend="up"
              trendValue="23%"
            />
            <SupplierStatCard
              icon={Award}
              iconColor="text-purple-600"
              label="热销商品"
              value={topProducts.length}
              subValue="个"
            />
            <SupplierStatCard
              icon={Zap}
              iconColor="text-orange-600"
              label="爆款率"
              value="15.6"
              subValue="%"
            />
          </div>

          {/* 热销商品完整列表 */}
          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">热销商品榜单</h3>
            <div className="space-y-2">
              {topProducts.map((product, index) => (
                <div key={product.id} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                      {getRankBadge(product.rank)}
                    </div>
                    <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black truncate">{product.name}</h4>
                      <div className="grid grid-cols-2 gap-2 mt-1 text-[9px]">
                        <span className="text-gray-500">销量: <span className="font-bold text-black">{product.sales}</span></span>
                        <span className="text-gray-500">营收: <span className="font-bold text-green-600">¥{(product.revenue / 1000).toFixed(1)}k</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* 渠道商Tab */}
      {activeTab === "agents" && (
        <motion.div
          key="agents"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            <SupplierStatCard
              icon={Users}
              iconColor="text-blue-600"
              label="合作渠道商"
              value="156"
              trend="up"
              trendValue="8%"
            />
            <SupplierStatCard
              icon={Award}
              iconColor="text-purple-600"
              label="优秀渠道商"
              value={topAgents.length}
              subValue="位"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-[13px] font-black text-black">优秀渠道商榜单</h3>
            <div className="space-y-2">
              {topAgents.map((agent) => (
                <div key={agent.id} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                      {getRankBadge(agent.rank)}
                    </div>
                    <img src={agent.avatar} alt={agent.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black">{agent.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-[8px] font-bold">{agent.level}</span>
                        <span className="text-[9px] text-gray-500">{agent.orders}单</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-gray-500">销售额</p>
                      <p className="text-[13px] font-black text-green-600">¥{(agent.sales / 1000).toFixed(1)}k</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* 财务Tab */}
      {activeTab === "finance" && (
        <motion.div
          key="finance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            <SupplierStatCard
              icon={DollarSign}
              iconColor="text-green-600"
              label="总营收"
              value={`¥${(dashboardData.totalRevenue / 1000).toFixed(1)}k`}
              trend="up"
              trendValue="28%"
            />
            <SupplierStatCard
              icon={TrendingUp}
              iconColor="text-blue-600"
              label="待结算"
              value={`¥${(dashboardData.pendingSettlement / 1000).toFixed(1)}k`}
            />
            <SupplierStatCard
              icon={Package}
              iconColor="text-purple-600"
              label="已结算"
              value={`¥${(dashboardData.settledAmount / 1000).toFixed(1)}k`}
            />
            <SupplierStatCard
              icon={Zap}
              iconColor="text-orange-600"
              label="可提现"
              value={`¥${(dashboardData.availableBalance / 1000).toFixed(1)}k`}
            />
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-4">
            <h3 className="text-[12px] font-black text-green-900 mb-3">财务概览</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-green-700">总营收</span>
                <span className="font-bold text-green-900">¥{dashboardData.totalRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-green-700">待结算</span>
                <span className="font-bold text-amber-700">¥{dashboardData.pendingSettlement.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-green-700">已结算</span>
                <span className="font-bold text-green-900">¥{dashboardData.settledAmount.toLocaleString()}</span>
              </div>
              <div className="w-full h-px bg-green-400/30 my-2"></div>
              <div className="flex justify-between text-[11px]">
                <span className="font-bold text-green-900">可提现金额</span>
                <span className="font-black text-green-600 text-[14px]">¥{dashboardData.availableBalance.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 底部占位 */}
      <div className="h-4"></div>
    </div>
  );
}
