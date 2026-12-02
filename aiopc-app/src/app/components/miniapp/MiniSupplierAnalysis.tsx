import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  Bot,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Mic2,
  Play,
  RefreshCw,
  Sparkles,
  Store,
  Video,
  X,
} from 'lucide-react';

type MaterialTab = 'todo' | 'generate' | 'channels' | 'versions';

interface MaterialProduct {
  id: string;
  name: string;
  image: string;
  score: number;
  issue: string;
  missing: string[];
  channel: string;
}

const materialProducts: MaterialProduct[] = [
  {
    id: 'MP001',
    name: '智能温控保温杯 500ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    score: 76,
    issue: '主图完整，缺少详情卖点与短视频口播。',
    missing: ['详情结构', '短视频脚本'],
    channel: '微信小店',
  },
  {
    id: 'MP002',
    name: '无线蓝牙耳机 降噪版',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
    score: 62,
    issue: '素材分偏低，缺少场景图、直播话术和团购笔记。',
    missing: ['场景图', '直播话术', '团购笔记'],
    channel: '抖音/快手',
  },
  {
    id: 'MP003',
    name: '有机花茶礼盒装',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
    score: 58,
    issue: '包装图可用，但宝贝详情缺少功效证明和服务保障。',
    missing: ['宝贝详情', '服务保障'],
    channel: '淘宝/京东',
  },
];

const generationTasks = [
  { title: '商品主图', desc: '白底图、场景图、卖点图', icon: ImageIcon, count: '3 张待生成' },
  { title: '宝贝详情', desc: '详情结构、卖点段落、保障说明', icon: FileText, count: '2 份待补齐' },
  { title: '短视频脚本', desc: '15秒口播、痛点开场、转化结尾', icon: Video, count: '4 条可生成' },
  { title: '直播话术', desc: '讲品节奏、异议处理、限时福利', icon: Mic2, count: '2 套可生成' },
];

const channelVersions = [
  { channel: '微信小店', focus: '私域成交', status: '已适配', progress: 100 },
  { channel: '抖音商城', focus: '短视频转化', status: '待生成脚本', progress: 65 },
  { channel: '快手小店', focus: '信任口碑', status: '缺直播话术', progress: 58 },
  { channel: '淘宝', focus: '搜索货架', status: '缺长图详情', progress: 72 },
  { channel: '京东', focus: '品质背书', status: '待补服务保障', progress: 60 },
];

const materialVersions = [
  { name: '微信小店详情版 v2', product: '智能温控保温杯', status: '已采用', time: '今日 10:20' },
  { name: '抖音短视频脚本 v1', product: '无线蓝牙耳机', status: '待确认', time: '今日 09:45' },
  { name: '团购笔记草稿 v1', product: '有机花茶礼盒', status: '待优化', time: '昨日 18:12' },
];

