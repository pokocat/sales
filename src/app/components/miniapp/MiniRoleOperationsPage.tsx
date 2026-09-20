import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  AlertCircle,
  BarChart3,
  CheckCircle,
  ChevronRight,
  Clock3,
  FileText,
  Package,
  Plus,
  Search,
  Send,
  Settings2,
  Sparkles,
  Store,
  Truck,
  Users,
  Video,
  Wallet,
  X,
} from 'lucide-react';

type WorkspaceRole = 'agent' | 'supplier' | 'platform';
type PageGroup = 'inventory' | 'marketing' | 'team' | 'channel' | 'analytics' | 'onboarding';

interface PageMeta {
  title: string;
  group: PageGroup;
  description: string;
  primaryAction: string;
}

interface OperationRecord {
  id: string;
  title: string;
  subtitle: string;
  status: '待处理' | '进行中' | '已完成';
  value: string;
}

export const ROLE_OPERATION_PAGE_IDS = [
  'advanced_tools',
  'after_sales_service',
  'beginner_package',
  'beginner_tutorial',
  'channel_analytics',
  'channel_data',
  'community_operation',
  'community_script',
  'data_cockpit',
  'ecommerce_channels',
  'fission_activities',
  'inventory_management',
  'inventory_turnover',
  'invite_subordinates',
  'live_script',
  'logistics_center',
  'moments_content',
  'offline_channels',
  'offline_stores',
  'smart_replenishment',
  'subordinate_pickup',
  'subordinate_purchase',
  'unified_shipping',
  'video_account_promoter',
  'video_library',
] as const;

export const ROLE_OPERATION_PAGE_META: Record<string, PageMeta> = {
  advanced_tools: { title: '高级工具', group: 'analytics', description: '批量处理、导入导出和经营效率工具', primaryAction: '新建处理任务' },
  after_sales_service: { title: '售后服务', group: 'inventory', description: '处理退款、退货、换货和协商记录', primaryAction: '新建售后工单' },
  beginner_package: { title: '新手礼包', group: 'onboarding', description: '领取首批商品、素材和启动任务', primaryAction: '领取启动礼包' },
  beginner_tutorial: { title: '新手教程', group: 'onboarding', description: '按经营路径完成首单和首次推广', primaryAction: '继续学习' },
  channel_analytics: { title: '渠道分析', group: 'analytics', description: '比较各渠道流量、询单、成交和收益', primaryAction: '生成分析报告' },
  channel_data: { title: '渠道数据', group: 'analytics', description: '查看渠道经营趋势与商品贡献', primaryAction: '导出渠道数据' },
  community_operation: { title: '社群运营', group: 'marketing', description: '管理社群计划、触达节奏和成交跟进', primaryAction: '创建社群计划' },
  community_script: { title: '社群话术', group: 'marketing', description: '沉淀开场、种草、答疑和成交话术', primaryAction: '生成话术' },
  data_cockpit: { title: '数据驾驶舱', group: 'analytics', description: '汇总销售、库存、团队和利润预警', primaryAction: '配置驾驶舱' },
  ecommerce_channels: { title: '传统电商', group: 'channel', description: '管理淘宝、京东等渠道授权与商品同步', primaryAction: '绑定电商店铺' },
  fission_activities: { title: '裂变活动', group: 'marketing', description: '配置邀请规则、奖励和转化链路', primaryAction: '新建裂变活动' },
  inventory_management: { title: '库存管理', group: 'inventory', description: '统一查看可售、锁定、在途和预警库存', primaryAction: '调整库存' },
  inventory_turnover: { title: '库存周转', group: 'analytics', description: '识别滞销库存与补货节奏', primaryAction: '生成周转建议' },
  invite_subordinates: { title: '邀请下级', group: 'team', description: '生成邀请方式并跟进注册与首单', primaryAction: '创建邀请' },
  live_script: { title: '直播话术', group: 'marketing', description: '管理开场、讲品、逼单和异议处理脚本', primaryAction: '生成直播脚本' },
  logistics_center: { title: '物流中心', group: 'inventory', description: '统一处理待揽收、运输中和异常件', primaryAction: '批量发货' },
  moments_content: { title: '朋友圈素材', group: 'marketing', description: '按商品和人群生成朋友圈内容计划', primaryAction: '生成朋友圈素材' },
  offline_channels: { title: '线下渠道', group: 'channel', description: '管理门店、团长、渠道商和区域合作', primaryAction: '新增渠道' },
  offline_stores: { title: '线下门店', group: 'channel', description: '维护门店资料、库存和销售任务', primaryAction: '新增门店' },
  smart_replenishment: { title: '智能补货', group: 'inventory', description: '结合销量、在途和安全库存生成补货单', primaryAction: '生成补货单' },
  subordinate_pickup: { title: '下级提货', group: 'team', description: '处理下级提货申请与云仓出库', primaryAction: '批量确认提货' },
  subordinate_purchase: { title: '下级进货', group: 'team', description: '查看下级采购、付款和团队贡献', primaryAction: '创建团队采购' },
  unified_shipping: { title: '统一发货', group: 'inventory', description: '合并多渠道订单并批量生成物流单', primaryAction: '创建发货批次' },
  video_account_promoter: { title: '视频号推客', group: 'marketing', description: '管理推客商品、素材和成交佣金', primaryAction: '创建推客任务' },
  video_library: { title: '短视频库', group: 'marketing', description: '管理商品视频、脚本和渠道适配版本', primaryAction: '生成短视频' },
};

