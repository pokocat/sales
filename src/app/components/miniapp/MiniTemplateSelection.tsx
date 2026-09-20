import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Layers, 
  ArrowRight, 
  Users, 
  ShoppingBag,
  Check,
  Radar, 
  Target, 
  BarChart3, 
  Sparkles, 
  Zap, 
  TrendingUp, 
  Crown, 
  Package, 
  Settings, 
  Shield,
  Coins,
  Clock,
  Rocket,
  PlayCircle,
  FileText,
  Download,
  Share2
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MiniTemplateSelectionProps {
  onBack: () => void;
}

export function MiniTemplateSelection({ onBack }: MiniTemplateSelectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTemplate, setActiveTemplate] = useState<any>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'deploying' | 'success'>('idle');
  const [showManifest, setShowManifest] = useState(false);

  const handleDeploy = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDeployStatus('deploying');
    
    // Simulate deployment process
    setTimeout(() => {
        setDeployStatus('success');
    }, 2500);
  };

  const toggleSelection = (id: number, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      setSelectedIds(prev => 
          prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      );
  };

  // Simulation of real-time data analysis
  useEffect(() => {
    const logMessages = [
      '正在分析朋友圈互动数据...',
      '检测到高频关键词: "开学", "宿舍"',
      '追踪小程序分享链接回流: +1200uv',
      '对比往期校园渠道商投放转化率...',
      '匹配成功: 锁定[高校宿舍]场景',
      '生成推荐方案: 大学生零食铺'
    ];
    let i = 0;
    const interval = setInterval(() => {
        setLogs(prev => [logMessages[i % logMessages.length], ...prev].slice(0, 3));
        i++;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'all', name: '全部方案' },
    { id: 'cross-border', name: '跨境出海' },
    { id: 'campus', name: '校园创业' },
    { id: 'community', name: '社区团购' },
  ];

  const templates = [
    {
      id: 1,
      title: '大学生零食铺创业包',
      subtitle: '低成本·高复购·宿舍场景',
      tags: ['零食', '日用', '文具'],
      count: 128,
      users: 2350,
      image: 'https://images.unsplash.com/photo-1621939514649-28b12e81658e?w=400',
      category: 'campus',
      color: 'blue',
      recommended: true,
      profit: '35%~45%',
      deployTime: '24h',
      roi: '1:3.5',
      products: [
          { name: '网红辣条大礼包', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=200', price: '¥19.9', profit: '45%' },
          { name: '宿舍迷你小风扇', img: 'https://images.unsplash.com/photo-1618941716939-553df0c69028?w=200', price: '¥29.9', profit: '50%' },
          { name: 'INS风手账本', img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=200', price: '¥15.9', profit: '60%' },
      ]
    },
    {
      id: 2,
      title: '宝妈社区团购方案',
      subtitle: '生鲜水果·家居好物·亲子',
      tags: ['生鲜', '家居', '母婴'],
      count: 256,
      users: 5680,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
      category: 'community',
      color: 'green',
      profit: '25%~30%',
      deployTime: '48h',
      roi: '1:2.8',
      products: [
        { name: '进口车厘子', img: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=200', price: '¥99', profit: '25%' },
        { name: '宝宝棉柔巾', img: 'https://images.unsplash.com/photo-1517136339165-1e276921334b?w=200', price: '¥39', profit: '30%' },
    ]
    },
    {
      id: 3,
      title: 'TikTok美妆出海包',
      subtitle: '国货之光·高利润·轻小件',
      tags: ['美妆', '工具', '饰品'],
      count: 88,
      users: 1200,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=400',
      category: 'cross-border',
      color: 'pink',
      profit: '100%+',
      deployTime: '3-5天',
      roi: '1:5.0',
      products: [
        { name: '国风眼影盘', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200', price: '$29', profit: '120%' },
        { name: '美妆蛋套装', img: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=200', price: '$9.9', profit: '300%' },
    ]
    },
    {
      id: 4,
      title: '办公白领下午茶',
      subtitle: '咖啡·养生茶·解压零食',
      tags: ['食品', '冲饮'],
      count: 64,
      users: 890,
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
      category: 'community',
      color: 'orange',
      profit: '40%',
      deployTime: '24h',
      roi: '1:3.0',
      products: [
        { name: '挂耳咖啡', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=200', price: '¥39', profit: '40%' },
    ]
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  const handleBack = () => {
      if (activeTemplate) {
          setActiveTemplate(null);
      } else {
          onBack();
      }
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-2 shrink-0 shadow-sm z-20">
         <div className="flex items-center gap-2 mb-4">
             <button onClick={handleBack} className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-black hover:bg-gray-200 transition-colors">
                 <ChevronLeft className="w-5 h-5" />
             </button>
             <span className="text-black font-bold text-lg">
                 {activeTemplate ? '方案详情' : '智能方案推荐'}
             </span>
         </div>
         
         {!activeTemplate && (
             <div className="flex items-center justify-between mb-2">
                <h1 className="text-xl font-black text-gray-900 leading-tight">
                    AI 深度定制<br />
                    <span className="text-gray-400 font-medium text-sm">基于全域数据的方案匹配</span>
                </h1>
                <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center animate-pulse">
                    <Sparkles className="w-5 h-5" />
                </div>
             </div>
         )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative">
          
          {/* List View */}
          {!activeTemplate && (
            <div className="p-4 space-y-5">
                {/* AI Analysis Engine Section */}
                <div className="bg-gray-900 rounded-2xl p-5 relative overflow-hidden flex flex-col shadow-xl">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#CCFF00]/10 via-transparent to-transparent opacity-50"></div>
                        
                        <div className="flex items-center justify-between mb-5 relative z-10">
                            <div className="flex items-center gap-2">
                                <Radar className="w-5 h-5 text-[#CCFF00] animate-spin-slow" />
                                <span className="font-bold text-white text-sm">全域数据·方案匹配引擎</span>
                            </div>
                            <span className="text-[10px] bg-[#CCFF00] text-black px-2 py-0.5 rounded font-bold">MATCHING</span>
                        </div>

                        {/* 4-Grid Data Inputs */}
                        <div className="grid grid-cols-2 gap-3 relative z-10 mb-4">
                            {/* Source 1 */}
                            <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                                    <Target className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] text-gray-400 truncate">系统素材反馈</div>
                                    <div className="text-xs font-bold text-white truncate">点击Top3: 零食/文具</div>
                                </div>
                            </div>
                            {/* Source 2 */}
                            <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                                    <BarChart3 className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] text-gray-400 truncate">链接分享追踪</div>
                                    <div className="text-xs font-bold text-white truncate">分享回流: +1200uv</div>
                                </div>
                            </div>
                            {/* Source 3 */}
                            <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] text-gray-400 truncate">私聊 & 群回复</div>
                                    <div className="text-xs font-bold text-white truncate">高频词: "宿舍", "开学"</div>
                                </div>
                            </div>
                            {/* Source 4 */}
                            <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                                    <Shield className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] text-gray-400 truncate">往期部署数据</div>
                                    <div className="text-xs font-bold text-white truncate">校园渠道商点活跃95%</div>
                                </div>
                            </div>
                        </div>

                        {/* Synthesis */}
                        <div className="relative z-10 bg-[#CCFF00]/10 rounded-xl p-3 border border-[#CCFF00]/20 mt-auto mb-4">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CCFF00] text-black text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                AI 智能研判
                            </div>
                            <div className="text-center">
                                <div className="text-[10px] text-[#CCFF00]/80 mb-1">
                                    综合社群语义 + 链接回流 + 往期数据
                                </div>
                                <div className="text-sm font-black text-white">
                                    锁定核心场景: 秋季开学·高校宿舍经济
                                </div>
                            </div>
                        </div>

                        {/* Logs */}
                        <div className="space-y-1.5 font-mono text-[9px] relative z-10 border-t border-white/5 pt-3">
                            {logs.map((log, i) => (
                                <div key={i} className="flex gap-2 text-gray-400 animate-in fade-in slide-in-from-left-2 duration-300">
                                    <span className="text-[#CCFF00] opacity-70">&gt;</span>
                                    <span>{log}</span>
                                </div>
                            ))}
                        </div>
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
                                selectedCategory === cat.id 
                                ? 'bg-black text-white scale-105' 
                                : 'bg-white text-gray-500 hover:bg-gray-50'
                            }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Template List */}
                <div className="space-y-4 pb-8">
                    {filteredTemplates.map(template => (
                        <div 
                            key={template.id} 
                            onClick={() => setActiveTemplate(template)}
                            className={`bg-white rounded-2xl p-3 shadow-sm active:scale-98 transition-all cursor-pointer group relative overflow-hidden ${template.recommended ? 'ring-2 ring-[#CCFF00] ring-offset-2' : ''}`}
                        >
                            {template.recommended && (
                                <div className="absolute top-0 right-0 bg-[#CCFF00] text-black text-[9px] font-bold px-2 py-1 rounded-bl-lg z-10 flex items-center gap-1 shadow-sm">
                                    <Crown className="w-3 h-3" /> AI 推荐
                                </div>
                            )}
                            
                            <div className="flex gap-3">
                                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0 relative">
                                    <ImageWithFallback src={template.image} alt={template.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    {template.recommended && (
                                        <div className="absolute inset-0 bg-[#CCFF00]/10 mix-blend-overlay"></div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                                                template.category === 'campus' ? 'bg-blue-100 text-blue-600' :
                                                template.category === 'community' ? 'bg-green-100 text-green-600' :
                                                'bg-pink-100 text-pink-600'
                                            }`}>
                                                {categories.find(c => c.id === template.category)?.name}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-gray-900 leading-tight mb-1">{template.title}</h3>
                                        <p className="text-xs text-gray-400 truncate">{template.subtitle}</p>
                                    </div>
                                    
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-3 text-[10px] text-gray-500 font-medium">
                                            <span className="flex items-center gap-1"><ShoppingBag className="w-3 h-3" /> {template.count}款</span>
                                            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {template.users}人</span>
                                        </div>
                                        <button 
                                            onClick={(e) => toggleSelection(template.id, e)}
                                            className={`h-7 px-3 rounded-full flex items-center gap-1.5 transition-all shadow-sm active:scale-95 border ${
                                            selectedIds.includes(template.id)
                                                ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.4)]'
                                                : template.recommended 
                                                    ? 'bg-black text-[#CCFF00] border-[#CCFF00]/30 hover:bg-gray-900' 
                                                    : 'bg-black text-white border-transparent hover:bg-gray-800'
                                        }`}>
                                            {selectedIds.includes(template.id) ? (
                                                <Check className="w-3 h-3" />
                                            ) : (
                                                <ShoppingBag className="w-3 h-3" />
                                            )}
                                            <span className="text-[10px] font-bold">
                                                {selectedIds.includes(template.id) ? '已加入' : '加入清单'}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Batch Selection Bar */}
                {selectedIds.length > 0 && (
                    <div className="fixed bottom-6 left-4 right-4 bg-black text-white p-4 rounded-2xl z-40 flex justify-between items-center shadow-2xl shadow-black/20 animate-in slide-in-from-bottom-4 duration-300 border border-[#CCFF00]/20">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-[#CCFF00]">已选 {selectedIds.length} 个方案</span>
                            <span className="text-[9px] text-gray-400">将同步至您的选品清单</span>
                        </div>
                        <button 
                            className="bg-[#CCFF00] text-black px-5 py-2 rounded-xl font-black text-xs shadow-[0_0_15px_rgba(204,255,0,0.3)] active:scale-95 transition-transform flex items-center gap-1"
                            onClick={() => {
                                // TODO: Confirm Logic
                            }}
                        >
                            确认加入 <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>
                )}
            </div>
          )}

          {/* Detail View */}
          {activeTemplate && (
              <div className="animate-in slide-in-from-right duration-300 min-h-full bg-white pb-24">
                  {/* Hero Image */}
                  <div className="h-56 w-full relative">
                      <ImageWithFallback src={activeTemplate.image} alt={activeTemplate.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                      <div className="absolute bottom-6 left-4 right-4">
                          <div className="flex items-center gap-2 mb-2">
                             {activeTemplate.recommended && (
                                <div className="inline-flex items-center gap-1 bg-[#CCFF00] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                                    <Crown className="w-3 h-3" /> AI 优选方案
                                </div>
                             )}
                             <span className="text-[10px] bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full">
                                 {activeTemplate.tags[0]} · {activeTemplate.count}款商品
                             </span>
                          </div>
                          
                          <h2 className="text-2xl font-black text-white leading-tight mb-1">{activeTemplate.title}</h2>
                          <p className="text-sm text-gray-300 line-clamp-2">{activeTemplate.subtitle}，专为校园场景定制，覆盖学生日常高频需求。</p>
                      </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="px-4 -mt-8 relative z-10">
                      <div className="bg-white rounded-xl shadow-lg p-4 grid grid-cols-3 divide-x divide-gray-100 ring-1 ring-black/5">
                          <div className="text-center">
                              <div className="text-[10px] text-gray-400 mb-1">预计利润</div>
                              <div className="text-lg font-black text-[#CCFF00] drop-shadow-sm" style={{ textShadow: '0 1px 1px rgba(0,0,0,0.2)' }}>{activeTemplate.profit}</div>
                          </div>
                          <div className="text-center">
                              <div className="text-[10px] text-gray-400 mb-1">部署周期</div>
                              <div className="text-lg font-black text-gray-900">{activeTemplate.deployTime}</div>
                          </div>
                          <div className="text-center">
                              <div className="text-[10px] text-gray-400 mb-1">ROI</div>
                              <div className="text-lg font-black text-gray-900">{activeTemplate.roi}</div>
                          </div>
                      </div>
                  </div>

                  <div className="px-4 mt-6 space-y-6">
                      {/* AI Prediction Chart */}
                      <div className="bg-black text-white rounded-xl p-4 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-3 opacity-20">
                              <TrendingUp className="w-16 h-16 text-[#CCFF00]" />
                          </div>
                          <div className="relative z-10">
                             <div className="flex items-center gap-2 mb-4">
                                  <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                                  <span className="font-bold text-sm">AI 收益模拟</span>
                             </div>
                             <div className="flex items-end gap-2 h-24 pb-2 border-b border-white/10 mb-2">
                                 <div className="flex-1 bg-white/10 rounded-t w-full h-[30%] relative group">
                                     <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-gray-400">周一</div>
                                 </div>
                                 <div className="flex-1 bg-white/10 rounded-t w-full h-[45%] relative">
                                     <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-gray-400">周三</div>
                                 </div>
                                 <div className="flex-1 bg-[#CCFF00] rounded-t w-full h-[85%] relative shadow-[0_0_15px_rgba(204,255,0,0.5)]">
                                     <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#CCFF00]">爆发期</div>
                                 </div>
                                 <div className="flex-1 bg-white/10 rounded-t w-full h-[60%] relative">
                                     <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-gray-400">周日</div>
                                 </div>
                             </div>
                             <div className="flex justify-between text-[10px] text-gray-400">
                                 <span>投入: 低成本启动</span>
                                 <span className="text-[#CCFF00]">预计第5天回本</span>
                             </div>
                          </div>
                      </div>

                      {/* Package Products Carousel */}
                      <div>
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <Package className="w-5 h-5" /> 核心爆品预览
                            </h3>
                            <button className="text-xs text-gray-400 flex items-center gap-1">
                                全部 {activeTemplate.count} 款 <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          
                          {activeTemplate.products ? (
                              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
                                  {activeTemplate.products.map((prod: any, i: number) => (
                                      <div key={i} className="w-32 shrink-0 bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                                          <div className="h-32 bg-gray-50 relative">
                                              <ImageWithFallback src={prod.img} alt={prod.name} className="w-full h-full object-cover" />
                                              <div className="absolute top-1 left-1 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                                                  毛利 {prod.profit}
                                              </div>
                                          </div>
                                          <div className="p-2">
                                              <div className="text-xs font-bold text-gray-900 truncate mb-1">{prod.name}</div>
                                              <div className="text-xs text-[#CCFF00] bg-black inline-block px-1.5 rounded font-medium">
                                                  供货价 {prod.price}
                                              </div>
                                          </div>
                                      </div>
                                  ))}
                                  <div className="w-12 shrink-0 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                      <span className="text-[10px] text-gray-400">查看<br/>更多</span>
                                  </div>
                              </div>
                          ) : (
                              <div className="p-4 bg-gray-50 rounded-xl text-center text-xs text-gray-400">
                                  暂无预览数据
                              </div>
                          )}
                      </div>

                      {/* Operations Support */}
                      <div>
                          <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                              <Rocket className="w-5 h-5" /> 全程运营扶持
                          </h3>
                          <div className="bg-white border border-gray-100 rounded-xl p-1 shadow-sm">
                              <div className="grid grid-cols-2 divide-x divide-gray-100">
                                  <div className="p-3 flex gap-3 items-start">
                                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                                          <FileText className="w-4 h-4" />
                                      </div>
                                      <div>
                                          <div className="text-xs font-bold mb-0.5">物料包</div>
                                          <div className="text-[10px] text-gray-400">海报/话术/视频</div>
                                      </div>
                                  </div>
                                  <div className="p-3 flex gap-3 items-start">
                                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                                          <PlayCircle className="w-4 h-4" />
                                      </div>
                                      <div>
                                          <div className="text-xs font-bold mb-0.5">培训课</div>
                                          <div className="text-[10px] text-gray-400">从0到1开店教程</div>
                                      </div>
                                  </div>
                              </div>
                              <div className="border-t border-gray-100 p-3 bg-gray-50/50">
                                  <div className="flex flex-wrap gap-2">
                                      {['坏单包赔', '流量扶持', '自动发货', '专属客服'].map((tag, i) => (
                                          <span key={i} className="text-[10px] font-medium text-gray-600 flex items-center gap-1">
                                              <Check className="w-3 h-3 text-[#CCFF00] bg-black rounded-full p-0.5" />
                                              {tag}
                                          </span>
                                      ))}
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 p-4 z-50 pb-safe shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
                      <div className="flex gap-3">
                          <button 
                            className="flex flex-col items-center justify-center gap-0.5 min-w-[4.5rem] h-12 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-100 transition-colors active:scale-95"
                            onClick={(e) => {
                                e.stopPropagation();
                                // TODO: Show Profit/ROI Analysis
                            }}
                          >
                              <Coins className="w-4 h-4" />
                              <span className="text-[9px] font-bold">利润测算</span>
                          </button>
                          
                          <button 
                            className="flex-1 bg-black text-white h-12 rounded-xl font-bold text-sm flex items-center justify-between px-4 active:scale-95 transition-all shadow-xl shadow-black/10 hover:bg-gray-900 group relative overflow-hidden"
                            onClick={handleDeploy}
                          >
                              {/* Shine Effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                              
                              <span className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-full bg-[#CCFF00] flex items-center justify-center text-black shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                      <Zap className="w-3.5 h-3.5 fill-current" />
                                  </div>
                                  <div className="flex flex-col items-start leading-none gap-0.5">
                                      <span>一键部署方案</span>
                                      <span className="text-[9px] text-gray-400 font-normal">自动同步至选品车</span>
                                  </div>
                              </span>
                              <ArrowRight className="w-4 h-4 text-[#CCFF00] group-hover:translate-x-1 transition-transform" />
                          </button>
                      </div>
                  </div>
              </div>
          )}
      </div>

      <AnimatePresence>
        {deployStatus !== 'idle' && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 relative overflow-hidden"
            >
                {/* Background Grid Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                
                {deployStatus === 'deploying' ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative z-10 flex flex-col items-center gap-8"
                    >
                         <div className="relative">
                             <div className="w-20 h-20 rounded-full border-4 border-[#CCFF00]/20 border-t-[#CCFF00] animate-spin" />
                             <div className="absolute inset-0 flex items-center justify-center">
                                 <Zap className="w-8 h-8 text-[#CCFF00] animate-pulse" />
                             </div>
                         </div>
                         <div className="space-y-3 text-center">
                             <h3 className="text-2xl font-black text-white tracking-tight">AI 引擎部署中</h3>
                             <div className="flex flex-col gap-1 text-xs font-mono text-gray-500 h-16 overflow-hidden">
                                 <motion.span 
                                     animate={{ opacity: [0, 1, 0.5], y: [10, 0, -10] }} 
                                     transition={{ duration: 2, repeat: Infinity, times: [0, 0.2, 1] }}
                                 >
                                     &gt; Connecting supply chain nodes...
                                 </motion.span>
                                 <motion.span 
                                     animate={{ opacity: [0, 1, 0.5], y: [10, 0, -10] }} 
                                     transition={{ duration: 2, delay: 0.8, repeat: Infinity, times: [0, 0.2, 1] }}
                                 >
                                     &gt; Syncing product database...
                                 </motion.span>
                             </div>
                         </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", damping: 20 }}
                        className="relative z-10 flex flex-col items-center w-full max-w-sm"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="w-28 h-28 bg-[#CCFF00] rounded-full flex items-center justify-center mb-8 shadow-[0_0_60px_rgba(204,255,0,0.4)] relative"
                        >
                            <Check className="w-14 h-14 text-black stroke-[3px]" />
                            <motion.div 
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 rounded-full border border-[#CCFF00]"
                            />
                        </motion.div>
                        
                        <h2 className="text-4xl font-black text-white mb-3 tracking-tight">部署成功</h2>
                        <p className="text-gray-400 text-sm mb-12 text-center leading-relaxed">
                            方案 <span className="text-[#CCFF00] font-bold mx-1">{activeTemplate?.title}</span><br/>
                            已成功同步至您的选品清单
                        </p>
                        
                        <div className="w-full space-y-4">
                            <button 
                                onClick={() => {
                                    setDeployStatus('idle');
                                    setShowManifest(true);
                                }}
                                className="w-full h-14 bg-[#CCFF00] text-black font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform hover:shadow-[0_0_20px_rgba(204,255,0,0.4)]"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                查看配置清单
                            </button>
                            <button 
                                onClick={() => setDeployStatus('idle')}
                                className="w-full h-14 bg-white/5 text-white font-bold text-sm rounded-xl active:scale-95 transition-transform hover:bg-white/10"
                            >
                                返回详情
                            </button>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showManifest && (
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-0 z-[60] bg-black flex flex-col"
            >
                {/* Header */}
                <div className="px-4 pt-4 pb-2 flex items-center justify-between bg-black z-10">
                    <button 
                        onClick={() => setShowManifest(false)}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-95 transition-colors hover:bg-white/20"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <span className="text-white font-bold text-lg">选品配置清单</span>
                    <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-95 transition-colors hover:bg-white/20">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>
                
                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {/* Digital Receipt Card */}
                    <div className="bg-white rounded-2xl p-5 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-[repeating-linear-gradient(90deg,transparent,transparent_8px,#f3f4f6_8px,#f3f4f6_16px)]"></div>
                        
                        <div className="flex justify-between items-start mb-4 border-b border-dashed border-gray-200 pb-4">
                            <div>
                                <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Configuration ID</div>
                                <div className="font-mono font-bold text-lg tracking-widest text-gray-900">
                                    #{String(activeTemplate?.id || '8888').padStart(4,'0')}-{(new Date()).getFullYear()}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Status</div>
                                <div className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 inline-flex">
                                    <Check className="w-3 h-3" /> 已入库
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="text-xs text-gray-400 mb-1">已部署方案</div>
                                <div className="text-xl font-black text-black leading-tight">
                                    {activeTemplate?.title || '未知方案'}
                                </div>
                                <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                                    {activeTemplate?.subtitle}
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 py-3 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="text-center border-r border-gray-200">
                                    <div className="text-[9px] text-gray-400 mb-0.5">商品数</div>
                                    <div className="font-black text-sm">{activeTemplate?.count || 128} 款</div>
                                </div>
                                <div className="text-center border-r border-gray-200">
                                    <div className="text-[9px] text-gray-400 mb-0.5">预估毛利</div>
                                    <div className="font-black text-sm text-green-600">{activeTemplate?.profit || '35%'}</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-[9px] text-gray-400 mb-0.5">ROI</div>
                                    <div className="font-black text-sm">{activeTemplate?.roi || '1:3'}</div>
                                </div>
                            </div>
                        </div>

                        {/* Decoration */}
                        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#CCFF00]/20 rounded-full blur-2xl pointer-events-none"></div>
                    </div>

                    {/* SKU List */}
                    <div className="pb-24">
                        <div className="flex items-center justify-between text-white mb-4 sticky top-0 bg-black py-2 z-10">
                            <h3 className="font-bold flex items-center gap-2">
                                <Package className="w-5 h-5 text-[#CCFF00]" />
                                SKU 明细清单
                                <span className="bg-white/10 text-xs text-gray-400 px-2 py-0.5 rounded-full">{activeTemplate?.count || 128}</span>
                            </h3>
                            <button className="text-xs text-gray-400 flex items-center gap-1 hover:text-white transition-colors">
                                导出 Excel <Download className="w-3 h-3" />
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {(activeTemplate?.products || []).map((prod: any, i: number) => (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={i} 
                                    className="bg-white/5 border border-white/10 rounded-xl p-3 flex gap-3 items-center group hover:bg-white/10 transition-colors"
                                >
                                    <div className="w-12 h-12 bg-white/10 rounded-lg overflow-hidden shrink-0 border border-white/5">
                                        <ImageWithFallback src={prod.img} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-white font-bold text-sm truncate mb-1">{prod.name}</div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] text-gray-400">供货价 <span className="text-white font-mono">{prod.price}</span></span>
                                            <span className="text-[10px] text-[#CCFF00] bg-[#CCFF00]/10 px-1.5 rounded font-medium">毛利 {prod.profit}</span>
                                        </div>
                                    </div>
                                    
                                    {/* Quantity Control */}
                                    <div className="flex items-center bg-black/40 rounded-lg border border-white/10 h-8 overflow-hidden backdrop-blur-sm">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const currentQty = prod.quantity || 1;
                                                if (currentQty <= 1) return;
                                                const newProds = [...activeTemplate.products];
                                                newProds[i] = { ...prod, quantity: currentQty - 1 };
                                                setActiveTemplate({ ...activeTemplate, products: newProds });
                                            }}
                                            className="w-8 h-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer"
                                            disabled={(prod.quantity || 1) <= 1}
                                        >
                                            <span className="text-lg leading-none mb-0.5">-</span>
                                        </button>
                                        <div className="w-8 text-center font-mono font-bold text-white text-sm select-none">
                                            {prod.quantity || 1}
                                        </div>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const currentQty = prod.quantity || 1;
                                                const newProds = [...activeTemplate.products];
                                                newProds[i] = { ...prod, quantity: currentQty + 1 };
                                                setActiveTemplate({ ...activeTemplate, products: newProds });
                                            }}
                                            className="w-8 h-full flex items-center justify-center text-white/50 hover:bg-[#CCFF00] hover:text-black transition-colors cursor-pointer"
                                        >
                                            <span className="text-lg leading-none mb-0.5">+</span>
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                            {/* Mock more items for scroll effect */}
                            {[1,2,3].map((_, i) => (
                                <div key={`mock-${i}`} className="bg-white/5 border border-white/10 rounded-xl p-3 flex gap-3 items-center opacity-40 grayscale">
                                    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-white/20 border border-white/5">
                                        <Package className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="w-24 h-4 bg-white/10 rounded mb-2"></div>
                                        <div className="w-16 h-3 bg-white/5 rounded"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/90 backdrop-blur-lg pb-safe z-20">
                    <div className="flex gap-3">
                         <button className="flex-1 h-12 rounded-xl border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                             <Download className="w-4 h-4" />
                             下载配置单
                         </button>
                         <button 
                             onClick={() => {
                                 onBack();
                             }}
                             className="flex-[2] h-12 rounded-xl bg-[#CCFF00] text-black font-black text-sm hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
                         >
                             确认采购
                             <ArrowRight className="w-4 h-4" />
                         </button>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}