export default function MiniSupplierAnalysis() {
  const [activeTab, setActiveTab] = useState<MaterialTab>('todo');
  const [selectedProduct, setSelectedProduct] = useState<MaterialProduct | null>(null);

  const tabs: Array<{ id: MaterialTab; label: string }> = [
    { id: 'todo', label: '待优化' },
    { id: 'generate', label: 'AI生成' },
    { id: 'channels', label: '渠道适配' },
    { id: 'versions', label: '版本库' },
  ];

  const applyAiOptimize = (name: string) => {
    toast.success(`已为「${name}」生成素材优化方案`);
    setSelectedProduct(null);
  };

  return (
    <div className="flex h-full flex-col bg-[#F4F6F8]">
      <section className="shrink-0 rounded-b-[30px] bg-[#C8FF00] px-4 pb-5 pt-4 shadow-sm">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[22px] font-black leading-none text-black">素材工场</h1>
            <p className="mt-1 text-[11px] font-bold text-black/45">主图/详情/短视频/直播/团购素材</p>
          </div>
          <button
            type="button"
            onClick={() => toast.success('AI 已开始批量扫描素材问题')}
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-black px-4 text-[12px] font-black text-[#C8FF00] shadow-md"
          >
            <Sparkles className="h-4 w-4" />
            批量优化
          </button>
        </div>

        <div className="mb-3 grid grid-cols-3 gap-2">
          <MetricCard label="待优化" value="12" />
          <MetricCard label="已生成" value="38" />
          <MetricCard label="已采用" value="21" />
        </div>

        <div className="flex gap-2 overflow-x-auto rounded-[18px] bg-black/10 p-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`h-10 shrink-0 rounded-[14px] px-4 text-[12px] font-black transition ${
                activeTab === tab.id ? 'bg-black text-[#C8FF00] shadow-md' : 'text-black/45'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <main className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {activeTab === 'todo' && (
          <>
            <SectionTitle title="待优化商品" desc="按素材缺口优先处理，更容易进入平台选品和上架" />
            {materialProducts.map(product => (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="w-full rounded-[18px] border border-gray-100 bg-white p-3 text-left shadow-sm"
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex gap-3">
                  <img src={product.image} alt={product.name} className="h-20 w-20 shrink-0 rounded-[14px] object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-[15px] font-black leading-tight text-gray-950">{product.name}</h3>
                      <span className="shrink-0 rounded-lg bg-lime-50 px-2 py-1 text-[11px] font-black text-lime-700">{product.score}分</span>
                    </div>
                    <p className="line-clamp-2 text-[10px] font-bold leading-4 text-gray-500">{product.issue}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {product.missing.map(item => (
                        <span key={item} className="rounded-md bg-amber-50 px-1.5 py-1 text-[9px] font-black text-amber-600">
                          缺 {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                  <span className="text-[10px] font-black text-gray-500">优先适配：{product.channel}</span>
                  <span className="flex items-center gap-1 text-[10px] font-black text-black">
                    处理素材
                    <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </motion.button>
            ))}
          </>
        )}

        {activeTab === 'generate' && (
          <>
            <SectionTitle title="AI 生成素材" desc="按商品资料生成不同平台可用素材" />
            <div className="grid grid-cols-2 gap-3">
              {generationTasks.map(task => {
                const Icon = task.icon;
                return (
                  <button
                    key={task.title}
                    type="button"
                    onClick={() => toast.success(`已进入「${task.title}」生成流程`)}
                    className="rounded-[18px] border border-gray-100 bg-white p-3 text-left shadow-sm"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[#C8FF00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-[14px] font-black text-gray-950">{task.title}</h3>
                    <p className="mt-1 min-h-[32px] text-[10px] font-bold leading-4 text-gray-500">{task.desc}</p>
                    <p className="mt-3 rounded-lg bg-lime-50 px-2 py-1 text-[9px] font-black text-lime-700">{task.count}</p>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 'channels' && (
          <>
            <SectionTitle title="渠道适配" desc="同一商品生成不同平台版本，减少重复改素材" />
            <div className="rounded-[18px] border border-gray-100 bg-white p-3 shadow-sm">
              <div className="space-y-3">
                {channelVersions.map(item => (
                  <div key={item.channel} className="rounded-2xl bg-gray-50 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white">
                          <Store className="h-4 w-4 text-gray-800" />
                        </div>
                        <div>
                          <p className="text-[12px] font-black text-gray-950">{item.channel}</p>
                          <p className="text-[9px] font-bold text-gray-400">{item.focus}</p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-white px-2 py-1 text-[9px] font-black text-gray-600">{item.status}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white">
                      <div className="h-full rounded-full bg-[#C8FF00]" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'versions' && (
          <>
            <SectionTitle title="素材版本库" desc="统一管理已生成、待确认和已采用版本" />
            <div className="space-y-2">
              {materialVersions.map(item => (
                <div key={`${item.name}-${item.time}`} className="rounded-[18px] border border-gray-100 bg-white p-3 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-black text-gray-950">{item.name}</p>
                      <p className="mt-1 text-[10px] font-bold text-gray-400">{item.product} · {item.time}</p>
                    </div>
                    <span className={`shrink-0 rounded-lg px-2 py-1 text-[9px] font-black ${
                      item.status === '已采用' ? 'bg-lime-50 text-lime-700' : item.status === '待确认' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => toast.info('已打开预览')}
                      className="h-9 rounded-xl bg-gray-100 text-[10px] font-black text-gray-700"
                    >
                      预览
                    </button>
                    <button
                      type="button"
                      onClick={() => toast.success('已应用到商品素材')}
                      className="h-9 rounded-xl bg-black text-[10px] font-black text-[#C8FF00]"
                    >
                      应用
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-[24px] bg-[#F4F6F8] p-4 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] font-black text-gray-950">素材优化方案</h2>
                  <p className="text-[10px] font-bold text-gray-400">针对单个商品生成素材补齐建议</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭素材优化方案"
                  onClick={() => setSelectedProduct(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white"
                >
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </div>

              <div className="rounded-[18px] bg-white p-3">
                <div className="mb-3 flex gap-3">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="h-16 w-16 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-black leading-tight text-gray-950">{selectedProduct.name}</p>
                    <p className="mt-1 text-[10px] font-bold text-gray-500">{selectedProduct.issue}</p>
                  </div>
                  <span className="h-fit rounded-lg bg-lime-50 px-2 py-1 text-[10px] font-black text-lime-700">{selectedProduct.score}分</span>
                </div>

                <div className="space-y-2">
                  {[
                    { icon: ImageIcon, title: '补主图/场景图', desc: '生成 1:1 主图、生活场景图和卖点图' },
                    { icon: FileText, title: '补宝贝详情', desc: '按平台要求生成详情结构和服务保障' },
                    { icon: Play, title: '补短视频脚本', desc: '生成痛点开场、卖点口播和转化结尾' },
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-center gap-2 rounded-xl bg-gray-50 p-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white">
                          <Icon className="h-4 w-4 text-gray-800" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-black text-gray-900">{item.title}</p>
                          <p className="truncate text-[9px] font-bold text-gray-400">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 grid grid-cols-[1fr_1.2fr] gap-2">
                  <button
                    type="button"
                    onClick={() => toast.info('已打开人工编辑')}
                    className="h-10 rounded-xl bg-gray-100 text-[10px] font-black text-gray-700"
                  >
                    人工编辑
                  </button>
                  <button
                    type="button"
                    onClick={() => applyAiOptimize(selectedProduct.name)}
                    className="flex h-10 items-center justify-center gap-1 rounded-xl bg-black text-[10px] font-black text-[#C8FF00]"
                  >
                    <Bot className="h-4 w-4" />
                    AI 一键优化
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/55 p-3 shadow-sm">
      <p className="text-[20px] font-black leading-none text-black">{value}</p>
      <p className="mt-1 text-[10px] font-black text-black/45">{label}</p>
    </div>
  );
}

function SectionTitle({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <h2 className="text-[18px] font-black text-gray-950">{title}</h2>
        <p className="mt-0.5 text-[10px] font-bold text-gray-400">{desc}</p>
      </div>
      <button
        type="button"
        onClick={() => toast.info('已刷新素材状态')}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm"
      >
        <RefreshCw className="h-4 w-4 text-gray-700" />
      </button>
    </div>
  );
}
