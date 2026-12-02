import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Phone,
  MessageSquare,
  Users,
  User,
  Crown,
  Briefcase
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface AgentLevel {
  id: string;
  name: string;
  minRevenue: number;
  commissionRate: number;
  color: string;
  iconName: string;
}

export function MiniSupplierInviteChain({ onBack, levels }: { onBack: () => void, levels: AgentLevel[] }) {
  const [showTotalList, setShowTotalList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Accordion State
  const [openSection, setOpenSection] = useState<number | null>(0);
  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };
  
  // Dynamic Chart Data based on Levels
  const fixedData = [
    { name: '运营奖励', value: 415.67, color: '#85C2FF' },
    { name: '每日消费', value: 215.67, color: '#D485FF' },
    { name: '其他消费', value: 2125.67, color: '#A765FF' },
  ];

  const levelData = levels.map((level, index) => ({
    name: `升级${level.name}`,
    value: 1000 + (index * 500),
    color: index % 2 === 0 ? '#7E9AFF' : '#63B3ED'
  }));

  const chartData = [...fixedData, ...levelData];
  const COLORS = ['#9BE7FF', '#E085FF', '#9F7AEA', '#7F9CF5', '#63B3ED', '#4299E1', '#3182CE'];

  // Hierarchy Data for Accordion
  const hierarchyGroups = [
    { 
      id: 0, 
      name: '我的好友', 
      type: '直推', 
      count: 428, 
      color: 'bg-blue-50 text-blue-600',
      icon: Users
    },
    { 
      id: 1, 
      name: '好友的好友', 
      type: '间推', 
      count: 156, 
      color: 'bg-purple-50 text-purple-600',
      icon: Users
    },
    { 
      id: 2, 
      name: '其他好友', 
      type: '裂变', 
      count: 89, 
      color: 'bg-orange-50 text-orange-600',
      icon: Users
    }
  ];

  // Mock Referrals Data
  const referrals = Array.from({ length: 20 }).map((_, i) => {
    const level = levels[i % levels.length];
    return {
      id: i,
      name: `User_${8800 + i}`,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + i}?w=100&h=100&fit=crop`,
      level: level.name,
      joinDate: '2023-10-24',
      contribution: (Math.random() * 1000).toFixed(2),
      type: i % 3 === 0 ? '直属' : '间接',
      role: i % 4 === 0 ? '招商经理' : i % 4 === 1 ? '招商专员' : i % 4 === 2 ? '供应商' : '游客',
      roleColor: i % 4 === 0 ? 'bg-indigo-100 text-indigo-600' : i % 4 === 1 ? 'bg-pink-100 text-pink-600' : i % 4 === 2 ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-500'
    };
  });

  if (showTotalList) {
    return (
      <div className="h-full bg-gray-50 flex flex-col relative overflow-hidden font-sans">
        {/* Header */}
        <div className="bg-white pt-14 pb-4 px-4 shadow-sm z-10 sticky top-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowTotalList(false)}
                className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-900" />
              </button>
              <h1 className="text-lg font-black text-gray-900">推荐关系链</h1>
            </div>
            <button className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center shadow-lg">
              <Filter className="w-4 h-4" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="搜索用户ID/昵称/手机号" 
              className="w-full h-10 bg-gray-100 rounded-full pl-9 pr-4 text-sm font-bold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mt-4 overflow-x-auto no-scrollbar pb-1">
             {['all', '直属', '间接', ...levels.map(l => l.name)].map((tab) => (
               <button
                 key={tab}
                 onClick={() => setActiveFilter(tab)}
                 className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                   activeFilter === tab 
                     ? 'bg-black text-[#CCFF00]' 
                     : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                 }`}
               >
                 {tab === 'all' ? '全部' : tab}
               </button>
             ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
           {referrals.map((user) => (
             <div key={user.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative">
                     <ImageWithFallback src={user.avatar} className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-gray-900">{user.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold ${
                           user.type === '直属' ? 'bg-[#CCFF00]/20 text-black' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {user.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                         <span>加入: {user.joinDate}</span>
                         <span>•</span>
                         <span className="text-black font-bold bg-gray-50 px-1 rounded">{user.level}</span>
                      </div>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <div className="text-xs font-bold text-gray-900">
                     贡献 <span className="text-[#CCFF00] bg-black px-1 rounded text-[10px] ml-1">¥{user.contribution}</span>
                   </div>
                   <div className="flex gap-2">
                      <button className="w-7 h-7 bg-gray-50 rounded-full flex items-center justify-center hover:bg-green-50 hover:text-green-600 transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-7 h-7 bg-gray-50 rounded-full flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50 flex flex-col relative overflow-hidden font-sans">
      {/* Blue Header Background */}
      <div className="bg-gradient-to-r from-[#4D7FFF] to-[#6B9FFF] h-48 w-full absolute top-0 left-0 z-0 rounded-b-[40px]"></div>

      {/* Navbar */}
      <div className="relative z-10 flex items-center justify-between px-[16px] pt-[10px] pb-[16px] text-white pr-[16px] pl-[16px] py-[10px]">
        <button onClick={onBack} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold">我的影响力</h1>
        <button className="flex items-center gap-1 text-sm opacity-90 hover:opacity-100">
          <HelpCircle className="w-4 h-4" />
          <span>详细</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto relative z-10 px-4 pb-8 no-scrollbar space-y-4">
        
        {/* Top Stats Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl p-6 shadow-lg flex items-center justify-between"
        >
          <div 
            onClick={() => setShowTotalList(true)}
            className="flex-1 text-center border-r border-gray-100 cursor-pointer active:opacity-60 transition-opacity group"
          >
            <div className="text-3xl font-black text-gray-900 mb-1">890<span className="text-sm font-normal text-gray-500 ml-1">人</span></div>
            <div className="text-xs text-gray-400 flex items-center justify-center gap-1 group-hover:text-blue-500 transition-colors">
               我的影响力 <ChevronRight className="w-3 h-3" />
            </div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-3xl font-black text-gray-900 mb-1">50000<span className="text-sm font-normal text-gray-500 ml-1">元</span></div>
            <div className="text-xs text-gray-400">预计收入</div>
          </div>
        </motion.div>

        {/* Revenue Analysis Chart */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <h2 className="text-sm font-bold text-gray-900 border-l-4 border-black pl-2 mb-6 flex items-center gap-1">
            预计收入分析(元)
          </h2>
          
          <div className="h-48 relative flex items-center justify-center">
             {/* Labels Layout */}
             <div className="absolute inset-0 flex justify-between text-[10px] text-gray-500 pointer-events-none">
                <div className="flex flex-col justify-center gap-2 py-4 pl-2 h-full w-1/3">
                   {chartData.slice(0, 3).map((item, i) => (
                     <div key={i}>
                        <div className="text-gray-400 mb-0.5">{item.name}</div>
                        <div className="font-bold text-gray-800">{item.value}</div>
                     </div>
                   ))}
                </div>
                <div className="flex flex-col justify-center gap-2 py-6 pr-2 h-full w-1/3 text-right">
                   {chartData.slice(3).map((item, i) => (
                     <div key={i}>
                        <div className="text-gray-400 mb-0.5">{item.name}</div>
                        <div className="font-bold text-gray-800">{item.value}</div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Chart */}
             <div className="w-32 h-32 relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={chartData}
                     cx="50%"
                     cy="50%"
                     innerRadius={40}
                     outerRadius={60}
                     paddingAngle={0}
                     dataKey="value"
                     stroke="none"
                   >
                     {chartData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                 </PieChart>
               </ResponsiveContainer>
             </div>
          </div>
        </motion.div>

        {/* Influence Details Table - Unchanged */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
             <h2 className="text-sm font-bold text-gray-900 border-l-4 border-black pl-2">
               影响力详情(人)
             </h2>
             <div className="flex items-center gap-1 text-[10px] text-gray-400">
               <div className="w-3 h-3 rounded-full bg-[#FF3B30] flex items-center justify-center text-white text-[8px] font-bold">+</div>
               为昨日新增人数
             </div>
          </div>
          <p className="text-xs text-gray-400 mb-4 pl-3">可点击表中数字查看详细数据</p>

          <div className="rounded-lg overflow-hidden border border-gray-100 overflow-x-auto">
             <div className="min-w-full">
                {/* Header */}
                <div className="grid grid-cols-5 bg-gray-50/50 text-xs py-3 border-b border-gray-100">
                  <div className="col-span-1 min-w-[60px]"></div>
                  <div className="col-span-1 text-center font-bold text-gray-500 flex items-center justify-center gap-1 min-w-[60px]">
                      <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                      招商经理
                  </div>
                  <div className="col-span-1 text-center font-bold text-gray-500 flex items-center justify-center gap-1 min-w-[60px]">
                      <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                      招商专员
                  </div>
                  <div className="col-span-1 text-center font-bold text-gray-500 flex items-center justify-center gap-1 min-w-[60px]">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      供应商
                  </div>
                  <div className="col-span-1 text-center font-bold text-gray-500 min-w-[60px]">游客</div>
                </div>
                
                {/* Rows */}
                {['我的好友', '好友的好友', '其他好友'].map((rowName, rowIdx) => (
                   <div key={rowIdx} className="grid grid-cols-5 py-4 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                     <div className="text-xs text-gray-400 pl-4 min-w-[60px] font-medium">{rowName}</div>
                     
                     {/* Manager Data */}
                     <div className="text-sm font-bold text-black text-center min-w-[60px]">
                         {Math.floor(Math.random() * 50) + 10}
                         <span className="text-xs font-normal text-gray-400 ml-0.5">人</span>
                     </div>

                     {/* Specialist Data */}
                     <div className="text-sm font-bold text-black text-center min-w-[60px]">
                         {Math.floor(Math.random() * 100) + 20}
                         <span className="text-xs font-normal text-gray-400 ml-0.5">人</span>
                     </div>

                     {/* Supplier Data */}
                     <div className="text-sm font-bold text-black text-center min-w-[60px]">
                         {Math.floor(Math.random() * 30) + 5}
                         <span className="text-xs font-normal text-gray-400 ml-0.5">人</span>
                     </div>

                     {/* Visitor Cell */}
                     <div className="text-sm font-bold text-black text-center relative flex items-center justify-center min-w-[60px]">
                       {Math.floor(Math.random() * 100)}
                       <span className="text-xs font-normal text-gray-400 ml-0.5">人</span>
                       {rowIdx === 0 && (
                         <div className="absolute -right-1 -top-2 bg-[#FF3B30] text-white text-[9px] px-1 rounded-full">+3</div>
                       )}
                     </div>
                   </div>
                ))}
             </div>
          </div>
        </motion.div>

        {/* NEW MODULE: Hierarchy Chain Accordion with Tree-like User List */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between px-1 mb-2 mt-6">
             <h2 className="text-sm font-bold text-gray-900 border-l-4 border-black pl-2">
               层级关系链
             </h2>
             <span className="text-[10px] text-gray-400">点击展开查看详情</span>
          </div>

          {hierarchyGroups.map((group, index) => (
             <div key={group.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => toggleSection(index)}
                  className="w-full flex items-center justify-between p-4 bg-white active:bg-gray-50 transition-colors z-10 relative"
                >
                   <div className="flex items-center gap-3">
                      {/* Avatar Stack */}
                      <div className="flex -space-x-2.5 rtl:space-x-reverse">
                        {referrals.slice(index * 3, index * 3 + 3).map((u, i) => (
                           <div key={i} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden relative bg-gray-100 shadow-sm">
                             <ImageWithFallback src={u.avatar} className="w-full h-full object-cover" />
                           </div>
                        ))}
                      </div>

                      <div className="text-left ml-1">
                         <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-gray-900">{group.name}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium bg-gray-100 text-gray-500`}>
                               {group.type}
                            </span>
                         </div>
                         <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                            累计 {group.count} 人
                            <span className="text-gray-300">|</span>
                            <span>包含招商经理、专员等</span>
                         </div>
                      </div>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-black">{openSection === index ? '收起' : '展开'}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${openSection === index ? 'rotate-180' : ''}`} />
                   </div>
                </button>
                
                <AnimatePresence>
                   {openSection === index && (
                      <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: 'auto', opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         transition={{ duration: 0.3, ease: "easeInOut" }}
                         className="bg-gray-50/50 border-t border-gray-100 relative"
                      >
                         <div className="p-4 relative">
                            {/* Tree Connector Line */}
                            <div className="absolute left-9 top-0 bottom-6 w-[2px] bg-gray-200 z-0"></div>

                            <div className="space-y-3 relative z-10">
                              {/* Show subset of referrals as mock users for this group */}
                              {referrals.slice(index * 3, index * 3 + 3).map((user, i) => (
                                <motion.div 
                                  initial={{ x: -10, opacity: 0 }}
                                  animate={{ x: 0, opacity: 1 }}
                                  transition={{ delay: i * 0.05 }}
                                  key={user.id} 
                                  className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100 relative ml-8"
                                >
                                   {/* Horizontal Connector */}
                                   <div className="absolute top-1/2 -left-8 w-8 h-[2px] bg-gray-200"></div>
                                   <div className="absolute top-1/2 -left-2 w-1.5 h-1.5 rounded-full bg-gray-300 transform -translate-y-1/2"></div>

                                   <div className="w-10 h-10 min-w-[40px] rounded-full overflow-hidden border border-gray-100">
                                      <ImageWithFallback src={user.avatar} className="w-full h-full object-cover" />
                                   </div>
                                   <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-0.5">
                                         <span className="font-bold text-sm text-gray-900 truncate">{user.name}</span>
                                         <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold whitespace-nowrap ${user.roleColor}`}>
                                            {user.role}
                                         </span>
                                      </div>
                                      <div className="flex items-center justify-between text-[10px] text-gray-400">
                                         <span>ID: 88293{i}</span>
                                         <span className="text-gray-300">|</span>
                                         <span>加入: {user.joinDate.substring(5)}</span>
                                      </div>
                                   </div>
                                </motion.div>
                              ))}

                              {/* View More Node */}
                              <div className="flex items-center ml-8 relative pt-1">
                                 <div className="absolute top-1/2 -left-8 w-8 h-[2px] bg-gray-200"></div>
                                 <div className="absolute top-1/2 -left-2 w-1.5 h-1.5 rounded-full bg-gray-300 transform -translate-y-1/2"></div>
                                 
                                 <button className="text-xs text-gray-500 bg-white px-4 py-1.5 rounded-full border border-gray-200 shadow-sm font-bold flex items-center gap-1 hover:bg-gray-50 transition-colors">
                                   查看全部 {group.count} 人 <ChevronRight className="w-3 h-3" />
                                 </button>
                              </div>
                            </div>
                         </div>
                      </motion.div>
                   )}
                </AnimatePresence>
             </div>
          ))}
        </motion.div>

        {/* Operator List */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm mb-6"
        >
          <h2 className="text-sm font-bold text-gray-900 border-l-4 border-black pl-2 mb-4">
            旗下运营商(人)
          </h2>
          
          <div className="flex items-center justify-between py-3 border-b border-gray-50">
             <div className="text-sm text-gray-600">直属运营商</div>
             <div className="flex items-center gap-1 text-sm font-bold text-black">
               76人
               <ChevronRight className="w-4 h-4 text-gray-300" />
             </div>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-50">
             <div className="text-sm text-gray-600">推荐运营商</div>
             <div className="flex items-center gap-1 text-sm font-bold text-black">
               76人
               <ChevronRight className="w-4 h-4 text-gray-300" />
             </div>
          </div>
          <div className="flex items-center justify-between py-3">
             <div className="text-sm text-gray-600">其他运营商</div>
             <div className="flex items-center gap-1 text-sm font-bold text-black">
               76人
               <ChevronRight className="w-4 h-4 text-gray-300" />
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}