const GROUP_DATA: Record<PageGroup, { icon: typeof Package; metrics: Array<[string, string]>; records: OperationRecord[] }> = {
  inventory: {
    icon: Truck,
    metrics: [['待处理', '12'], ['进行中', '28'], ['异常', '3']],
    records: [
      { id: 'INV-2401', title: '智能温控保温杯', subtitle: '订单 18 单 · 华南仓', status: '待处理', value: '320 件' },
      { id: 'INV-2402', title: '无线降噪耳机', subtitle: '订单 9 单 · 华东仓', status: '进行中', value: '86 件' },
      { id: 'INV-2403', title: '有机花茶礼盒', subtitle: '订单 21 单 · 供应商代发', status: '已完成', value: '已同步' },
    ],
  },
  marketing: {
    icon: Video,
    metrics: [['待发布', '8'], ['运行中', '6'], ['本月转化', '12.8%']],
    records: [
      { id: 'MKT-1801', title: '夏季主推商品内容包', subtitle: '朋友圈 · 社群 · 短视频', status: '待处理', value: '6 份' },
      { id: 'MKT-1802', title: '保温杯复购转化计划', subtitle: '老客触达 · 3 天节奏', status: '进行中', value: '86 人' },
      { id: 'MKT-1803', title: '新品直播讲品脚本', subtitle: '直播间 · 25 分钟', status: '已完成', value: 'v2' },
    ],
  },
  team: {
    icon: Users,
    metrics: [['待跟进', '9'], ['活跃成员', '86'], ['本月贡献', '¥8.6万']],
    records: [
      { id: 'TEAM-601', title: '华南渠道商组', subtitle: '12 人 · 本月新增 3 人', status: '进行中', value: '¥32,800' },
      { id: 'TEAM-602', title: '新渠道商首单跟进', subtitle: '5 人待完成首单', status: '待处理', value: '5 人' },
      { id: 'TEAM-603', title: '门店团长协作组', subtitle: '8 人 · 任务完成率 92%', status: '已完成', value: '92%' },
    ],
  },
  channel: {
    icon: Store,
    metrics: [['已接入', '6'], ['待授权', '2'], ['在售商品', '128']],
    records: [
      { id: 'CH-301', title: '微信小店', subtitle: '商品与订单同步正常', status: '进行中', value: '68 款' },
      { id: 'CH-302', title: '淘宝企业店', subtitle: '等待完成店铺授权', status: '待处理', value: '待授权' },
      { id: 'CH-303', title: '深圳南山体验店', subtitle: '门店库存已同步', status: '已完成', value: '32 款' },
    ],
  },
  analytics: {
    icon: BarChart3,
    metrics: [['销售额', '¥12.8万'], ['转化率', '6.4%'], ['待关注', '4']],
    records: [
      { id: 'DATA-101', title: '微信私域渠道', subtitle: '询单 286 · 成交 42', status: '进行中', value: '14.7%' },
      { id: 'DATA-102', title: '平台渠道商渠道', subtitle: '访问 2,840 · 成交 96', status: '已完成', value: '¥68,200' },
      { id: 'DATA-103', title: '库存周转预警', subtitle: '4 个商品高于 45 天', status: '待处理', value: '4 项' },
    ],
  },
  onboarding: {
    icon: Sparkles,
    metrics: [['完成步骤', '3/6'], ['已领权益', '4'], ['距首单', '2 步']],
    records: [
      { id: 'NEW-01', title: '完善经营资料', subtitle: '补充收货与结算信息', status: '已完成', value: '100%' },
      { id: 'NEW-02', title: '选择首批商品', subtitle: '建议先选择 3-5 款', status: '进行中', value: '2/5' },
      { id: 'NEW-03', title: '发布第一条推广内容', subtitle: '可使用 AI 素材模板', status: '待处理', value: '未开始' },
    ],
  },
};

