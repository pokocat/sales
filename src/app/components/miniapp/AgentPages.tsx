import React from 'react';
import { 
  ArrowLeft, Store, Package, TrendingUp, Sparkles, ShoppingCart, 
  Wallet, Calendar, Users, Award, CheckCircle, Target, FileText,
  BarChart3, ChevronRight, Phone, MessageSquare, Gift, Video,
  ImageIcon, Play, Crown, Truck, Settings, Building
} from 'lucide-react';
import { MiniAIMarketing } from './MiniAIMarketing';

interface AgentPageProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const AgentPages: React.FC<AgentPageProps> = ({ activePage, setActivePage }) => {
  // STEP 1: 商品货源相关
  if (activePage === "product_selection") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">平台商城</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-900">选品中心</h2>
                <p className="text-xs text-gray-500">从平台商城挑选爆款商品</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: "全部商品", count: "2,845", icon: Package },
                { name: "爆款推荐", count: "128", icon: TrendingUp },
                { name: "新品上架", count: "45", icon: Sparkles }
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                  <item.icon className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-bold text-gray-900">{item.count}</div>
                  <div className="text-[10px] text-gray-500">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 商品列表示例 */}
          <div className="space-y-3">
            {[
              { name: "爆款T恤", price: "¥199", sales: "月销2,845件", img: "👕" },
              { name: "智能手表", price: "¥599", sales: "月销1,234件", img: "⌚" },
              { name: "蓝牙耳机", price: "¥299", sales: "月销3,567件", img: "🎧" }
            ].map((product, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl">
                  {product.img}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.sales}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-black text-red-600">{product.price}</span>
                    <span className="text-xs text-gray-400 line-through">¥{parseInt(product.price.slice(1)) * 1.5}</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 active:scale-95 transition-all">
                  选品
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "smart_selection") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <h1 className="text-lg font-black text-white">AI智能选品</h1>
              <span className="px-2 py-0.5 bg-yellow-400 text-black text-[10px] font-black rounded-full">AI</span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-4 border-2 border-purple-200 mb-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-sm font-bold text-gray-900 mb-1">AI推荐引擎</h2>
                <p className="text-xs text-gray-600 leading-relaxed">基于您的客群画像和历史销售数据，为您智能匹配最合适的商品</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "推荐商品", value: "156款", color: "purple" },
                { label: "预计利润", value: "¥12.8w", color: "blue" },
                { label: "转化率", value: "23.5%", color: "green" },
                { label: "库存周转", value: "15天", color: "orange" }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 mb-1">{item.label}</div>
                  <div className={`text-sm font-black text-${item.color}-600`}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* AI推荐商品 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              为您推荐
            </h3>
            <div className="space-y-3">
              {[
                { name: "爆款连衣裙", score: 98, reason: "高转化率", img: "👗" },
                { name: "运动鞋", score: 95, reason: "大量库存", img: "👟" }
              ].map((product, i) => (
                <div key={i} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-3 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl">
                      {product.img}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-gray-900">{product.name}</h4>
                      <span className="text-[10px] text-purple-600 font-bold">匹配度: {product.score}%</span>
                    </div>
                    <button className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold rounded-full">
                      查看
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full font-bold">{product.reason}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "purchase_order") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">采购下单</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <div>
                <h2 className="text-sm font-bold">购物车</h2>
                <p className="text-xs text-gray-500">0件商品</p>
              </div>
            </div>
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-300 mb-3" />
              <p className="text-sm text-gray-400 mb-1">购物车是空的</p>
              <p className="text-xs text-gray-400 mb-4">快去选择心仪的商品吧</p>
              <button 
                onClick={() => setActivePage("product_selection")}
                className="px-6 py-2.5 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 active:scale-95 transition-all"
              >
                去选品
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "financial_details") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-black px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <h1 className="text-lg font-black text-white">财务明细</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 text-white mb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">当前余额</div>
                <div className="text-3xl font-black">¥12,845.00</div>
              </div>
              <Wallet className="w-10 h-10 text-[#CCFF00]" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div>
                <div className="text-[10px] text-gray-400 mb-1">本月收入</div>
                <div className="text-sm font-bold text-green-400">+¥8,520</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-400 mb-1">本月支出</div>
                <div className="text-sm font-bold text-red-400">-¥3,240</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-400 mb-1">待结算</div>
                <div className="text-sm font-bold text-yellow-400">¥1,580</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">近期流水</h3>
            <div className="space-y-3">
              {[
                { type: "收入", amount: "+¥245.00", desc: "商品销售分润", time: "今天 14:32", icon: "💰" },
                { type: "支出", amount: "-¥180.00", desc: "采购商品支付", time: "今天 10:15", icon: "💸" },
                { type: "收入", amount: "+¥520.00", desc: "团队佣金收益", time: "昨天 18:20", icon: "🎁" },
                { type: "收入", amount: "+¥380.00", desc: "订单完成分润", time: "昨天 15:45", icon: "✅" },
                { type: "支出", amount: "-¥280.00", desc: "进货采购", time: "前天 09:30", icon: "📦" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{item.desc}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{item.time}</div>
                    </div>
                  </div>
                  <div className={`text-sm font-black ${item.type === "收入" ? "text-green-600" : "text-gray-900"}`}>
                    {item.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STEP 2: 内容营销相关
  if (activePage === "ai_marketing_materials") {
    return <MiniAIMarketing onBack={() => setActivePage("workspace")} />;
  }

  if (activePage === "daily_checkin") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">每日打卡</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center mb-4">
            <Calendar className="w-16 h-16 mx-auto text-blue-500 mb-3" />
            <h2 className="text-lg font-black mb-2">连续打卡 7 天 🔥</h2>
            <p className="text-xs text-gray-500 mb-4">再坚持3天可获得勋章奖励</p>
            <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-bold rounded-xl active:scale-95 transition-all mb-3">
              立即打卡 +10积分
            </button>
            <div className="grid grid-cols-7 gap-2 mt-4">
              {[true, true, true, true, true, true, true].map((checked, i) => (
                <div key={i} className={`aspect-square rounded-lg ${checked ? "bg-blue-500" : "bg-gray-100"} flex items-center justify-center`}>
                  {checked && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
              ))}
            </div>
          </div>
          
          {/* 打卡奖励 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">打卡奖励</h3>
            <div className="space-y-2">
              {[
                { days: "连续3天", reward: "积分+30", status: "已领取" },
                { days: "连续7天", reward: "积分+100", status: "已领取" },
                { days: "连续10天", reward: "勋章+积分200", status: "2天后解锁" },
                { days: "连续30天", reward: "专属称号", status: "22天后解锁" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <div className="text-xs font-bold text-gray-900">{item.days}</div>
                    <div className="text-[10px] text-gray-500">{item.reward}</div>
                  </div>
                  <span className={`text-xs font-bold ${item.status.includes("已") ? "text-green-600" : "text-gray-400"}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Return null if no matching page
  return null;
};