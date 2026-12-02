import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  Search, 
  Filter, 
  Download,
  Bot,
  CreditCard,
  ArrowRight,
  RefreshCw,
  Calendar,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

// 模拟数据
const trendData = [
  { name: '1日', income: 4000, expense: 2400 },
  { name: '5日', income: 3000, expense: 1398 },
  { name: '10日', income: 2000, expense: 9800 },
  { name: '15日', income: 2780, expense: 3908 },
  { name: '20日', income: 1890, expense: 4800 },
  { name: '25日', income: 2390, expense: 3800 },
  { name: '30日', income: 3490, expense: 4300 },
];

const expenseData = [
  { name: '采购支出', value: 35 },
  { name: '营销推广', value: 25 },
  { name: '物流配送', value: 20 },
  { name: '平台佣金', value: 15 },
  { name: '其他', value: 5 },
];

const transactions = [
  { id: "TRX-9821", type: "income", category: "销售收入", amount: "1,280.00", status: "success", date: "2024-03-28 14:20", party: "微信支付" },
  { id: "TRX-9822", type: "expense", category: "采购付款", amount: "5,400.00", status: "pending", date: "2024-03-28 12:00", party: "杭州丝绸集团" },
  { id: "TRX-9823", type: "income", category: "销售收入", amount: "890.00", status: "success", date: "2024-03-27 18:45", party: "支付宝" },
  { id: "TRX-9824", type: "expense", category: "物流费", amount: "230.00", status: "success", date: "2024-03-27 09:30", party: "顺丰速运" },
  { id: "TRX-9825", type: "expense", category: "退款", amount: "128.00", status: "failed", date: "2024-03-26 16:15", party: "用户退款" },
];

