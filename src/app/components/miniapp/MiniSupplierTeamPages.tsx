import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { Users, TrendingUp, Share2, DollarSign, Award, Download, Copy, X } from 'lucide-react';
import { DetailDrawer, StatusBadge, EmptyState } from './MiniDetailDrawer';

// 邀请供应商页面（与平台侧复用）
export function MiniSupplierInvite() {
  const [showInvite, setShowInvite] = useState(false);
  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">邀请供应商</h1>
          <button
            onClick={() => setShowInvite(true)}
            className="w-full py-3.5 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black hover:bg-gray-900 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <Share2 className="w-5 h-5" />
            生成邀请海报
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <h3 className="text-[13px] font-bold text-black mb-3">邀请奖励</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-[10px] text-gray-600">成功邀请奖励</span>
              <span className="text-[13px] font-black text-green-600">¥500</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[10px] text-gray-600">下级业绩分润</span>
              <span className="text-[13px] font-black text-blue-600">5%</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-4">
          <h4 className="text-[11px] font-bold text-purple-900 mb-2">如何邀请？</h4>
          <ol className="text-[10px] text-purple-700 space-y-1 list-decimal list-inside">
            <li>点击上方按钮生成专属邀请海报</li>
            <li>分享海报到微信、朋友圈等渠道</li>
            <li>新供应商扫码注册即可成为您的下级</li>
            <li>下级每笔交易，您都可获得分润收益</li>
          </ol>
        </div>
      </div>

      {showInvite && (
        <div className="absolute inset-0 z-50 flex items-end bg-black/45" onClick={() => setShowInvite(false)}>
          <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} onClick={(event) => event.stopPropagation()} className="w-full rounded-t-[24px] bg-white p-4 pb-6">
            <div className="flex items-start justify-between">
              <div><h3 className="text-[16px] font-black">供应伙伴邀请</h3><p className="mt-1 text-[10px] font-bold text-gray-400">自动绑定上下级供应关系</p></div>
              <button aria-label="关闭" onClick={() => setShowInvite(false)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 rounded-2xl bg-[#F7FFE8] p-4">
              <div className="text-[9px] font-black text-[#6d8a00]">专属邀请码</div>
              <div className="mt-1 font-mono text-[22px] font-black tracking-wider">SUP-8A26</div>
              <div className="mt-2 break-all text-[10px] font-bold text-gray-500">https://opc.example.com/supplier/invite/SUP-8A26</div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={() => toast.success('邀请链接已复制')} className="h-11 rounded-2xl bg-gray-100 text-[11px] font-black text-gray-700"><Copy className="mr-1 inline h-4 w-4" />复制链接</button>
              <button onClick={() => { setShowInvite(false); toast.success('邀请海报已生成'); }} className="h-11 rounded-2xl bg-black text-[11px] font-black text-[#CCFF00]"><Share2 className="mr-1 inline h-4 w-4" />生成海报</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// 下级供应商页面
export function MiniSubSuppliers() {
  const [levelFilter, setLevelFilter] = useState<'all' | 'L1' | 'L2'>('all');
  const [selectedSupplier, setSelectedSupplier] = useState<any>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);

  const [suppliers] = useState([
    {
      id: 'SS001',
      name: '深圳XX贸易公司',
      avatar: 'https://ui-avatars.com/api/?name=SZ&background=CCFF00&color=000',
      level: 'L1',
      joinedAt: '2026-03-15',
      gmv: 128560,
      orders: 432,
      commission: 6428,
      phone: '138****8888',
      status: '活跃',
      trend: { gmv: '+18.5%', isPositive: true },
    },
    {
      id: 'SS002',
      name: '广州YY供应链',
      avatar: 'https://ui-avatars.com/api/?name=GZ&background=9333EA&color=FFF',
      level: 'L1',
      joinedAt: '2026-04-01',
      gmv: 89230,
      orders: 286,
      commission: 4461,
      phone: '139****6666',
      status: '活跃',
      trend: { gmv: '+12.3%', isPositive: true },
    },
    {
      id: 'SS003',
      name: '北京ZZ电商',
      avatar: 'https://ui-avatars.com/api/?name=BJ&background=3B82F6&color=FFF',
      level: 'L2',
      joinedAt: '2026-04-10',
      gmv: 45800,
      orders: 158,
      commission: 2290,
      phone: '136****9999',
      status: '活跃',
      trend: { gmv: '+8.7%', isPositive: true },
    },
  ]);

  const filteredSuppliers = suppliers.filter((s) => levelFilter === 'all' || s.level === levelFilter);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">下级供应商</h1>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">总人数</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">{suppliers.length}</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">总GMV</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{Math.round(suppliers.reduce((sum, s) => sum + s.gmv, 0) / 1000)}k</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">总分润</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{Math.round(suppliers.reduce((sum, s) => sum + s.commission, 0) / 1000)}k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="bg-white rounded-xl p-2 shadow-sm flex gap-2">
          {(['all', 'L1', 'L2'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setLevelFilter(level)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${
                levelFilter === level ? 'bg-black text-[#CCFF00]' : 'bg-[#F5F7F9] text-gray-700 hover:bg-gray-200'
              }`}
            >
              {level === 'all' ? '全部' : level}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {filteredSuppliers.length === 0 ? (
          <EmptyState
            icon={<Users className="w-12 h-12 text-gray-300" />}
            title="暂无下级供应商"
            description="邀请供应商加入，即可获得分润收益"
            action={{ label: '去邀请', onClick: () => toast.info('去邀请') }}
          />
        ) : (
          <div className="space-y-3">
            {filteredSuppliers.map((supplier, index) => (
              <motion.div
                key={supplier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  setSelectedSupplier(supplier);
                  setShowDetailDrawer(true);
                }}
                className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-3">
                  <img src={supplier.avatar} alt={supplier.name} className="w-12 h-12 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-[12px] font-bold text-black truncate">{supplier.name}</h4>
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 text-[8px] font-bold rounded">{supplier.level}</span>
                    </div>
                    <p className="text-[9px] text-gray-500">加入时间: {supplier.joinedAt}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 bg-[#F5F7F9] rounded-lg p-2">
                  <div className="text-center">
                    <p className="text-[8px] text-gray-500 mb-0.5">团队GMV</p>
                    <p className="text-[11px] font-black text-black">¥{(supplier.gmv / 1000).toFixed(1)}k</p>
                  </div>
                  <div className="text-center border-l border-r border-gray-200">
                    <p className="text-[8px] text-gray-500 mb-0.5">订单数</p>
                    <p className="text-[11px] font-black text-black">{supplier.orders}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] text-gray-500 mb-0.5">我的分润</p>
                    <p className="text-[11px] font-black text-green-600">¥{supplier.commission}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <DetailDrawer isOpen={showDetailDrawer} onClose={() => setShowDetailDrawer(false)} title="供应商详情">
        {selectedSupplier && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-[#F5F7F9] rounded-xl">
              <img src={selectedSupplier.avatar} alt={selectedSupplier.name} className="w-14 h-14 rounded-full" />
              <div className="flex-1">
                <h4 className="text-[13px] font-bold text-black mb-1">{selectedSupplier.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-bold rounded">{selectedSupplier.level}</span>
                  <StatusBadge status={selectedSupplier.status} variant="success" showDot={false} />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[9px] text-gray-500 mb-1">本期GMV</p>
                  <p className="text-[14px] font-black text-black">¥{selectedSupplier.gmv.toLocaleString()}</p>
                  <p className="text-[8px] text-green-600 font-bold mt-0.5">{selectedSupplier.trend.gmv}</p>
                </div>
                <div>
                  <p className="text-[9px] text-gray-500 mb-1">本期分润</p>
                  <p className="text-[14px] font-black text-green-600">¥{selectedSupplier.commission.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

// 团队业绩页面
export function MiniTeamPerformance() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [showReportDrawer, setShowReportDrawer] = useState(false);

  const rankings = [
    { id: 1, name: '深圳XX贸易', gmv: 128560, orders: 432, commission: 6428, rank: 1 },
    { id: 2, name: '广州YY供应链', gmv: 89230, orders: 286, commission: 4461, rank: 2 },
    { id: 3, name: '北京ZZ电商', gmv: 45800, orders: 158, commission: 2290, rank: 3 },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-black text-black">团队业绩</h1>
            <button onClick={() => setShowReportDrawer(true)} className="px-3 py-1.5 bg-black/10 text-black text-[11px] font-bold rounded-lg hover:bg-black hover:text-[#CCFF00] transition-colors flex items-center gap-1">
              <Download className="w-3.5 h-3.5" />
              导出
            </button>
          </div>
          <div className="flex gap-2 mb-4">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 rounded-lg text-[11px] font-bold transition-colors ${dateRange === range ? 'bg-black text-[#CCFF00]' : 'bg-white/40 text-black hover:bg-white/60'}`}>
                {range === '7d' ? '近7天' : range === '30d' ? '近30天' : '近90天'}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">团队GMV</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥263k</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">我的分润</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥13.2k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-3">
          {rankings.map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-[14px] ${
                  item.rank === 1 ? 'bg-yellow-400 text-white' : item.rank === 2 ? 'bg-gray-300 text-white' : 'bg-orange-400 text-white'
                }`}>
                  {item.rank}
                </div>
                <h4 className="text-[12px] font-bold text-black flex-1">{item.name}</h4>
              </div>
              <div className="grid grid-cols-3 gap-2 bg-[#F5F7F9] rounded-lg p-2">
                <div className="text-center">
                  <p className="text-[8px] text-gray-500 mb-0.5">GMV</p>
                  <p className="text-[11px] font-black text-black">¥{(item.gmv / 1000).toFixed(1)}k</p>
                </div>
                <div className="text-center border-l border-r border-gray-200">
                  <p className="text-[8px] text-gray-500 mb-0.5">订单</p>
                  <p className="text-[11px] font-black text-black">{item.orders}</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] text-gray-500 mb-0.5">分润</p>
                  <p className="text-[11px] font-black text-green-600">¥{item.commission}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DetailDrawer isOpen={showReportDrawer} onClose={() => setShowReportDrawer(false)} title="团队业绩报表">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#F5F7F9] p-3">
              <div className="text-[10px] font-bold text-gray-500">团队GMV</div>
              <div className="mt-1 text-[18px] font-black text-black">¥263k</div>
            </div>
            <div className="rounded-xl bg-[#F5F7F9] p-3">
              <div className="text-[10px] font-bold text-gray-500">我的分润</div>
              <div className="mt-1 text-[18px] font-black text-black">¥13.2k</div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-3">
            {rankings.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-0">
                <div>
                  <div className="text-[11px] font-black text-black">#{item.rank} {item.name}</div>
                  <div className="text-[9px] font-bold text-gray-400">{item.orders} 单</div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] font-black text-black">¥{(item.gmv / 1000).toFixed(1)}k</div>
                  <div className="text-[9px] font-bold text-green-600">分润 ¥{item.commission}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('团队报表已生成')} className="h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">
            生成并下载
          </button>
        </div>
      </DetailDrawer>
    </div>
  );
}

// 分润收益页面
export function MiniCommissionIncome() {
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [showVoucherDrawer, setShowVoucherDrawer] = useState(false);

  const records = [
    { id: 'C001', orderNo: '202604280001', source: '深圳XX贸易', amount: 895, formula: '订单利润 ¥8955 × 10%', settledAt: '2026-04-28 15:30', status: '已入账' },
    { id: 'C002', orderNo: '202604270015', source: '广州YY供应链', amount: 979, formula: '订单利润 ¥9796 × 10%', settledAt: '2026-04-27 18:20', status: '已入账' },
    { id: 'C003', orderNo: '202604260008', source: '北京ZZ电商', amount: 458, formula: '订单利润 ¥4580 × 10%', settledAt: '2026-04-26 12:15', status: '已入账' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">分润收益</h1>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">累计分润</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥13.2k</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">本月分润</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥2.3k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-2">
          {records.map((record, index) => (
            <motion.div key={record.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
              onClick={() => { setSelectedRecord(record); setShowDetailDrawer(true); }}
              className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[9px] font-bold rounded">分润收入</span>
                <span className="text-[14px] font-black text-green-600 font-mono">+¥{record.amount}</span>
              </div>
              <p className="text-[10px] text-gray-700 mb-1">来源: {record.source}</p>
              <div className="flex items-center justify-between text-[9px] text-gray-400">
                <span>{record.settledAt}</span>
                <StatusBadge status={record.status} variant="success" showDot={false} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DetailDrawer isOpen={showDetailDrawer} onClose={() => setShowDetailDrawer(false)} title="分润详情">
        {selectedRecord && (
          <div className="space-y-3">
            <div className="bg-[#F5F7F9] rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-gray-600">分润金额</span>
                <span className="text-[16px] font-black text-green-600 font-mono">+¥{selectedRecord.amount}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">订单号</span>
                <span className="text-[10px] font-bold text-black">{selectedRecord.orderNo}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">来源</span>
                <span className="text-[10px] font-bold text-black">{selectedRecord.source}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">分润公式</span>
                <span className="text-[10px] text-gray-700">{selectedRecord.formula}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-[10px] text-gray-600">入账时间</span>
                <span className="text-[10px] text-gray-700">{selectedRecord.settledAt}</span>
              </div>
            </div>
            <button onClick={() => setShowVoucherDrawer(true)} className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-200 transition-colors">
              下载凭证
            </button>
          </div>
        )}
      </DetailDrawer>

      <DetailDrawer isOpen={showVoucherDrawer} onClose={() => setShowVoucherDrawer(false)} title="分润凭证">
        {selectedRecord && (
          <div className="space-y-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="text-center">
                <div className="text-[11px] font-bold text-gray-400">OPC 供应商分润凭证</div>
                <div className="mt-1 text-[20px] font-black text-green-600">+¥{selectedRecord.amount}</div>
              </div>
              <div className="mt-4 space-y-2 text-[10px]">
                <div className="flex justify-between"><span className="text-gray-500">订单号</span><span className="font-bold text-black">{selectedRecord.orderNo}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">来源</span><span className="font-bold text-black">{selectedRecord.source}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">分润公式</span><span className="font-bold text-black">{selectedRecord.formula}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">入账时间</span><span className="font-bold text-black">{selectedRecord.settledAt}</span></div>
              </div>
            </div>
            <button onClick={() => toast.success('分润凭证已保存')} className="h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">保存凭证</button>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