const ROLE_LABELS: Record<WorkspaceRole, string> = {
  agent: '渠道经营端',
  supplier: '供应链经营端',
  platform: '平台运营端',
};

const statusStyle: Record<OperationRecord['status'], string> = {
  待处理: 'bg-amber-50 text-amber-600',
  进行中: 'bg-blue-50 text-blue-600',
  已完成: 'bg-lime-50 text-lime-700',
};

export function MiniRoleOperationsPage({ pageId, role }: { pageId: string; role: WorkspaceRole }) {
  const meta = ROLE_OPERATION_PAGE_META[pageId] || ROLE_OPERATION_PAGE_META.advanced_tools;
  const group = GROUP_DATA[meta.group];
  const GroupIcon = group.icon;
  const [activeStatus, setActiveStatus] = useState<'全部' | OperationRecord['status']>('全部');
  const [query, setQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<OperationRecord | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const records = useMemo(() => group.records.map(record => completedIds.includes(record.id) ? { ...record, status: '已完成' as const } : record), [group.records, completedIds]);
  const filteredRecords = records.filter(record => {
    const matchesStatus = activeStatus === '全部' || record.status === activeStatus;
    const keyword = query.trim().toLowerCase();
    const matchesQuery = !keyword || `${record.title}${record.subtitle}${record.id}`.toLowerCase().includes(keyword);
    return matchesStatus && matchesQuery;
  });

  const finishRecord = (record: OperationRecord) => {
    setCompletedIds(prev => prev.includes(record.id) ? prev : [...prev, record.id]);
    setSelectedRecord(null);
    toast.success(`${record.title}已处理完成`);
  };

  return (
    <div className="flex h-full flex-col bg-[#F5F7F9]">
      <div className="shrink-0 bg-[#CCFF00] px-4 pb-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-black text-black/45">{ROLE_LABELS[role]}</div>
            <h2 className="mt-1 text-[20px] font-black leading-none text-black">{meta.title}</h2>
            <p className="mt-2 text-[10px] font-bold leading-4 text-black/55">{meta.description}</p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-black text-[#CCFF00]">
            <GroupIcon className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {group.metrics.map(([label, value], index) => (
            <div key={label} className={`rounded-lg px-3 py-2 ${index === 0 ? 'bg-black text-white' : 'bg-white/65 text-black'}`}>
              <div className={`text-[9px] font-black ${index === 0 ? 'text-white/55' : 'text-black/45'}`}>{label}</div>
              <div className={`mt-1 truncate text-[15px] font-black ${index === 0 ? 'text-[#CCFF00]' : 'text-black'}`}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="shrink-0 border-b border-gray-100 bg-white px-4 py-3">
        <div className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder={`搜索${meta.title}记录...`} className="h-10 w-full rounded-lg border border-gray-200 bg-[#F7F9FB] pl-9 pr-3 text-[11px] font-bold outline-none focus:border-black" />
          </div>
          <button type="button" onClick={() => setShowCreate(true)} className="flex h-10 shrink-0 items-center gap-1 rounded-lg bg-black px-3 text-[10px] font-black text-[#CCFF00]">
            <Plus className="h-4 w-4" />
            {meta.primaryAction}
          </button>
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
          {(['全部', '待处理', '进行中', '已完成'] as const).map(status => (
            <button key={status} type="button" onClick={() => setActiveStatus(status)} className={`h-8 shrink-0 rounded-lg px-3 text-[10px] font-black ${activeStatus === status ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-500'}`}>
              {status} {status === '全部' ? records.length : records.filter(record => record.status === status).length}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-4 pb-20">
        {filteredRecords.length ? filteredRecords.map(record => (
          <button key={record.id} type="button" onClick={() => setSelectedRecord(record)} className="flex w-full items-center gap-3 rounded-lg border border-gray-100 bg-white p-3 text-left shadow-sm active:bg-gray-50">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F9] text-gray-700">
              {meta.group === 'marketing' ? <FileText className="h-5 w-5" /> : meta.group === 'team' ? <Users className="h-5 w-5" /> : <GroupIcon className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-[12px] font-black text-gray-950">{record.title}</p>
                <span className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-black ${statusStyle[record.status]}`}>{record.status}</span>
              </div>
              <p className="mt-1 truncate text-[9px] font-bold text-gray-400">{record.id} · {record.subtitle}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[11px] font-black text-gray-900">{record.value}</p>
              <ChevronRight className="ml-auto mt-1 h-3.5 w-3.5 text-gray-300" />
            </div>
          </button>
        )) : (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white px-4 py-10 text-center">
            <Search className="mx-auto h-6 w-6 text-gray-300" />
            <p className="mt-2 text-[12px] font-black text-gray-700">没有匹配记录</p>
            <button type="button" onClick={() => { setQuery(''); setActiveStatus('全部'); }} className="mt-3 h-8 rounded-lg bg-black px-3 text-[10px] font-black text-[#CCFF00]">清除筛选</button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {(selectedRecord || showCreate) && (
          <motion.div className="absolute inset-0 z-50 flex items-end bg-black/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setSelectedRecord(null); setShowCreate(false); }}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 300 }} onClick={event => event.stopPropagation()} className="w-full rounded-t-lg bg-white p-4 pb-6 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-[16px] font-black text-gray-950">{selectedRecord ? selectedRecord.title : meta.primaryAction}</h3>
                  <p className="mt-1 text-[10px] font-bold text-gray-400">{selectedRecord ? `${selectedRecord.id} · ${selectedRecord.subtitle}` : `创建新的${meta.title}处理任务`}</p>
                </div>
                <button type="button" aria-label="关闭" onClick={() => { setSelectedRecord(null); setShowCreate(false); }} className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100"><X className="h-4 w-4" /></button>
              </div>

              {selectedRecord ? (
                <>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-[#F7F9FB] p-3"><Clock3 className="h-4 w-4 text-gray-400" /><p className="mt-2 text-[9px] font-black text-gray-400">当前状态</p><p className="mt-1 text-[11px] font-black">{selectedRecord.status}</p></div>
                    <div className="rounded-lg bg-[#F7F9FB] p-3"><BarChart3 className="h-4 w-4 text-gray-400" /><p className="mt-2 text-[9px] font-black text-gray-400">业务数据</p><p className="mt-1 text-[11px] font-black">{selectedRecord.value}</p></div>
                    <div className="rounded-lg bg-[#F7F9FB] p-3"><AlertCircle className="h-4 w-4 text-gray-400" /><p className="mt-2 text-[9px] font-black text-gray-400">负责人</p><p className="mt-1 text-[11px] font-black">当前账号</p></div>
                  </div>
                  <div className="mt-3 rounded-lg bg-lime-50 p-3 text-[10px] font-bold leading-5 text-lime-800">系统已保留处理记录和状态变更，完成后会同步更新工作台待办数量。</div>
                  <div className="mt-4 grid grid-cols-[0.8fr_1.2fr] gap-2">
                    <button type="button" onClick={() => toast.success('协作提醒已发送')} className="h-11 rounded-lg bg-gray-100 text-[11px] font-black text-gray-700"><Send className="mr-1 inline h-4 w-4" />提醒协作</button>
                    <button type="button" disabled={selectedRecord.status === '已完成'} onClick={() => finishRecord(selectedRecord)} className="h-11 rounded-lg bg-black text-[11px] font-black text-[#CCFF00] disabled:bg-gray-100 disabled:text-gray-400"><CheckCircle className="mr-1 inline h-4 w-4" />{selectedRecord.status === '已完成' ? '已处理完成' : '确认处理完成'}</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="mt-4 space-y-3">
                    <label className="block"><span className="text-[10px] font-black text-gray-600">任务名称</span><input defaultValue={`${meta.title}处理任务`} className="mt-1 h-11 w-full rounded-lg border border-gray-200 bg-[#F7F9FB] px-3 text-[11px] font-bold outline-none focus:border-black" /></label>
                    <label className="block"><span className="text-[10px] font-black text-gray-600">执行说明</span><textarea defaultValue={meta.description} className="mt-1 h-20 w-full resize-none rounded-lg border border-gray-200 bg-[#F7F9FB] p-3 text-[11px] font-bold outline-none focus:border-black" /></label>
                  </div>
                  <button type="button" onClick={() => { setShowCreate(false); toast.success(`${meta.primaryAction}已创建`); }} className="mt-4 h-11 w-full rounded-lg bg-black text-[11px] font-black text-[#CCFF00]"><Settings2 className="mr-1 inline h-4 w-4" />确认创建</button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