export function PlatformFinanceCenter() {
  const [period, setPeriod] = useState('month');

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto min-h-screen">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <div className="p-2bg-gray-900 rounded-lg">
              <Wallet className="w-8 h-8 text-gray-900" />
            </div>
            财务控制塔
          </h1>
          <p className="text-gray-500 mt-2 flex items-center gap-2">
            <Bot className="w-4 h-4 text-purple-600" />
            AI 财务管家正在实时监控资金流向，今日已拦截 <span className="font-bold text-gray-900">2</span> 笔异常交易
          </p>
        </div>
        
        <div className="flex items-center bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
          {['day', 'week', 'month', 'year'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                period === p 
                  ? 'bg-gray-900 text-white shadow-md' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {p === 'day' ? '今日' : p === 'week' ? '本周' : p === 'month' ? '本月' : '全年'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Stats & Charts (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-gray-100 shadow-sm bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Wallet className="w-24 h-24" />
              </div>
              <CardContent className="p-6 relative z-10">
                <p className="text-gray-400 text-sm font-medium mb-1">当前账户余额</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">¥ 1,284,592</span>
                  <span className="text-lg text-gray-400">.00</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/30 border-0">
                    +12.5%
                  </Badge>
                  <span className="text-xs text-gray-400">较上月同期</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-100 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <Badge variant="outline" className="text-green-600 bg-green-50 border-green-100">收入</Badge>
                </div>
                <p className="text-gray-500 text-sm mb-1">本月累计收入</p>
                <h3 className="text-2xl font-bold text-gray-900">¥ 324,850.00</h3>
                <p className="text-xs text-gray-400 mt-2">预估月底可达 ¥450k</p>
              </CardContent>
            </Card>

            <Card className="border-gray-100 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-orange-50 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-orange-600" />
                  </div>
                  <Badge variant="outline" className="text-orange-600 bg-orange-50 border-orange-100">支出</Badge>
                </div>
                <p className="text-gray-500 text-sm mb-1">本月累计支出</p>
                <h3 className="text-2xl font-bold text-gray-900">¥ 128,420.00</h3>
                <p className="text-xs text-gray-400 mt-2">控制在预算 85% 以内</p>
              </CardContent>
            </Card>
          </div>

          {/* Chart Area */}
          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>资金流向趋势</CardTitle>
                  <CardDescription>收入与支出对比分析</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  导出报表
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(value) => `¥${value}`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      cursor={{ stroke: '#e5e7eb' }}
                    />
                    <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" name="收入" />
                    <Area type="monotone" dataKey="expense" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" name="支出" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Transactions Table */}
          <Card className="border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <CardTitle>交易明细</CardTitle>
                  <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-1">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-medium bg-gray-100 text-gray-900">全部</Button>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-medium text-gray-500 hover:text-gray-900">收入</Button>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-medium text-gray-500 hover:text-gray-900">支出</Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3" />
                  <input 
                    type="text" 
                    placeholder="搜索订单号/对方账户" 
                    className="pl-9 pr-4 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 w-64"
                  />
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0"><Filter className="w-4 h-4" /></Button>
                </div>
              </div>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>交易时间 / 单号</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>对方账户</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((trx) => (
                  <TableRow key={trx.id} className="hover:bg-gray-50/50">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{trx.date}</span>
                        <span className="text-xs text-gray-500">{trx.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`
                        ${trx.type === 'income' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}
                      `}>
                        {trx.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">{trx.party}</TableCell>
                    <TableCell>
                      <span className={`font-bold ${trx.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                        {trx.type === 'income' ? '+' : '-'} ¥ {trx.amount}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {trx.status === 'success' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                        {trx.status === 'pending' && <RefreshCw className="w-4 h-4 text-orange-500 animate-spin" />}
                        {trx.status === 'failed' && <XCircle className="w-4 h-4 text-red-500" />}
                        <span className="text-sm text-gray-600">
                          {trx.status === 'success' ? '成功' : trx.status === 'pending' ? '处理中' : '失败'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <CardFooter className="bg-gray-50/50 border-t border-gray-100 py-3">
              <div className="w-full flex items-center justify-between text-xs text-gray-500">
                <span>显示 5 条，共 1,284 条记录</span>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0" disabled>&lt;</Button>
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0 bg-gray-900 text-white border-gray-900">1</Button>
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0">2</Button>
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0">3</Button>
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0">&gt;</Button>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Right Column: AI & Helpers (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AI Reconciliation Center Card - Highlighted */}
          <Card className="bg-gray-900 text-white border-gray-800 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/30 transition-all duration-500"></div>
            <CardHeader className="relative pb-2">
              <div className="flex items-center justify-between">
                <Badge className="bg-purple-500 text-white hover:bg-purple-600 border-0">AI 对账中心</Badge>
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <CardTitle className="text-2xl mt-4 text-white">待对账 12 笔</CardTitle>
              <CardDescription className="text-gray-400">预计需耗时 30 秒</CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                 <div className="flex-1">
                   <p className="text-xs text-gray-400">自动匹配成功率</p>
                   <p className="text-lg font-bold text-green-400">98.2%</p>
                 </div>
                 <div className="h-8 w-[1px] bg-white/10"></div>
                 <div className="flex-1">
                   <p className="text-xs text-gray-400">异常单据</p>
                   <p className="text-lg font-bold text-orange-400">3 笔</p>
                 </div>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border-0 text-white font-medium py-6 text-lg shadow-lg shadow-purple-900/50 transition-all hover:scale-[1.02]">
                <RefreshCw className="w-5 h-5 mr-2 animate-spin-slow" />
                开始 AI 对账
              </Button>
            </CardContent>
          </Card>

          {/* Expense Structure */}
          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">支出构成</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full flex items-center justify-center relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={expenseData} layout="vertical" margin={{ left: 20 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={70} tick={{ fontSize: 12, fill: '#6b7280' }} />
                      <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                      <Bar dataKey="value" barSize={12} radius={[0, 4, 4, 0]}>
                        {expenseData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={index === 0 ? '#111827' : '#9ca3af'} />
                        ))}
                      </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Shortcuts */}
          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">常用功能</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {[
                { name: '发票管理', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
                { name: '供应商结算', icon: CreditCard, color: 'text-orange-600', bg: 'bg-orange-50' },
                { name: '税务申报', icon: FileText, color: 'text-green-600', bg: 'bg-green-50' },
                { name: '银行账户', icon: Wallet, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((item, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:border-gray-900 hover:shadow-md transition-all duration-300 bg-white group active:scale-95">
                  <div className={`p-3 rounded-full ${item.bg} mb-3 group-hover:scale-110 transition-all duration-300 filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <span className="text-xs font-semibold text-gray-600 group-hover:text-gray-900 transition-colors">{item.name}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Tips */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 border border-gray-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Bot className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">税务合规提示</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  本季度企业所得税预缴截止日期为 4月15日，请及时完成申报以免产生滞纳金。
                </p>
                <Button variant="link" size="sm" className="h-auto p-0 text-xs text-indigo-600 mt-2">
                  查看详情 <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}