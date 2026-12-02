import { ChevronLeft, Crown, CheckCircle, Zap, Shield, Clock, TrendingUp, Target, Sparkles, Play, Pause, AlertCircle, Loader2, Radar, Package, BarChart3, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MiniManagedSelectionProps {
  onBack: () => void;
}

export function MiniManagedSelection({ onBack }: MiniManagedSelectionProps) {
  const [activePlan, setActivePlan] = useState<string>('pro');
  const [loading, setLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  // Mock logs for the dashboard
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (isSubscribed) {
        const interval = setInterval(() => {
            const actions = [
                '正在扫描 3C 数码类目...',
                '发现高潜爆品：透明蓝牙音箱',
                '比价完成，利润空间 45%',
                '自动同步库存状态...',
                '分析竞品销量趋势...',
                '更新今日推荐列表...'
            ];
            const randomAction = actions[Math.floor(Math.random() * actions.length)];
            const time = new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setLogs(prev => [ `[${time}] ${randomAction}`, ...prev ].slice(0, 5));
        }, 2000);
        return () => clearInterval(interval);
    }
  }, [isSubscribed]);

  const plans = [
    {
      id: 'basic',
      name: '基础托管',
      price: '¥299',
      period: '/月',
      features: ['每日AI推品 5款', '基础数据分析', '周度选品报告'],
      color: 'blue'
    },
    {
      id: 'pro',
      name: '高级操盘',
      price: '¥999',
      period: '/月',
      features: ['每日AI推品 20款', '真人操盘手复核', '全网比价监控', '自动上下架同步'],
      recommend: true,
      color: 'purple'
    },
    {
      id: 'eco',
      name: '生态合伙',
      price: '¥2999',
      period: '/月',
      features: ['定制化选品策略', '1对1 选品专家', '独家供应链对接', '全平台流量扶持'],
      color: 'yellow'
    }
  ];

  const handleSubscribe = () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
          setLoading(false);
          setIsSubscribed(true);
      }, 1500);
  };

  // ------------------------------------------------------------------
  // DASHBOARD VIEW (AFTER SUBSCRIPTION)
  // ------------------------------------------------------------------
  if (isSubscribed) {
      return (
        <div className="h-full bg-black text-white flex flex-col overflow-hidden">
            {/* Dashboard Header */}
            <div className="pt-4 pb-4 px-4 border-b border-gray-800 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={onBack}
                        className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-bold text-lg flex items-center gap-2">
                        <Zap className="w-5 h-5 text-[#CCFF00] fill-current" />
                        托管控制台
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#CCFF00]"></span>
                    </span>
                    <span className="text-[10px] text-[#CCFF00] font-mono uppercase">Live</span>
                </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                
                {/* 6-Dimension Data Analysis Engine */}
                <div className="bg-gray-900 rounded-2xl p-5 relative overflow-hidden flex flex-col min-h-[290px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#CCFF00]/10 via-transparent to-transparent opacity-50"></div>
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <div className="flex items-center gap-2">
                            <Radar className="w-5 h-5 text-[#CCFF00] animate-spin-slow" />
                            <span className="font-bold text-white text-sm">多维数据智能选品引擎</span>
                        </div>
                        <span className="text-[10px] bg-[#CCFF00] text-black px-2 py-0.5 rounded font-bold">SMART ENGINE</span>
                    </div>

                    {/* Hexagon/Grid Layout for Data Sources */}
                    <div className="grid grid-cols-2 gap-3 relative z-10 mb-4">
                        {/* Source 1: Assets & Content */}
                        <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                                <Target className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] text-gray-400 truncate">素材反馈 & 社群热点</div>
                                <div className="text-xs font-bold text-white truncate">素材点击High / 关键词:防晒</div>
                            </div>
                        </div>

                        {/* Source 2: Deployment & Links */}
                        <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                                <BarChart3 className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] text-gray-400 truncate">投放数据 & 链接追踪</div>
                                <div className="text-xs font-bold text-white truncate">转化率12% / 回访+85</div>
                            </div>
                        </div>

                        {/* Source 3: Chat Replies */}
                        <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] text-gray-400 truncate">群发 & 私聊回复</div>
                                <div className="text-xs font-bold text-white truncate">回复: "怎么买" / 意向:高</div>
                            </div>
                        </div>

                        {/* Source 4: System Data */}
                        <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                                <Zap className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] text-gray-400 truncate">往期部署趋势</div>
                                <div className="text-xs font-bold text-white truncate">趋势: 夏季户外飙升</div>
                            </div>
                        </div>
                    </div>

                    {/* Synthesis Line */}
                    <div className="relative z-10 bg-[#CCFF00]/10 rounded-xl p-3 border border-[#CCFF00]/20 mt-auto">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CCFF00] text-black text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            下期策略生成
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] text-[#CCFF00]/80 mb-1">
                                综合素材反馈+回复语义+投放数据
                            </div>
                            <div className="text-sm font-black text-white">
                                锁定主题: 夏日硬核防晒大作战
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Stats Row */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                        <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
                            <Package className="w-3 h-3" /> 精准推品
                        </div>
                        <div className="text-2xl font-mono font-bold text-white">5 <span className="text-sm text-gray-500">款</span></div>
                        <div className="text-[10px] text-gray-500 mt-1">匹配度 &gt; 98.5%</div>
                    </div>
                    <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                        <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
                            <BarChart3 className="w-3 h-3" /> 购买意向
                        </div>
                        <div className="text-2xl font-mono font-bold text-[#CCFF00]">S+</div>
                        <div className="text-[10px] text-gray-500 mt-1">超越 92% 用户</div>
                    </div>
                </div>

                {/* Analysis Log (Simulated) */}
                <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-sm text-gray-300 flex items-center gap-2">
                            <Settings className="w-3.5 h-3.5" />
                            数据回传与分析
                        </h3>
                    </div>
                    <div className="space-y-2 font-mono text-[10px]">
                        <div className="flex gap-2 text-gray-400 border-l-2 border-gray-700 pl-2">
                            <span className="text-gray-500">10:42:01</span>
                            <span>统计本期官方素材点击率... [High]</span>
                        </div>
                        <div className="flex gap-2 text-gray-400 border-l-2 border-gray-700 pl-2">
                            <span className="text-gray-500">10:42:05</span>
                            <span>分析群发回复语义: "防晒", "面料"...</span>
                        </div>
                        <div className="flex gap-2 text-white border-l-2 border-[#CCFF00] pl-2 bg-[#CCFF00]/5 py-1">
                            <span className="text-[#CCFF00]">10:42:08</span>
                            <span><span className="text-[#CCFF00]">Decision:</span> 确认下期主题为[防晒系列]</span>
                        </div>
                         {/* We can still show real logs if they exist, or just use this visual simulation */}
                         {logs.slice(0, 2).map((log, i) => (
                            <div key={i} className="flex gap-2 text-gray-500 border-l-2 border-gray-800 pl-2">
                                <span className="opacity-50">sys:</span>
                                <span>{log}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Selected Products Preview */}
                <div className="bg-[#CCFF00] rounded-xl p-4 text-black shadow-[0_0_20px_rgba(204,255,0,0.15)]">
                     <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold flex items-center gap-2">
                            <Crown className="w-4 h-4 fill-black" /> 
                            下期主推·智能生成
                        </h3>
                        <span className="text-[10px] bg-black text-[#CCFF00] px-2 py-0.5 rounded-full font-bold animate-pulse">
                            New
                        </span>
                     </div>
                     
                     <div className="flex items-center gap-3 bg-white/50 rounded-lg p-2 mb-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-md overflow-hidden shrink-0">
                            <ImageWithFallback src="https://images.unsplash.com/photo-1719087392185-52f83ababd4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zY3JlZW4lMjBvdXRkb29yJTIwamFja2V0JTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY3OTEwMzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Sunscreen Shirt" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold truncate">UPF50+ 冰感防晒衣</div>
                            <div className="text-[10px] text-gray-600">标签: 素材高点击 / 社群热议款</div>
                        </div>
                        <div className="text-xs font-bold">¥129</div>
                     </div>

                     <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-sm active:scale-95 transition-transform flex items-center justify-center gap-2">
                        点击查看页面
                        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
                     </button>
                </div>
            </div>
        </div>
      );
  }

  // ------------------------------------------------------------------
  // SALES VIEW (BEFORE SUBSCRIPTION)
  // ------------------------------------------------------------------
  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-black pt-4 pb-8 px-4 relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          
          <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                  <button 
                    onClick={onBack}
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md hover:bg-white/20 transition-colors"
                  >
                      <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="text-white text-lg font-bold flex items-center gap-2">
                      <Crown className="w-5 h-5 text-[#CCFF00] fill-current" />
                      AI全托选品
                  </div>
              </div>

              <div className="text-white space-y-2">
                  <div className="text-3xl font-black italic tracking-tighter">
                      托管选品 <span className="text-[#CCFF00]">3.0</span>
                  </div>
                  <p className="text-gray-400 text-xs max-w-[80%]">
                      基于全网大数据的智能选品托管服务，让AI为你24小时不间断选品。
                  </p>
              </div>
          </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto -mt-4 bg-gray-50 rounded-t-3xl relative z-10 px-4 py-6 space-y-6 pb-24 no-scrollbar">
          
          {/* Daily Push */}
          <div>
              <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#CCFF00] fill-black" />
                      今日托管推品
                  </h3>
                  <span className="text-[10px] bg-black text-[#CCFF00] px-2 py-0.5 rounded-full font-bold shadow-sm flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5" />
                    已优选 3 款
                  </span>
              </div>
              
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
                  {[
                    { name: '智能降噪耳机 Pro', price: 299, profit: 89, score: 98, img: 'https://images.unsplash.com/photo-1738920424218-3d28b951740a?w=400' },
                    { name: '深海鱼油软胶囊', price: 159, profit: 65, score: 96, img: 'https://images.unsplash.com/photo-1729708273852-b63222c8b35d?w=400' },
                    { name: '家用智能瑜伽垫', price: 129, profit: 45, score: 94, img: 'https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=400' },
                  ].map((p, i) => (
                      <div key={i} className="min-w-[160px] w-[160px] bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm flex-shrink-0 relative group hover:border-[#CCFF00] transition-colors cursor-pointer">
                          {/* Image */}
                          <div className="aspect-square rounded-lg bg-gray-50 mb-2 overflow-hidden relative border border-gray-50">
                              <div className="absolute top-1.5 right-1.5 z-10 bg-black/90 backdrop-blur text-[#CCFF00] text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5 shadow-sm">
                                <Crown className="w-2.5 h-2.5 fill-[#CCFF00]" /> {p.score}
                              </div>
                              <ImageWithFallback src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="text-xs font-bold text-gray-900 truncate mb-1.5">{p.name}</div>
                          <div className="flex items-center justify-between">
                              <div className="flex flex-col">
                                  <span className="text-[9px] text-gray-400">预估利润</span>
                                  <span className="text-red-500 font-black text-sm">¥{p.profit}</span>
                              </div>
                              <button className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-[#CCFF00] group-hover:scale-110 active:scale-90 transition-all shadow-md">
                                  <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
                              </button>
                          </div>
                      </div>
                  ))}
                  <div className="min-w-[40px] flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300">
                            <ChevronLeft className="w-4 h-4 rotate-180" />
                        </div>
                  </div>
              </div>
          </div>

          {/* AI Forecast Card */}
          <div className="bg-black text-white rounded-2xl p-5 relative overflow-hidden shadow-xl shadow-black/5">
             <div className="absolute top-0 right-0 w-40 h-40 bg-[#CCFF00]/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#CCFF00]/5 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none"></div>
             
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4 text-[#CCFF00]">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#CCFF00]/20 px-2 py-0.5 rounded text-[#CCFF00]">AI 收益预测</span>
                </div>
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <div className="text-3xl font-black font-mono tracking-tight text-white">
                            <span className="text-lg align-top mr-1 text-gray-400 font-sans font-bold">¥</span>
                            {activePlan === 'basic' ? '3,580' : activePlan === 'pro' ? '12,580' : '45,000'}
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1 font-medium">预计月净利润 ({plans.find(p => p.id === activePlan)?.name})</div>
                    </div>
                    <div className="text-right">
                        <div className="text-xl font-bold font-mono text-[#CCFF00] flex items-center justify-end gap-1">
                            <TrendingUp className="w-3.5 h-3.5" />
                            +{activePlan === 'basic' ? '12' : activePlan === 'pro' ? '24' : '48'}%
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1">环比增长</div>
                    </div>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase">
                        <span>当前效率</span>
                        <span>目标效率</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-[#CCFF00] rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: activePlan === 'basic' ? '35%' : activePlan === 'pro' ? '75%' : '92%' }}
                        ></div>
                    </div>
                </div>
             </div>
          </div>

          {/* Plans */}
          <div>
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-black" />
                  选择托管方案
              </h3>
              <div className="space-y-3">
                  {plans.map(plan => (
                      <div 
                        key={plan.id}
                        onClick={() => setActivePlan(plan.id)}
                        className={`rounded-2xl p-4 border-2 transition-all cursor-pointer relative overflow-hidden group ${
                            activePlan === plan.id 
                            ? 'border-black bg-black text-white shadow-xl shadow-black/10 scale-[1.02]' 
                            : 'border-gray-100 bg-white text-gray-900 hover:border-gray-200 hover:shadow-md'
                        }`}
                      >
                          {plan.recommend && activePlan !== plan.id && (
                              <div className="absolute top-0 right-0 bg-[#CCFF00] text-black text-[9px] font-bold px-2 py-1 rounded-bl-xl shadow-sm z-10">
                                  RECOMMEND
                              </div>
                          )}
                          
                          {/* Active Background Glow */}
                          {activePlan === plan.id && (
                              <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                          )}
                          
                          <div className="flex justify-between items-start mb-4 relative z-10">
                              <div>
                                  <div className="font-black text-lg tracking-tight">{plan.name}</div>
                                  <div className="flex items-baseline gap-1 mt-1">
                                      <span className={`text-xl font-bold font-mono ${activePlan === plan.id ? 'text-[#CCFF00]' : 'text-black'}`}>
                                          {plan.price}
                                      </span>
                                      <span className="text-xs opacity-60 font-medium">{plan.period}</span>
                                  </div>
                              </div>
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                  activePlan === plan.id 
                                  ? 'border-[#CCFF00] bg-[#CCFF00] text-black scale-110' 
                                  : 'border-gray-200 text-transparent group-hover:border-gray-300'
                              }`}>
                                  <CheckCircle className="w-4 h-4 fill-current" />
                              </div>
                          </div>
                          
                          <div className="space-y-2 relative z-10">
                              {plan.features.map((feature, i) => (
                                  <div key={i} className="flex items-center gap-2.5 text-xs opacity-80 font-medium">
                                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${activePlan === plan.id ? 'bg-[#CCFF00]' : 'bg-black/80'}`}></div>
                                      {feature}
                                  </div>
                              ))}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
      
      {/* Footer Action */}
      <div className="p-4 bg-white border-t border-gray-100 shrink-0 safe-area-bottom">
          <button 
            onClick={handleSubscribe}
            disabled={loading}
            className="w-full bg-[#CCFF00] text-black font-black py-3 rounded-xl shadow-lg shadow-[#CCFF00]/20 flex items-center justify-center gap-2 text-sm active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
              {loading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    正在开通托管服务...
                </>
              ) : (
                <>
                    <Zap className="w-4 h-4 fill-current" />
                    立即开启托管 · {plans.find(p => p.id === activePlan)?.price}
                </>
              )}
          </button>
      </div>
    </div>
  );
}