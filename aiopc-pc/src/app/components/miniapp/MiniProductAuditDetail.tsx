import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Bot,
  Building2,
  Check,
  ClipboardCheck,
  CircleDollarSign,
  Eye,
  FileText,
  Image as ImageIcon,
  PackageCheck,
  Save,
  ShieldCheck,
  Sparkles,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MiniProductDetail } from './MiniProductDetail';
import { MiniSelfUpload, type MiniSelfUploadInitialValues } from './MiniSelfUpload';

interface AuditProduct {
  id: string;
  name: string;
  supplier: string;
  supplierId: string;
  category: string;
  price: number;
  cost: number;
  image: string;
  description: string;
  submitDate: string;
  status: 'pending' | 'approved' | 'rejected';
  aiScore: number;
  marketPotential: number;
  complianceScore: number;
  qualityScore: number;
  aiRecommendation: 'approve' | 'review' | 'reject';
  aiReason: string;
  stock: number;
  presaleStock: number;
  supplierAvatar?: string;
  supplierWechat?: string;
  productType?: string;
  tags?: string[];
  supplyMethod?: string;
  brand?: string;
  barcode?: string;
  specs?: string;
  unit?: string;
  material?: string;
  weight?: string;
  origin?: string;
  spu?: string;
  mainImage?: string;
  mainImages?: string[];
  sceneImage?: string;
  sceneImages?: string[];
  detailImage?: string;
  detailImages?: string[];
  videos?: string[];
  productVideo?: string;
  videoUrl?: string;
}

type AuditEditData = {
  name: string;
  brand: string;
  category: string;
  productType: string;
  barcode: string;
  specs: string;
  unit: string;
  material: string;
  weight: string;
  origin: string;
  description: string;
  cost: string;
  retail: string;
  stock: string;
  presaleStock: string;
  availableMinOrderQty: string;
  availableDeliveryTime: string;
  presaleMinOrderQty: string;
  presaleAvailableDate: string;
  presaleDuration: string;
  presaleDeliveryTime: string;
  shippingType: string;
  supplyModes: string[];
  serviceGuarantees: string[];
  mainAssets: number;
  sceneAssets: number;
  detailAssets: number;
  videoAssets: number;
  marketingMainAssets: number;
  marketingBannerAssets: number;
  marketingConfigured: boolean;
  channelVersions: string[];
  privateOutputCount: number;
  videoScriptCount: number;
  liveScriptCount: number;
  marketingAudience: string;
  marketingScenario: string;
  marketingNotes: string;
};

const auditEditTabs = [
  { id: 'basic', label: '商品基础', icon: FileText },
  { id: 'pricing', label: '策略定价', icon: CircleDollarSign },
  { id: 'fulfillment', label: '供应履约', icon: Truck },
  { id: 'marketing', label: '推广素材', icon: ImageIcon },
] as const;

function AuditEditWorkspace({
  data,
  requiredIssueCount,
  onChange,
  onPreview,
  onApprove,
}: {
  data: AuditEditData;
  requiredIssueCount: number;
  onChange: (next: AuditEditData) => void;
  onPreview: () => void;
  onApprove: () => void;
}) {
  const [activeTab, setActiveTab] = useState<(typeof auditEditTabs)[number]['id']>('basic');
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<'mainAssets' | 'sceneAssets' | 'detailAssets' | 'videoAssets'>('mainAssets');
  const update = (key: keyof AuditEditData, value: string | number) => onChange({ ...data, [key]: value });
  const materialGroups = [
    { key: 'mainAssets' as const, label: '商品主图', required: true, icon: ImageIcon },
    { key: 'sceneAssets' as const, label: '场景图', required: false, icon: ImageIcon },
    { key: 'detailAssets' as const, label: '详情图', required: true, icon: ImageIcon },
    { key: 'videoAssets' as const, label: '商品视频', required: false, icon: PackageCheck },
  ];
  const contentMaterialGroups = materialGroups.filter((group) => group.key !== 'mainAssets');
  const handleMaterialUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileCount = event.target.files?.length || 0;
    if (!fileCount) return;
    const nextCount = Math.min(5, data[uploadTarget] + fileCount);
    update(uploadTarget, nextCount);
    toast.success(`已添加 ${Math.min(fileCount, 5 - data[uploadTarget])} 个素材到当前分类`);
    event.target.value = '';
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F5F7F9]">
      <div className="shrink-0 border-b border-gray-200 bg-white px-4 pb-3 pt-4">
        <div className="flex items-start justify-between gap-3 pr-24">
          <div>
            <p className="text-[10px] font-black text-lime-700">商品审核 / 编辑模式</p>
            <h2 className="mt-0.5 text-[18px] font-black text-gray-950">编辑审核资料</h2>
            <p className="mt-1 text-[10px] font-medium text-gray-400">资料保存后可切换预览，确认后再执行审核</p>
          </div>
          <span className="mt-1 shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">待审核</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1">
          {auditEditTabs.map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex h-10 min-w-0 flex-col items-center justify-center gap-0.5 rounded-md text-[9px] font-black ${active ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}>
                <Icon className="h-3.5 w-3.5" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <input ref={uploadInputRef} type="file" multiple accept="image/*,video/*" onChange={handleMaterialUpload} className="hidden" />
      <div className="min-h-0 flex-1 overflow-y-auto p-3 pb-24 no-scrollbar">
        {activeTab === 'basic' && (
          <div className="space-y-3">
            <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
              <div className="mb-3 flex items-center gap-2"><FileText className="h-4 w-4" /><h3 className="text-[13px] font-black">基础属性</h3></div>
              <div className="grid grid-cols-2 gap-x-3">
                {[
                  ['商品名称', 'name', '输入商品名称'], ['品牌', 'brand', '输入品牌'], ['商品类目', 'category', '选择商品类目'], ['条形码', 'barcode', '扫描或输入条形码'], ['规格型号', 'specs', '如：500ml'], ['计量单位', 'unit', '如：个'], ['材质成分', 'material', '如：304不锈钢'], ['产地/发货地', 'origin', '如：浙江永康'],
                ].map(([label, key, placeholder]) => (
                  <label key={key} className="border-b border-gray-100 py-2.5">
                    <span className="block text-[9px] font-bold text-gray-400">{label}</span>
                    <input value={data[key as keyof AuditEditData] as string} onChange={(event) => update(key as keyof AuditEditData, event.target.value)} placeholder={placeholder} className="mt-1 w-full bg-transparent text-[11px] font-bold text-gray-900 outline-none placeholder:text-gray-300" />
                  </label>
                ))}
              </div>
              <label className="mt-2 block border-t border-gray-100 pt-2.5"><span className="text-[9px] font-bold text-gray-400">商品介绍</span><textarea value={data.description} onChange={(event) => update('description', event.target.value)} className="mt-1 h-20 w-full resize-none bg-transparent text-[11px] font-medium leading-4 text-gray-700 outline-none placeholder:text-gray-300" placeholder="补充商品卖点、使用方式与服务说明" /></label>
            </div>
            <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex items-start justify-between gap-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-md bg-lime-50 text-lime-700"><ImageIcon className="h-4 w-4" /></span><div><h3 className="text-[13px] font-black">商品主体</h3><p className="mt-0.5 text-[9px] font-medium text-gray-400">主图、白底图与包装外观属于基础资料</p></div></div><div className="flex items-center gap-1"><span className="text-[9px] font-black text-gray-500">{data.mainAssets}/5</span><button type="button" aria-label="上传商品主体" title="上传商品主体" onClick={() => { setUploadTarget('mainAssets'); uploadInputRef.current?.click(); }} className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 text-gray-600"><Upload className="h-3.5 w-3.5" /></button></div></div>
              <div className="mt-3 grid grid-cols-5 gap-1.5">{Array.from({ length: 5 }, (_, index) => <span key={index} className={`flex aspect-square items-center justify-center rounded-md border text-[9px] font-black ${index < data.mainAssets ? 'border-lime-300 bg-lime-50 text-lime-700' : 'border-dashed border-gray-200 bg-gray-50 text-gray-400'}`}>{index < data.mainAssets ? <Check className="h-3 w-3" /> : index + 1}</span>)}</div>
              <button type="button" onClick={() => { update('mainAssets', 5); toast.success('已为「商品主体」创建补齐任务'); }} className={`mt-3 h-8 w-full rounded-md text-[10px] font-black ${data.mainAssets >= 5 ? 'border border-gray-200 bg-white text-gray-500' : 'bg-black text-[#CCFF00]'}`}>{data.mainAssets >= 5 ? '主体素材已补齐' : 'AI 补齐主体素材'}</button>
            </div>
          </div>
        )}

        {activeTab === 'assets' && (
          <div className="space-y-3">
            <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex items-start justify-between gap-3"><div><h3 className="text-[13px] font-black">商品内容</h3><p className="mt-1 text-[9px] font-medium text-gray-400">场景、详情与视频素材，每类最多 5 个位置</p></div><span className="rounded bg-[#CCFF00] px-1.5 py-1 text-[8px] font-black">审核必看</span></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {contentMaterialGroups.map((group) => {
                const Icon = group.icon;
                const complete = data[group.key] >= 5;
                return <div key={group.key} className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="flex items-center justify-between gap-1"><div className="flex items-center gap-1.5"><Icon className="h-3.5 w-3.5" /><span className="text-[10px] font-black">{group.label}</span></div><div className="flex items-center gap-1"><span className="text-[9px] font-black text-gray-500">{data[group.key]}/5</span><button type="button" aria-label={`上传${group.label}`} title={`上传${group.label}`} onClick={() => { setUploadTarget(group.key); uploadInputRef.current?.click(); }} className="flex h-5 w-5 items-center justify-center rounded bg-gray-100 text-gray-600"><Upload className="h-3 w-3" /></button></div></div><div className="mt-2 grid grid-cols-5 gap-1">{Array.from({ length: 5 }, (_, index) => <span key={index} className={`flex aspect-square items-center justify-center rounded border text-[8px] font-black ${index < data[group.key] ? 'border-lime-300 bg-lime-50 text-lime-700' : 'border-dashed border-gray-200 bg-gray-50 text-gray-400'}`}>{index < data[group.key] ? <Check className="h-2.5 w-2.5" /> : index + 1}</span>)}</div><button type="button" onClick={() => { update(group.key, 5); toast.success(`已为「${group.label}」创建补齐任务`); }} className={`mt-2 h-7 w-full rounded-md text-[9px] font-black ${complete ? 'border border-gray-200 bg-white text-gray-500' : 'bg-black text-[#CCFF00]'}`}>{complete ? '已补齐' : 'AI 补齐 5 位'}</button></div>;
              })}
            </div>
          </div>
        )}

        {activeTab === 'fulfillment' && (
          <div className="space-y-3"><div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="mb-3 flex items-center gap-2"><CircleDollarSign className="h-4 w-4" /><h3 className="text-[13px] font-black">履约与价格</h3></div><div className="grid grid-cols-2 gap-3">{[['供货成本', 'cost'], ['建议零售价', 'retail'], ['现货库存', 'stock'], ['预售库存', 'presaleStock']].map(([label, key]) => <label key={key} className="rounded-md bg-gray-50 p-2.5"><span className="block text-[9px] font-bold text-gray-400">{label}</span><input inputMode="numeric" value={data[key as keyof AuditEditData] as string} onChange={(event) => update(key as keyof AuditEditData, event.target.value)} className="mt-1 w-full bg-transparent text-[14px] font-black text-gray-950 outline-none" /></label>)}</div></div><div className="rounded-lg border border-lime-200 bg-lime-50 p-3 text-[10px] font-medium leading-4 text-lime-800">当前履约口径为现货优先、24 小时发货。提交审核前请确认库存和供货价格与供应商实际报价一致。</div></div>
        )}

        {activeTab === 'review' && (
          <div className="space-y-3"><div className={`rounded-lg border p-3 ${requiredIssueCount > 0 ? 'border-amber-200 bg-amber-50' : 'border-lime-200 bg-lime-50'}`}><div className="flex items-center gap-2"><ShieldCheck className={`h-4 w-4 ${requiredIssueCount > 0 ? 'text-amber-700' : 'text-lime-700'}`} /><h3 className="text-[13px] font-black">准入资料检查</h3></div><p className="mt-2 text-[10px] font-medium leading-4 text-gray-600">{requiredIssueCount > 0 ? `仍有 ${requiredIssueCount} 项准入资料待补。完善基础资料和详情图后，回到预览确认。` : '准入资料已齐全，可以在预览模式执行审核通过。'}</p></div><div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><h3 className="text-[13px] font-black">审核操作</h3><p className="mt-1 text-[10px] font-medium leading-4 text-gray-400">预览模式用于核对对外展示；编辑模式用于校对资料和创建补齐任务。</p><button type="button" onClick={onPreview} className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-black text-[11px] font-black text-[#CCFF00]"><Eye className="h-3.5 w-3.5" />保存并返回预览</button></div></div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 flex gap-2 border-t border-gray-100 bg-white px-3 pb-7 pt-2.5"><button type="button" onClick={onPreview} className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-gray-100 text-[11px] font-black text-gray-700"><Eye className="h-3.5 w-3.5" />预览</button><button type="button" onClick={onApprove} className="flex h-10 flex-[1.25] items-center justify-center gap-1.5 rounded-full bg-black text-[11px] font-black text-[#CCFF00]"><Save className="h-3.5 w-3.5" />保存并审核</button></div>
    </div>
  );
}

/** 审核编辑复用商品上货的模块、字段和素材结构，仅增加审核结论。 */
function AuditUploadEditWorkspace({
  data,
  requiredIssueCount,
  onChange,
  onPreview,
  onApprove,
}: {
  data: AuditEditData;
  requiredIssueCount: number;
  onChange: (next: AuditEditData) => void;
  onPreview: () => void;
  onApprove: () => void;
}) {
  type AssetKey = 'mainAssets' | 'sceneAssets' | 'detailAssets' | 'videoAssets' | 'marketingMainAssets' | 'marketingBannerAssets';
  const [activeTab, setActiveTab] = useState<(typeof auditEditTabs)[number]['id']>('basic');
  const [activeSupply, setActiveSupply] = useState<'available' | 'presale'>('available');
  const [activeChannel, setActiveChannel] = useState('通用素材');
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<AssetKey>('mainAssets');
  const update = (key: keyof AuditEditData, value: AuditEditData[keyof AuditEditData]) => onChange({ ...data, [key]: value });
  const updateText = (key: keyof AuditEditData, value: string) => update(key, value);
  const profit = Math.max(0, Number(data.retail || 0) - Number(data.cost || 0));
  const margin = Number(data.retail || 0) ? Math.round((profit / Number(data.retail)) * 100) : 0;

  const uploadAssets = (event: React.ChangeEvent<HTMLInputElement>) => {
    const count = event.target.files?.length || 0;
    if (!count) return;
    const next = Math.min(5, data[uploadTarget] + count);
    update(uploadTarget, next);
    toast.success(`已上传 ${Math.min(count, 5 - data[uploadTarget])} 个素材`);
    event.target.value = '';
  };

  const toggleSupply = (mode: 'available' | 'presale') => {
    const next = data.supplyModes.includes(mode)
      ? data.supplyModes.filter((item) => item !== mode)
      : [...data.supplyModes, mode];
    update('supplyModes', next);
    setActiveSupply(mode);
  };

  const toggleGuarantee = (value: string) => {
    const next = data.serviceGuarantees.includes(value)
      ? data.serviceGuarantees.filter((item) => item !== value)
      : [...data.serviceGuarantees, value];
    update('serviceGuarantees', next);
  };

  const AssetGroup = ({
    label,
    description,
    assetKey,
    labels,
    required = false,
    format,
  }: {
    label: string;
    description: string;
    assetKey: AssetKey;
    labels: string[];
    required?: boolean;
    format: 'square' | 'portrait' | 'banner';
  }) => {
    const slotClass = format === 'banner' ? 'w-[176px] aspect-[16/7]' : format === 'portrait' ? 'w-[112px] aspect-[3/4]' : 'w-[116px] aspect-square';
    return (
      <section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-lime-50 text-lime-700"><ImageIcon className="h-4 w-4" /></span>
            <div>
              <div className="flex items-center gap-1.5"><h3 className="text-[13px] font-black text-gray-950">{label}</h3>{required && <span className="rounded bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black text-black">必填</span>}</div>
              <p className="mt-0.5 text-[9px] font-medium text-gray-400">{description}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1"><span className="text-[9px] font-black text-gray-500">{data[assetKey]}/{labels.length}</span><button type="button" onClick={() => { setUploadTarget(assetKey); uploadInputRef.current?.click(); }} className="flex h-7 items-center gap-1 rounded-md border border-gray-200 bg-white px-2 text-[9px] font-black text-gray-700"><Upload className="h-3.5 w-3.5" />上传</button></div>
        </div>
        <div className="mt-3 -mr-3 overflow-hidden"><div className="flex snap-x gap-2 overflow-x-auto pr-3 no-scrollbar">
          {labels.map((slot, index) => {
            const filled = index < data[assetKey];
            return <button key={slot} type="button" onClick={() => { setUploadTarget(assetKey); uploadInputRef.current?.click(); }} className={`relative flex shrink-0 snap-start flex-col items-center justify-center rounded-md border border-dashed text-center ${slotClass} ${filled ? 'border-lime-300 bg-lime-50 text-lime-700' : 'border-gray-200 bg-gray-50 text-gray-400'}`}>
              <span className="absolute right-2 top-2 text-[8px] font-black">{index + 1}/{labels.length}</span>
              {filled ? <Check className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
              <span className="mt-1 px-1 text-[9px] font-black">{filled ? '已上传' : slot}</span>
              {filled && <span className="absolute bottom-1.5 rounded bg-black px-1.5 py-0.5 text-[8px] font-black text-[#CCFF00]">AI优化</span>}
            </button>;
          })}
        </div></div>
        {data[assetKey] < labels.length && <button type="button" onClick={() => { update(assetKey, labels.length); toast.success(`已创建「${label}」AI 补齐任务`); }} className="mt-3 flex h-8 w-full items-center justify-center gap-1 rounded-md bg-black text-[10px] font-black text-[#CCFF00]"><Sparkles className="h-3.5 w-3.5" />AI 补齐素材</button>}
      </section>
    );
  };

  const InputField = ({ label, field, placeholder, numeric = false }: { label: string; field: keyof AuditEditData; placeholder: string; numeric?: boolean }) => (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-bold text-gray-700">{label}</span>
      <input inputMode={numeric ? 'numeric' : undefined} value={data[field] as string} onChange={(event) => updateText(field, event.target.value)} placeholder={placeholder} className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 text-[11px] font-bold text-gray-900 outline-none placeholder:text-gray-400 focus:border-black" />
    </label>
  );

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F5F7F9]">
      <div className="shrink-0 border-b border-gray-200 bg-white px-4 pb-3 pt-4">
        <div className="flex items-start justify-between gap-3 pr-24"><div><p className="text-[10px] font-black text-lime-700">商品审核 / 编辑模式</p><h2 className="mt-0.5 text-[18px] font-black text-gray-950">编辑审核资料</h2><p className="mt-1 text-[10px] font-medium text-gray-400">字段、素材和履约配置与商品上货页保持一致</p></div><span className="mt-1 shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">待审核</span></div>
        <div className="mt-3 grid grid-cols-4 gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1">
          {auditEditTabs.map((tab) => { const Icon = tab.icon; const active = activeTab === tab.id; return <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex h-10 min-w-0 flex-col items-center justify-center gap-0.5 rounded-md text-[8px] font-black ${active ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}><Icon className="h-3.5 w-3.5" /><span className="truncate">{tab.label}</span></button>; })}
        </div>
      </div>

      <input ref={uploadInputRef} type="file" multiple accept="image/*,video/*" onChange={uploadAssets} className="hidden" />
      <div className="min-h-0 flex-1 overflow-y-auto p-3 pb-24 no-scrollbar">
        {activeTab === 'basic' && <div className="space-y-3">
          <AssetGroup label="商品主图" description="800 × 800 px · JPG/PNG · 单张不超过 10 MB" assetKey="mainAssets" labels={['封面主图', '白底展示', '细节展示', '多角度展示', '核心卖点']} required format="square" />
          <section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="mb-3 flex items-center gap-2"><FileText className="h-4 w-4" /><h3 className="text-[13px] font-black">基础属性</h3></div><div className="space-y-3"><InputField label="商品标题" field="name" placeholder="输入商品标题（建议 30 字以内）" /><div className="grid grid-cols-2 gap-3"><InputField label="商品类目" field="category" placeholder="选择商品类目" /><label><span className="mb-1.5 block text-[10px] font-bold text-gray-700">商品类型</span><select value={data.productType} onChange={(event) => updateText('productType', event.target.value)} className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 text-[11px] font-bold text-gray-900 outline-none"><option>普通实物</option><option>组合商品</option><option>虚拟商品</option><option>服务商品</option></select></label></div><div className="grid grid-cols-2 gap-3"><InputField label="品牌" field="brand" placeholder="输入或选择品牌" /><InputField label="商品条形码" field="barcode" placeholder="扫描或输入条形码" /></div><div className="grid grid-cols-2 gap-3"><InputField label="规格型号" field="specs" placeholder="如：500ml" /><InputField label="计量单位" field="unit" placeholder="如：个、件、瓶" /></div><div className="grid grid-cols-2 gap-3"><InputField label="材质成分" field="material" placeholder="如：304 不锈钢" /><InputField label="物流重量" field="weight" placeholder="如：0.38 kg" /></div><InputField label="产地 / 发货地" field="origin" placeholder="如：浙江永康" /><label><span className="mb-1.5 block text-[10px] font-bold text-gray-700">推荐语 / 核心卖点</span><textarea value={data.description} onChange={(event) => updateText('description', event.target.value)} placeholder="填写可用于详情页与营销素材的推荐语、核心卖点..." className="h-20 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-3 text-[11px] font-medium leading-4 text-gray-800 outline-none placeholder:text-gray-400" /></label></div></section>
          <AssetGroup label="商品详情页图" description="详情首屏、卖点、参数、场景与服务保障" assetKey="detailAssets" labels={['详情首屏', '核心卖点', '参数说明', '使用场景', '服务保障']} required format="square" />
        </div>}

        {activeTab === 'pricing' && <div className="space-y-3"><section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-1.5"><CircleDollarSign className="h-4 w-4 text-lime-700" /><h3 className="text-[14px] font-black">平台建议定价</h3></div><p className="mt-1 text-[10px] font-medium text-gray-400">与商品上货页同步计算价格带、毛利与上架参考价</p></div><span className="rounded bg-[#CCFF00] px-1.5 py-1 text-[8px] font-black">AI 推荐</span></div><div className="mt-4 grid grid-cols-3 gap-2"><div><span className="text-[9px] font-bold text-gray-400">建议零售价</span><p className="mt-1 text-[18px] font-black">¥{data.retail || '0'}</p></div><div><span className="text-[9px] font-bold text-gray-400">平台毛利</span><p className="mt-1 text-[18px] font-black">¥{profit}</p></div><div><span className="text-[9px] font-bold text-gray-400">毛利率</span><p className="mt-1 text-[18px] font-black text-lime-700">{margin}%</p></div></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-[#CCFF00]" style={{ width: `${Math.min(margin, 100)}%` }} /></div></section><section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="mb-3 flex items-center justify-between"><h3 className="text-[13px] font-black">价格模型</h3><span className="text-[9px] font-bold text-lime-700">随审核提交</span></div><div className="grid grid-cols-2 gap-3"><InputField label="供货成本" field="cost" placeholder="填写供货成本" numeric /><InputField label="建议零售价" field="retail" placeholder="填写建议零售价" numeric /></div><div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-md bg-gray-50 p-2.5"><p className="text-[9px] font-bold text-gray-400">建议供货价</p><p className="mt-1 text-[15px] font-black">¥{data.cost || '0'}</p></div><div className="rounded-md bg-gray-50 p-2.5"><p className="text-[9px] font-bold text-gray-400">市场价格带</p><p className="mt-1 text-[15px] font-black">¥{data.cost || '0'} - ¥{data.retail || '0'}</p></div></div></section></div>}

        {activeTab === 'fulfillment' && <div className="space-y-3"><section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="flex items-center justify-between"><div><h3 className="text-[14px] font-black">供应履约</h3><p className="mt-1 text-[10px] font-medium text-gray-400">库存、发货、运费与服务保障会同步给推广素材</p></div><span className="rounded bg-gray-100 px-2 py-1 text-[9px] font-black text-gray-500">{data.supplyModes.length ? '待完善' : '未配置'}</span></div><div className="mt-3 grid grid-cols-2 gap-2">{([{ id: 'available' as const, label: '现货可供', description: '审核通过后可立即供货' }, { id: 'presale' as const, label: '预售供货', description: '按预计日期开始供货' }]).map((item) => { const selected = data.supplyModes.includes(item.id); return <button key={item.id} type="button" onClick={() => toggleSupply(item.id)} className={`rounded-lg border p-2.5 text-left ${selected ? 'border-lime-300 bg-lime-50' : 'border-gray-200 bg-white'}`}><div className="flex items-center gap-2"><span className={`flex h-4 w-4 items-center justify-center rounded-sm ${selected ? 'bg-black text-white' : 'border border-gray-300'}`}>{selected && <Check className="h-3 w-3" />}</span><span className="text-[11px] font-black">{item.label}</span></div><p className="mt-1 pl-6 text-[9px] font-medium text-gray-400">{item.description}</p></button>; })}</div></section><section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><div className="grid grid-cols-2 gap-1 rounded-lg bg-gray-50 p-1"><button type="button" onClick={() => setActiveSupply('available')} className={`h-9 rounded-md text-[10px] font-black ${activeSupply === 'available' ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}>现货配置</button><button type="button" onClick={() => setActiveSupply('presale')} className={`h-9 rounded-md text-[10px] font-black ${activeSupply === 'presale' ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}>预售配置</button></div>{activeSupply === 'available' ? <div className="mt-3 space-y-3"><div className="grid grid-cols-2 gap-3"><InputField label="现货库存" field="stock" placeholder="填写可立即发货的库存" numeric /><InputField label="现货起订量" field="availableMinOrderQty" placeholder="如：1" numeric /></div><InputField label="发货时效" field="availableDeliveryTime" placeholder="如：24 小时" /></div> : <div className="mt-3 space-y-3"><InputField label="预计可供货日期" field="presaleAvailableDate" placeholder="年 / 月 / 日" /><div className="grid grid-cols-2 gap-3"><InputField label="预售时长" field="presaleDuration" placeholder="如：15 天" /><InputField label="预售库存" field="presaleStock" placeholder="填写预计可供数量" numeric /></div><div className="grid grid-cols-2 gap-3"><InputField label="预售起订量" field="presaleMinOrderQty" placeholder="如：1" numeric /><InputField label="可供后发货时效" field="presaleDeliveryTime" placeholder="如：48 小时" /></div></div>}</section><section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><h3 className="text-[13px] font-black">服务保障</h3><div className="mt-3 flex flex-wrap gap-2">{['七天无理由', '极速退款', '运费险'].map((item) => { const selected = data.serviceGuarantees.includes(item); return <button type="button" key={item} onClick={() => toggleGuarantee(item)} className={`flex h-8 items-center gap-1.5 rounded-md border px-2 text-[9px] font-black ${selected ? 'border-lime-300 bg-lime-50 text-lime-800' : 'border-gray-200 bg-white text-gray-500'}`}><span className={`flex h-3.5 w-3.5 items-center justify-center rounded-sm ${selected ? 'bg-black text-white' : 'border border-gray-300'}`}>{selected && <Check className="h-2.5 w-2.5" />}</span>{item}</button>; })}</div><label className="mt-3 block"><span className="mb-1.5 block text-[10px] font-bold text-gray-700">运费设置</span><select value={data.shippingType} onChange={(event) => updateText('shippingType', event.target.value)} className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 text-[11px] font-bold outline-none"><option>全国包邮（默认）</option><option>按地区运费模板</option><option>到付</option></select></label></section></div>}

        {activeTab === 'marketing' && <div className="space-y-3"><div className="flex gap-1 overflow-x-auto rounded-lg border border-gray-200 bg-white p-1 shadow-sm no-scrollbar">{['通用素材', '抖音商城', '快手小店', '微信小店'].map((channel) => <button key={channel} type="button" onClick={() => setActiveChannel(channel)} className={`h-11 min-w-[82px] shrink-0 rounded-md px-2 text-[10px] font-black ${activeChannel === channel ? 'bg-black text-[#CCFF00]' : 'bg-gray-50 text-gray-500'}`}>{channel}<span className="mt-0.5 block text-[8px] opacity-70">{channel === '通用素材' ? '统一管理' : '待适配'}</span></button>)}</div>{activeChannel === '通用素材' ? <><AssetGroup label="场景图" description="真实使用场景、人群与氛围表达" assetKey="sceneAssets" labels={['生活场景', '人群使用', '功能场景', '对比展示', '转化场景']} format="square" /><AssetGroup label="商品视频" description="功能演示、开箱、口播与短视频素材" assetKey="videoAssets" labels={['主视频', '功能演示', '使用教程', '开箱素材', '短视频封面']} format="square" /><AssetGroup label="营销主图" description="投放、种草与活动主视觉" assetKey="marketingMainAssets" labels={['利益点主图', '场景转化图', '活动氛围图']} format="portrait" /><AssetGroup label="营销 Banner" description="渠道横幅、利益点与活动头图" assetKey="marketingBannerAssets" labels={['品牌横幅', '利益点横幅', '活动横幅']} format="banner" /></> : <section className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm"><h3 className="text-[13px] font-black">{activeChannel}素材适配</h3><p className="mt-1 text-[10px] font-medium leading-4 text-gray-400">从通用素材继承图片、价格和履约信息，按渠道生成可上架内容。</p><button type="button" onClick={() => toast.success(`${activeChannel} 素材版本已创建`)} className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-black text-[10px] font-black text-[#CCFF00]"><Sparkles className="h-3.5 w-3.5" />AI 生成渠道版本</button></section>}</div>}

      </div>
      <div className="absolute bottom-0 left-0 right-0 z-20 flex gap-2 border-t border-gray-100 bg-white px-3 pb-7 pt-2.5"><button type="button" onClick={onPreview} className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-gray-100 text-[11px] font-black text-gray-700"><Eye className="h-3.5 w-3.5" />预览</button><button type="button" onClick={onApprove} className="flex h-10 flex-[1.25] items-center justify-center gap-1.5 rounded-full bg-black text-[11px] font-black text-[#CCFF00]"><Save className="h-3.5 w-3.5" />保存并审核</button></div>
    </div>
  );
}

interface MiniProductAuditDetailProps {
  onBack: () => void;
  productData?: AuditProduct;
  onApproved?: (product: AuditProduct) => void;
  onBlacklisted?: (product: AuditProduct) => void;
}

type ReviewAction = 'supplement' | 'reject' | 'blacklist';
type AssetAssistantAction = 'optimize' | 'create';

const supplementTargets = ['基础属性', '商品主图', '宝贝详情', '营销素材', '渠道素材', '场景实拍', '商品视频'];
const returnReasonPresets = ['商品主图', '宝贝详情', '规格与价格', '履约与库存', '授权资料'];

const defaultProduct: AuditProduct = {
  id: 'P001',
  name: '智能温控保温杯 500ml 显示温度',
  supplier: '王大山优质供应商',
  supplierId: 'S001',
  category: '日用品 / 杯具',
  price: 199,
  cost: 89,
  image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  // Demo materials keep the preview state visible until real uploaded assets are connected.
  mainImages: [
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&h=1000&fit=crop&crop=entropy',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&h=1000&fit=crop&crop=top',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&h=1000&fit=crop&crop=bottom',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&h=1000&fit=crop&crop=left',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&h=1000&fit=crop&crop=right',
  ],
  description: '食品级不锈钢内胆，触控温度显示，支持一件代发并提供售后保障。',
  submitDate: '2024-01-15',
  status: 'pending',
  aiScore: 92,
  marketPotential: 88,
  complianceScore: 95,
  qualityScore: 90,
  aiRecommendation: 'approve',
  aiReason: '资料完整度较高，价格与市场区间合理；营销场景素材仍需补充。',
  stock: 500,
  presaleStock: 200,
  supplierWechat: 'wangdashan_2024',
  productType: '普通实物',
  tags: ['一件代发', '批采'],
  supplyMethod: '供应商供货',
  brand: 'LOCAL',
  barcode: '6901234567890',
  specs: '500ml',
  unit: '个',
  material: '304不锈钢',
  weight: '0.38',
  origin: '浙江永康',
  spu: 'LOCAL001',
};

const tabs = [
  { id: 'basic', label: '商品详情', icon: FileText, state: 'done' },
  { id: 'assets', label: '推广素材', icon: ImageIcon, state: 'issue' },
  { id: 'fulfillment', label: '履约信息', icon: Truck, state: 'done' },
  { id: 'pricing', label: '价格合规', icon: CircleDollarSign, state: 'done' },
] as const;

function ReviewSection({
  title,
  subtitle,
  status = '通过',
  children,
}: {
  title: string;
  subtitle?: string;
  status?: '通过' | '待补充' | '待复核';
  children: React.ReactNode;
}) {
  const issue = status !== '通过';
  return (
    <section className="border-b border-gray-200 bg-white px-4 py-4 last:border-b-0">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-black text-gray-950">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[10px] font-medium text-gray-400">{subtitle}</p>}
        </div>
        <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-black ${
          issue ? 'bg-amber-50 text-amber-700' : 'bg-lime-50 text-lime-700'
        }`}>
          {status}
        </span>
      </div>
      {children}
    </section>
  );
}

function AuditIssueBadge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">{children}</span>;
}

function ReadonlyField({ label, value, full = false }: { label: string; value?: string; full?: boolean }) {
  return (
    <div className={`min-w-0 border-b border-gray-100 py-2.5 ${full ? 'col-span-2' : ''}`}>
      <div className="text-[10px] font-bold text-gray-400">{label}</div>
      <div className="mt-1 break-words text-[12px] font-bold leading-4 text-gray-900">{value || '-'}</div>
    </div>
  );
}

function LegacyMiniProductAuditDetail({ onBack, productData, onApproved }: MiniProductAuditDetailProps) {
  const product = productData || defaultProduct;
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]['id']>('basic');
  const [reviewAction, setReviewAction] = useState<ReviewAction | null>(null);
  const [reviewReason, setReviewReason] = useState('');
  const [selectedSupplementTargets, setSelectedSupplementTargets] = useState<string[]>([]);
  const [selectedReturnReasons, setSelectedReturnReasons] = useState<string[]>([]);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [assetScope, setAssetScope] = useState<'all' | 'general' | 'channel'>('all');
  const [assetAssistant, setAssetAssistant] = useState<{ action: AssetAssistantAction; target: string; channelId?: string } | null>(null);
  const [assetPrompt, setAssetPrompt] = useState('');

  const profit = product.price - product.cost;
  const profitMargin = useMemo(
    () => (product.price ? ((profit / product.price) * 100).toFixed(1) : '0.0'),
    [product.price, profit],
  );
  const missingBasicFields = [product.category, product.productType, product.barcode, product.specs, product.unit, product.origin]
    .filter((value) => !value || value === '-');
  const hasBasicIssue = missingBasicFields.length > 0;
  const missingPrimaryImageCount = 2;
  const missingDetailCount = 1;
  const missingAssetCount = 2;
  const hasRequiredBasicIssue = hasBasicIssue || missingPrimaryImageCount > 0 || missingDetailCount > 0;
  const issueCount = (hasRequiredBasicIssue ? 1 : 0) + (missingAssetCount > 0 ? 1 : 0);
  const reviewTabs = tabs.map((tab) => ({
    ...tab,
    state: tab.id === 'basic' && hasRequiredBasicIssue
      ? 'issue'
      : tab.id === 'assets' && missingAssetCount > 0
        ? 'issue'
        : 'done',
  }));

  const submitReviewAction = () => {
    if (reviewAction === 'supplement' && selectedSupplementTargets.length === 0) {
      toast.error('请选择需要补充的模块');
      return;
    }
    if (!reviewReason.trim()) {
      toast.error(reviewAction === 'supplement' ? '请填写需要补充的内容' : '请填写驳回原因');
      return;
    }
    toast.success(reviewAction === 'supplement' ? '已通知供应商补充资料' : '商品已驳回');
    setReviewAction(null);
    setReviewReason('');
    setSelectedSupplementTargets([]);
    setTimeout(onBack, 800);
  };

  const approve = () => {
    if (hasRequiredBasicIssue) {
      setSelectedSupplementTargets(hasBasicIssue ? ['基础属性'] : missingPrimaryImageCount > 0 ? ['商品主图'] : ['宝贝详情']);
      setReviewAction('supplement');
      toast.error('基础信息或宝贝详情未齐全，请补充后再通过审核');
      return;
    }
    setShowApproveConfirm(true);
  };

  const confirmApprove = () => {
    toast.success('商品审核通过，已进入供品中心');
    onApproved?.({ ...product, status: 'approved' });
    if (!onApproved) setTimeout(onBack, 800);
  };

  const runAssetAssistant = () => {
    if (!assetAssistant) return;
    if (assetAssistant.action === 'create' && assetAssistant.channelId) {
      setEditData((current) => ({
        ...current,
        marketingConfigured: true,
        channelVersions: Array.from(new Set([...current.channelVersions, assetAssistant.channelId!])),
      }));
    }
    toast.success(assetAssistant.action === 'create' ? `${assetAssistant.target} 已提交 AI 制作` : `${assetAssistant.target} 已提交 AI 优化`);
    setAssetAssistant(null);
    setAssetPrompt('');
  };

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[#F5F7F9]">
      <div className="min-h-0 flex-1 overflow-y-auto pb-3 no-scrollbar">
        <div className="relative aspect-square overflow-hidden bg-white">
          <ImageWithFallback src={product.image} alt={product.name} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/35 via-white/10 to-transparent" />
          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            <span className="rounded bg-black/80 px-2 py-1 text-[9px] font-black text-[#CCFF00]">{product.id}</span>
            <span className="rounded bg-white/90 px-2 py-1 text-[9px] font-black text-gray-700">待审核</span>
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-[#CCFF00]/20 bg-black/80 px-3 py-1.5 text-[#CCFF00] shadow-lg">
            <Bot className="h-3.5 w-3.5" />
            <span className="text-[10px] font-black">准入 {product.aiScore}</span>
          </div>
        </div>

        <div className="relative z-10 -mt-3 rounded-t-[20px] bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-[19px] font-black leading-tight text-gray-950">{product.name}</h2>
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[8px] font-bold text-gray-700">{product.productType || '普通实物'}</span>
                  <span className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[8px] font-bold text-gray-700">{product.supplyMethod || '供应商供货'}</span>
                </div>
              </div>
              {issueCount > 0 && <AuditIssueBadge>{issueCount} 项待补</AuditIssueBadge>}
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
              <Building2 className="h-3 w-3" />
              <span className="truncate">{product.supplier}</span>
              <span className="text-gray-300">·</span>
              <span>提交于 {product.submitDate}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 border-t border-gray-100 pt-3">
              {[
                ['供货价', `¥${product.cost}`],
                ['建议价', `¥${product.price}`],
                ['毛利率', `${profitMargin}%`],
              ].map(([label, value]) => (
                <div key={label} className="border-r border-gray-100 px-2 first:pl-0 last:border-r-0">
                  <div className="text-[8px] font-bold text-gray-400">{label}</div>
                  <div className="mt-0.5 text-[13px] font-black text-gray-950">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="flex items-center justify-between rounded-md border border-gray-100 bg-gray-50 px-2.5 py-2 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-medium text-gray-500">现货库存</span>
                  <span className="text-[13px] font-black leading-none text-gray-950">{product.stock}</span>
                </div>
                <span className="rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">48H 发货</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-dashed border-gray-300 bg-white px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-medium text-gray-500">预售库存</span>
                  <span className="text-[13px] font-black leading-none text-gray-950">{product.presaleStock}</span>
                </div>
                <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[8px] font-bold text-gray-500">3-7 天</span>
              </div>
            </div>
            <div className="mt-2 rounded-md border border-gray-100 bg-gray-50/70 p-2.5">
              <div className="mb-2 text-[10px] font-black text-gray-900">资料核验概览</div>
              <div className="grid grid-cols-4 divide-x divide-gray-200/70">
                {[
                  ['图册', '3/5', '待补'],
                  ['资料', hasBasicIssue ? '待补' : '齐全', hasBasicIssue ? '待补' : '通过'],
                  ['详情', '1 项', '待补'],
                  ['素材', '2 项', '待补'],
                ].map(([label, value, state]) => (
                  <div key={label} className="flex flex-col items-center gap-1 px-1 text-center">
                    <span className="text-[8px] font-bold text-gray-400">{label}</span>
                    <span className="text-[11px] font-black text-gray-950">{value}</span>
                    <span className={`text-[8px] font-black ${state === '通过' ? 'text-lime-700' : 'text-amber-700'}`}>{state}</span>
                  </div>
                ))}
              </div>
            </div>
        </div>

        <div className="mx-4 mb-4 rounded-xl bg-black p-3.5 text-white shadow-lg">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CCFF00] text-black"><Bot className="h-3.5 w-3.5" /></div>
              <span className="text-[12px] font-black">审核结果</span>
            </div>
            <button type="button" onClick={() => setActiveTab(hasRequiredBasicIssue ? 'basic' : 'assets')} className="text-[9px] font-black text-[#CCFF00]">查看待处理</button>
          </div>
          <p className="mt-2 text-[10px] font-medium leading-4 text-gray-300">{product.aiReason}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ['商品资料', hasRequiredBasicIssue ? '待补' : '通过', 'basic'],
              ['推广素材', missingAssetCount ? '待补' : '通过', 'assets'],
              ['履约价格', '通过', 'pricing'],
            ].map(([label, state, tab]) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className="rounded-md bg-white/10 px-2 py-2 text-left"
              >
                <div className="text-[8px] font-bold text-gray-400">{label}</div>
                <div className={`mt-1 text-[10px] font-black ${state === '通过' ? 'text-[#CCFF00]' : 'text-amber-300'}`}>{state}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 border-y border-gray-100 bg-white">
          <div className="flex px-2">
            {reviewTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-1 py-3 text-[10px] font-black ${active ? 'text-gray-950' : 'text-gray-400'}`}
                >
                  {tab.label}
                  {active && <span className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-[#CCFF00]" />}
                  {tab.state === 'issue' && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400" />}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'basic' && (
            <motion.div key="basic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ReviewSection title="商品图册" status={missingPrimaryImageCount ? '待补充' : '通过'}>
                <div className="grid grid-cols-5 gap-2">
                  {['主图', '背面', '侧面', '细节', '包装'].map((label, index) => (
                    <div key={label} className="relative aspect-square overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                      {index < 3 ? (
                        <ImageWithFallback src={product.image} alt={label} className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center text-gray-300">
                          <ImageIcon className="h-4 w-4" />
                          <span className="mt-1 text-[8px]">缺失</span>
                        </div>
                      )}
                      <span className="absolute bottom-0 left-0 right-0 bg-black/70 py-0.5 text-center text-[8px] font-bold text-white">{label}</span>
                    </div>
                  ))}
                </div>
                {missingPrimaryImageCount > 0 && (
                  <div className="mt-2 flex items-center justify-between rounded-md bg-amber-50 px-3 py-2">
                    <span className="text-[10px] font-bold text-amber-800">细节图、包装图待补</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSupplementTargets(['商品主图']);
                        setReviewAction('supplement');
                      }}
                      className="text-[10px] font-black text-amber-700"
                    >
                      要求补充
                    </button>
                  </div>
                )}
              </ReviewSection>

              <ReviewSection title="基础资料" status={hasBasicIssue ? '待补充' : '通过'}>
                <div className="grid grid-cols-2 gap-x-4">
                  <ReadonlyField label="商品标题" value={product.name} full />
                  <ReadonlyField label="商品类目" value={product.category} />
                  <ReadonlyField label="商品类型" value={product.productType} />
                  <ReadonlyField label="品牌" value={product.brand} />
                  <ReadonlyField label="商品条码" value={product.barcode} />
                  <ReadonlyField label="规格型号" value={product.specs} />
                  <ReadonlyField label="计量单位" value={product.unit} />
                  <ReadonlyField label="材质成分" value={product.material} />
                  <ReadonlyField label="重量" value={`${product.weight || '-'} kg`} />
                  <ReadonlyField label="产地 / 发货地" value={product.origin} />
                  <ReadonlyField label="SPU编码" value={product.spu} />
                  <ReadonlyField label="商品描述" value={product.description} full />
                </div>
              </ReviewSection>

              <ReviewSection title="宝贝详情" status={missingDetailCount ? '待补充' : '通过'}>
                <div className="flex items-start gap-3 rounded-md bg-gray-50 p-3">
                  <ImageWithFallback src={product.image} alt={`${product.name}详情预览`} className="h-20 w-16 shrink-0 rounded border border-gray-200 bg-white object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-black text-gray-900">{product.name}</div>
                    <p className="mt-1 line-clamp-3 text-[10px] font-medium leading-4 text-gray-500">{product.description || '暂未填写商品详情说明'}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <span className="rounded bg-white px-1.5 py-1 text-[8px] font-bold text-lime-700">商品介绍</span>
                      <span className="rounded bg-white px-1.5 py-1 text-[8px] font-bold text-lime-700">规格参数</span>
                      <AuditIssueBadge>卖点待补</AuditIssueBadge>
                    </div>
                  </div>
                </div>
                <div className="mt-2 divide-y divide-gray-100 rounded-md border border-gray-200 bg-white px-3">
                  {[
                    ['商品介绍', product.description || '暂未填写商品详情说明'],
                    ['核心卖点', '温度显示、食品级材质、支持一件代发'],
                    ['规格参数', `${product.specs || '-'} · ${product.material || '-'} · ${product.weight || '-'} kg`],
                    ['服务说明', '发货与售后规则以履约信息审核结论为准'],
                  ].map(([title, content]) => (
                    <div key={title} className="py-2.5">
                      <div className="text-[10px] font-black text-gray-900">{title}</div>
                      <div className="mt-1 text-[10px] font-medium leading-4 text-gray-500">{content}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-md bg-amber-50 px-3 py-2">
                  <span className="text-[10px] font-bold text-amber-800">核心卖点缺少佐证素材</span>
                  <button type="button" onClick={() => { setSelectedSupplementTargets(['宝贝详情']); setReviewAction('supplement'); }} className="text-[10px] font-black text-amber-700">要求补充</button>
                </div>
              </ReviewSection>
            </motion.div>
          )}

          {activeTab === 'assets' && (
            <motion.div key="assets" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ReviewSection title="推广素材" subtitle="通用营销与渠道适配素材" status="待补充">
                <div className="flex items-center gap-2">
                  <div className="grid flex-1 grid-cols-3 rounded-md bg-gray-100 p-1">
                    {[
                      ['all', '全部'],
                      ['general', '通用推广'],
                      ['channel', '渠道专属'],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setAssetScope(id as typeof assetScope)}
                        className={`h-8 rounded text-[9px] font-black ${assetScope === id ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setAssetAssistant({ action: 'optimize', target: '当前推广素材' })} className="flex h-10 shrink-0 items-center gap-1 rounded-md border border-gray-200 bg-white px-2.5 text-[9px] font-black text-gray-800">
                    <Sparkles className="h-3.5 w-3.5 text-lime-700" /> AI优化
                  </button>
                </div>

                {(assetScope === 'all' || assetScope === 'general') && (
                  <div className="mt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-[11px] font-black text-gray-900">通用推广素材</div>
                      <span className="text-[9px] font-bold text-gray-400">3 项可用 · 2 项待补</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {['营销主图', '活动海报', '卖点长图'].map((label) => (
                        <div key={label} className="relative aspect-[4/3] overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                          <ImageWithFallback src={product.image} alt={label} className="h-full w-full object-cover" />
                          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-black/75 px-1.5 py-1">
                            <span className="text-[8px] font-bold text-white">{label}</span>
                            <button type="button" onClick={() => setAssetAssistant({ action: 'optimize', target: label })} className="text-[8px] font-black text-[#CCFF00]">AI优化</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        ['场景实拍', '建议补充 3 张', '待补充'],
                        ['短视频 / 直播脚本', '演示与带货话术', '待补充'],
                      ].map(([title, subtitle, status]) => (
                        <button key={title} type="button" onClick={() => setAssetAssistant({ action: 'create', target: title })} className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-left">
                          <div className="min-w-0">
                            <div className="truncate text-[9px] font-black text-gray-800">{title}</div>
                            <div className="mt-0.5 truncate text-[8px] font-medium text-gray-500">{subtitle}</div>
                          </div>
                          <span className="shrink-0 text-[8px] font-black text-amber-700">AI制作</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(assetScope === 'all' || assetScope === 'channel') && (
                  <div className="mt-3 border-t border-gray-100 pt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-[11px] font-black text-gray-900">渠道专属素材</div>
                      <span className="text-[9px] font-bold text-amber-700">3 项待处理</span>
                    </div>
                    <div className="divide-y divide-gray-100 rounded-md border border-gray-200 bg-white px-3">
                      {[
                        ['微信小店', '商品卡图、短标题、卖点摘要', '已适配'],
                        ['抖音 / 快手', '短视频封面、口播脚本、挂车卖点', '待补充'],
                        ['淘宝 / 京东', '详情长图、属性模板、服务承诺', '待复核'],
                        ['快团团 / 群接龙', '团购主图、群话术、团购笔记', '待补充'],
                      ].map(([channel, detail, status]) => (
                        <button key={channel} type="button" onClick={() => setAssetAssistant({ action: status === '已适配' ? 'optimize' : 'create', target: `${channel}素材` })} className="flex w-full items-center justify-between gap-3 py-2.5 text-left">
                          <div className="min-w-0">
                            <div className="text-[10px] font-black text-gray-900">{channel}</div>
                            <div className="mt-0.5 truncate text-[9px] font-medium text-gray-400">{detail}</div>
                          </div>
                          <span className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-black ${status === '已适配' ? 'bg-lime-100 text-lime-700' : status === '待复核' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{status === '已适配' ? 'AI优化' : 'AI制作'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </ReviewSection>
            </motion.div>
          )}

          {activeTab === 'fulfillment' && (
            <motion.div key="fulfillment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ReviewSection title="供货主体" subtitle={`供应商编号 ${product.supplierId}`}>
                <div className="flex items-center justify-between rounded-md bg-gray-50 px-3 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-[#CCFF00]">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-black">{product.supplier}</div>
                      <div className="text-[9px] font-medium text-gray-400">联系方式 {product.supplierWechat || '-'}</div>
                    </div>
                  </div>
                  <span className="rounded-md bg-lime-100 px-2 py-1 text-[9px] font-black text-lime-700">资质已核验</span>
                </div>
              </ReviewSection>
              <ReviewSection title="供货与库存" subtitle="核验可售库存、供货方式和发货能力">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    ['货源来源', product.supplyMethod || '供应商供货'],
                    ['履约方式', product.tags?.includes('一件代发') ? '一件代发' : '批量采购'],
                    ['现货库存', `${product.stock} 件`],
                    ['预售库存', `${product.presaleStock} 件`],
                    ['发货时效', '48小时内'],
                    ['售后规则', '7天无理由'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-md bg-gray-50 p-3">
                      <div className="text-[9px] font-bold text-gray-400">{label}</div>
                      <div className="mt-1 text-[12px] font-black text-gray-900">{value}</div>
                    </div>
                  ))}
                </div>
              </ReviewSection>
              <ReviewSection title="履约核验" subtitle="准入审核仅确认能力，不修改平台履约策略">
                <div className="space-y-2">
                  {['库存证明有效', '发货地址完整', '售后联系人有效'].map((label) => (
                    <div key={label} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-0">
                      <span className="text-[11px] font-bold text-gray-700">{label}</span>
                      <span className="flex items-center gap-1 text-[10px] font-black text-lime-700"><Check className="h-3 w-3" /> 已核验</span>
                    </div>
                  ))}
                </div>
              </ReviewSection>
            </motion.div>
          )}

          {activeTab === 'pricing' && (
            <motion.div key="pricing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ReviewSection title="价格信息" subtitle="仅审核供货价与建议售价，最终售价在上架配置中确定">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['供货价', `¥${product.cost}`],
                    ['建议售价', `¥${product.price}`],
                    ['毛利空间', `¥${profit}`],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-md border border-gray-200 bg-gray-50 p-3">
                      <div className="text-[9px] font-bold text-gray-400">{label}</div>
                      <div className="mt-1 text-[16px] font-black text-gray-950">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-md bg-lime-50 px-3 py-2">
                  <span className="text-[10px] font-bold text-lime-800">预估毛利率</span>
                  <span className="text-[13px] font-black text-lime-700">{profitMargin}%</span>
                </div>
              </ReviewSection>

              <ReviewSection title="AI准入评估" subtitle="评估结果仅作为人工审核参考">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['市场潜力', product.marketPotential],
                    ['合规评分', product.complianceScore],
                    ['质量评分', product.qualityScore],
                  ].map(([label, value]) => (
                    <div key={label} className="text-center">
                      <div className="text-[18px] font-black text-gray-950">{value}</div>
                      <div className="mt-0.5 text-[9px] font-bold text-gray-400">{label}</div>
                    </div>
                  ))}
                </div>
              </ReviewSection>

              <ReviewSection title="审核边界" subtitle="营销定价、佣金和分润不在商品准入阶段设置">
                <div className="flex items-center gap-2 rounded-md bg-gray-50 p-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-lime-700" />
                  <p className="text-[10px] font-medium leading-4 text-gray-600">审核通过后进入供品中心；平台选品、采购决策及上架配置沿后续流程完成。</p>
                </div>
              </ReviewSection>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid shrink-0 grid-cols-[1fr_1fr_1.35fr] gap-2 border-t border-gray-200 bg-white pb-4 pl-3 pr-[62px] pt-3">
        <button type="button" onClick={() => setReviewAction('supplement')} className="h-11 rounded-md bg-gray-100 text-[11px] font-black text-gray-700">
          要求补充
        </button>
        <button type="button" onClick={() => setReviewAction('reject')} className="h-11 rounded-md border border-red-200 bg-red-50 text-[11px] font-black text-red-600">
          驳回
        </button>
        <button type="button" onClick={approve} className="flex h-11 items-center justify-center gap-1.5 rounded-md bg-black text-[11px] font-black text-[#CCFF00]">
          <PackageCheck className="h-4 w-4" /> 审核通过
        </button>
      </div>

      <AnimatePresence>
        {showApproveConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-end bg-black/55"
            onClick={() => setShowApproveConfirm(false)}
          >
            <motion.div
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              exit={{ y: 80 }}
              className="w-full rounded-t-lg bg-white p-4 pb-6"
              onClick={(event) => event.stopPropagation()}
            >
              <h3 className="text-[16px] font-black">确认通过商品审核？</h3>
              <p className="mt-2 text-[11px] font-medium leading-5 text-gray-500">商品将进入供品中心，作为平台正式选品前的候选供品。{issueCount ? `当前 ${issueCount} 项待补内容会一并带入，后续选品前仍可追踪。` : '资料已满足当前准入条件。'}</p>
              {issueCount > 0 && (
                <div className="mt-3 rounded-md bg-amber-50 px-3 py-2 text-[10px] font-bold leading-4 text-amber-800">
                  准入规则：基础属性、商品主图与宝贝详情必须齐全；推广素材与渠道素材可带待补项进入供品中心，但平台正式选品前需继续处理。
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setShowApproveConfirm(false)} className="h-11 flex-1 rounded-md bg-gray-100 text-[12px] font-black text-gray-700">取消</button>
                <button type="button" onClick={confirmApprove} className="h-11 flex-[1.35] rounded-md bg-black text-[12px] font-black text-[#CCFF00]">{issueCount ? '带待补项进入供品中心' : '确认进入供品中心'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {reviewAction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-end bg-black/55"
            onClick={() => { setReviewAction(null); setSelectedSupplementTargets([]); }}
          >
            <motion.div
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              exit={{ y: 80 }}
              className="w-full rounded-t-lg bg-white p-4 pb-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-[16px] font-black">{reviewAction === 'supplement' ? '要求补充资料' : '驳回商品'}</h3>
                  <p className="mt-1 text-[10px] font-medium text-gray-400">审核意见将同步给供应商</p>
                </div>
                <button type="button" onClick={() => { setReviewAction(null); setSelectedSupplementTargets([]); }} className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-100">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {reviewAction === 'supplement' && (
                <div className="mb-3">
                  <div className="mb-2 text-[10px] font-black text-gray-700">需要补充的模块</div>
                  <div className="flex flex-wrap gap-2">
                    {supplementTargets.map((target) => {
                      const selected = selectedSupplementTargets.includes(target);
                      return (
                        <button
                          key={target}
                          type="button"
                          onClick={() => setSelectedSupplementTargets((current) => selected ? current.filter((item) => item !== target) : [...current, target])}
                          className={`h-8 rounded-md border px-2.5 text-[10px] font-black ${selected ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-500'}`}
                        >
                          {target}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              <textarea
                value={reviewReason}
                onChange={(event) => setReviewReason(event.target.value)}
                className="h-24 w-full resize-none rounded-md border border-gray-200 bg-gray-50 p-3 text-[12px] outline-none focus:border-black"
                placeholder={reviewAction === 'supplement' ? '请说明缺失内容，例如：补充3张场景实拍和1条功能演示视频' : '请填写驳回原因'}
              />
              <button type="button" onClick={submitReviewAction} className="mt-3 h-11 w-full rounded-md bg-black text-[12px] font-black text-[#CCFF00]">
                确认提交
              </button>
            </motion.div>
          </motion.div>
        )}
        {assetAssistant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-end bg-black/55"
            onClick={() => { setAssetAssistant(null); setAssetPrompt(''); }}
          >
            <motion.div
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              exit={{ y: 80 }}
              className="w-full rounded-t-lg bg-white p-4 pb-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[16px] font-black">{assetAssistant.action === 'create' ? 'AI 制作素材' : 'AI 优化素材'}</h3>
                  <p className="mt-1 text-[10px] font-medium text-gray-400">{assetAssistant.target}</p>
                </div>
                <button type="button" onClick={() => { setAssetAssistant(null); setAssetPrompt(''); }} className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-100">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 rounded-md bg-gray-50 px-3 py-2.5 text-[10px] font-medium leading-4 text-gray-600">
                {assetAssistant.action === 'create' ? '基于商品基础资料生成可审核的素材草稿。' : '保留现有素材方向，优化卖点表达和渠道适配。'}
              </div>
              <textarea
                value={assetPrompt}
                onChange={(event) => setAssetPrompt(event.target.value)}
                className="mt-3 h-20 w-full resize-none rounded-md border border-gray-200 bg-white p-3 text-[11px] outline-none focus:border-black"
                placeholder={assetAssistant.action === 'create' ? '例如：突出智能显温与 24 小时保温，生成抖音短视频封面与卖点文案' : '例如：保留主视觉，强化食品级材质与一件代发卖点'}
              />
              <button type="button" onClick={runAssetAssistant} className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-md bg-black text-[12px] font-black text-[#CCFF00]">
                <Sparkles className="h-4 w-4" /> {assetAssistant.action === 'create' ? '开始制作' : '开始优化'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 审核页复用供品中心的商品详情骨架，仅叠加审核状态和审核动作。
 * 这样供品中心点击商品与商品审核的阅读路径始终保持一致。
 */
export function MiniProductAuditDetail({ onBack, productData, onApproved, onBlacklisted }: MiniProductAuditDetailProps) {
  const product = productData || defaultProduct;
  const [viewMode, setViewMode] = useState<'preview' | 'edit'>('preview');
  const [editData, setEditData] = useState<AuditEditData>(() => ({
    name: product.name,
    brand: product.brand || '',
    category: product.category || '',
    productType: product.productType || '普通实物',
    barcode: product.barcode || '',
    specs: product.specs || '',
    unit: product.unit || '',
    material: product.material || '',
    weight: product.weight || '',
    origin: product.origin || '',
    description: product.description || '',
    cost: String(product.cost || ''),
    retail: String(product.price || ''),
    stock: String(product.stock || ''),
    presaleStock: String(product.presaleStock || ''),
    availableMinOrderQty: '1',
    availableDeliveryTime: '48 小时',
    presaleMinOrderQty: '1',
    presaleAvailableDate: '',
    presaleDuration: '',
    presaleDeliveryTime: '48 小时',
    shippingType: '全国包邮（默认）',
    supplyModes: ['available'],
    serviceGuarantees: [],
    mainAssets: product.mainImages?.length || (product.mainImage ? 1 : 0),
    sceneAssets: product.sceneImages?.length || (product.sceneImage ? 1 : 0),
    detailAssets: product.detailImages?.length || (product.detailImage ? 1 : 0),
    videoAssets: product.videos?.length || (product.productVideo || product.videoUrl ? 1 : 0),
    marketingMainAssets: 0,
    marketingBannerAssets: 0,
    marketingConfigured: false,
    channelVersions: [],
    privateOutputCount: 0,
    videoScriptCount: 0,
    liveScriptCount: 0,
    marketingAudience: '',
    marketingScenario: '',
    marketingNotes: '',
  }));
  const [reviewAction, setReviewAction] = useState<ReviewAction | null>(null);
  const [reviewReason, setReviewReason] = useState('');
  const [selectedSupplementTargets, setSelectedSupplementTargets] = useState<string[]>([]);
  const [selectedReturnReasons, setSelectedReturnReasons] = useState<string[]>([]);
  const [assetAssistant, setAssetAssistant] = useState<{ action: AssetAssistantAction; target: string; channelId?: string } | null>(null);
  const [assetPrompt, setAssetPrompt] = useState('');

  const syncUploadData = useCallback((values: MiniSelfUploadInitialValues) => {
    const productTypeMap: Record<string, string> = {
      normal: '普通实物',
      combo: '组合商品',
      virtual: '虚拟商品',
      service: '服务商品',
    };

    setEditData((current) => ({
      ...current,
      name: values.name,
      brand: values.brand,
      category: values.category,
      productType: productTypeMap[values.productType] || values.productType,
      barcode: values.barcode,
      specs: values.specs,
      unit: values.unit,
      material: values.material,
      weight: values.weight,
      origin: values.origin,
      description: values.description,
      cost: values.costPrice,
      retail: values.retailPrice,
      stock: values.availableStockQty,
      presaleStock: values.presaleStockQty,
      availableMinOrderQty: values.availableMinOrderQty,
      availableDeliveryTime: values.availableDeliveryTime,
      presaleMinOrderQty: values.presaleMinOrderQty,
      presaleAvailableDate: values.presaleAvailableDate,
      presaleDuration: values.presaleDuration,
      presaleDeliveryTime: values.presaleDeliveryTime,
      shippingType: ({ free: '全国包邮（默认）', weight: '按地区运费模板', cod: '到付' } as Record<string, string>)[values.shippingType] || values.shippingType,
      serviceGuarantees: values.serviceGuarantees,
      supplyModes: values.supplyModes,
      mainAssets: values.mainAssetCount,
      sceneAssets: values.sceneAssetCount,
      detailAssets: values.detailAssetCount,
      videoAssets: values.videoAssetCount,
      marketingMainAssets: values.marketingMainAssetCount,
      marketingBannerAssets: values.marketingBannerAssetCount,
      marketingConfigured: values.marketingConfigured,
      channelVersions: values.channelVersions,
      privateOutputCount: values.privateOutputCount,
      videoScriptCount: values.videoScriptCount,
      liveScriptCount: values.liveScriptCount,
      marketingAudience: values.marketingAudience,
      marketingScenario: values.marketingScenario,
      marketingNotes: values.marketingNotes,
    }));
  }, []);

  const auditProduct = {
    ...product,
    name: editData.name,
    brand: editData.brand,
    category: editData.category,
    productType: editData.productType,
    barcode: editData.barcode,
    specs: editData.specs,
    unit: editData.unit,
    material: editData.material,
    weight: editData.weight,
    origin: editData.origin,
    description: editData.description,
    cost: Number(editData.cost) || product.cost,
    price: Number(editData.retail) || product.price,
    stock: Number(editData.stock) || product.stock,
    presaleStock: Number(editData.presaleStock) || product.presaleStock,
    supplyModes: editData.supplyModes,
    serviceGuarantees: editData.serviceGuarantees,
    shippingType: editData.shippingType,
    availableMinOrderQty: editData.availableMinOrderQty,
    availableDeliveryTime: editData.availableDeliveryTime,
    presaleMinOrderQty: editData.presaleMinOrderQty,
    presaleAvailableDate: editData.presaleAvailableDate,
    presaleDuration: editData.presaleDuration,
    presaleDeliveryTime: editData.presaleDeliveryTime,
  };
  const missingBasicFields = [auditProduct.category, auditProduct.productType, auditProduct.barcode, auditProduct.specs, auditProduct.unit, auditProduct.origin]
    .filter((value) => !value || value === '-');
  const missingDetailImageCount = editData.detailAssets > 0 ? 0 : 1;
  const requiredIssueCount = missingBasicFields.length + missingDetailImageCount;
  const issueCount = requiredIssueCount + 1;
  const detailProduct = {
    ...auditProduct,
    title: auditProduct.name,
    productType: 'normal',
    productTypeLabel: auditProduct.productType,
    sourceMode: auditProduct.supplyModes.includes('presale') && auditProduct.supplyModes.includes('available') ? '现货 + 预售' : auditProduct.supplyModes.includes('presale') ? '预售供货' : '现货供货',
    supplyMethods: auditProduct.supplyModes.includes('presale') && auditProduct.supplyModes.includes('available') ? ['现货供货', '预售供货'] : [auditProduct.supplyModes.includes('presale') ? '预售供货' : '现货供货'],
    mainImages: Array.from({ length: editData.mainAssets }, () => product.image),
    sceneImages: Array.from({ length: editData.sceneAssets }, () => product.image),
    detailImages: Array.from({ length: editData.detailAssets }, () => product.image),
    videos: Array.from({ length: editData.videoAssets }, () => product.videoUrl || ''),
    mainAssetCount: editData.mainAssets,
    sceneAssetCount: editData.sceneAssets,
    detailAssetCount: editData.detailAssets,
    videoAssetCount: editData.videoAssets,
    marketingAssetSummary: {
      main: editData.marketingMainAssets,
      banner: editData.marketingBannerAssets,
    },
    marketingConfigured: editData.marketingConfigured,
    marketingChannelVersions: editData.channelVersions,
    privateOutputCount: editData.privateOutputCount,
    videoScriptCount: editData.videoScriptCount,
    liveScriptCount: editData.liveScriptCount,
    marketingAudience: editData.marketingAudience,
    marketingScenario: editData.marketingScenario,
    marketingNotes: editData.marketingNotes,
    price: {
      cost: auditProduct.cost,
      bulkPrice: auditProduct.cost,
      distribution: auditProduct.cost,
      dropshipPrice: Math.round(auditProduct.cost * 1.3),
      retail: auditProduct.price,
      listPrice: auditProduct.price,
      market: auditProduct.price,
      profit: auditProduct.price - auditProduct.cost,
      margin: auditProduct.price ? Math.round(((auditProduct.price - auditProduct.cost) / auditProduct.price) * 100) : 0,
    },
    aiAnalysis: {
      score: product.aiScore,
      tags: product.tags?.length ? product.tags : ['供应商供货', '待审核'],
      reason: product.aiReason,
    },
  };

  const closeReview = () => {
    setReviewAction(null);
    setReviewReason('');
    setSelectedSupplementTargets([]);
    setSelectedReturnReasons([]);
  };

  const toggleReturnReason = (reason: string) => {
    const nextReasons = selectedReturnReasons.includes(reason)
      ? selectedReturnReasons.filter((item) => item !== reason)
      : [...selectedReturnReasons, reason];
    setSelectedReturnReasons(nextReasons);
    setReviewReason(nextReasons.length ? `请补充：${nextReasons.join('、')}。补充完成后请重新提交审核。` : '');
  };

  const generateReturnReason = () => {
    const targets = selectedReturnReasons.length ? selectedReturnReasons.join('、') : '商品资料与审核所需证明';
    setReviewReason(`请补充${targets}，确保信息清晰、完整且与商品一致。补充完成后请重新提交审核。`);
    toast.success('AI 已生成退回说明，可继续编辑');
  };

  const submitReviewAction = () => {
    if (!reviewReason.trim()) {
      toast.error(reviewAction === 'supplement' ? '请填写需要补充的资料或退回理由' : reviewAction === 'blacklist' ? '请填写加入黑名单的原因' : '请填写驳回原因');
      return;
    }
    if (reviewAction === 'blacklist') {
      onBlacklisted?.({ ...product, status: 'rejected' });
    }
    toast.success(reviewAction === 'supplement' ? '已退回供应商补充资料' : reviewAction === 'blacklist' ? '商品已加入黑名单，禁止重复提交' : '商品已驳回');
    closeReview();
    window.setTimeout(onBack, 700);
  };

  const approveProduct = () => {
    if (requiredIssueCount > 0) {
      setViewMode('edit');
      toast.error('请先补齐准入资料后再审核通过');
      return;
    }
    toast.success('商品审核通过，已进入供品中心');
    onApproved?.({ ...auditProduct, status: 'approved' });
    if (!onApproved) window.setTimeout(onBack, 700);
  };

  const runAssetAssistant = () => {
    if (!assetAssistant) return;
    if (assetAssistant.action === 'create' && assetAssistant.channelId) {
      setEditData((current) => ({
        ...current,
        marketingConfigured: true,
        channelVersions: current.channelVersions.includes(assetAssistant.channelId!)
          ? current.channelVersions
          : [...current.channelVersions, assetAssistant.channelId!],
      }));
    } else if (assetAssistant.action === 'optimize') {
      setEditData((current) => ({ ...current, marketingConfigured: true }));
    }
    toast.success(assetAssistant.action === 'create' ? `${assetAssistant.target} 已提交 AI 制作` : `${assetAssistant.target} 已提交 AI 优化`);
    setAssetAssistant(null);
    setAssetPrompt('');
  };

  return (
    <div className="relative h-full min-h-0 overflow-hidden">
      {viewMode === 'preview' ? (
        <MiniProductDetail
          productId={auditProduct.id}
          productData={detailProduct}
          onBack={onBack}
          role="platform"
          auditMode={{
            score: auditProduct.aiScore,
            issueCount,
            requiredIssueCount,
            approvalBlockedReason: `请先补齐 ${requiredIssueCount} 项准入资料：基础信息与图文详情为必填项`,
            reason: auditProduct.aiReason,
            onSupplement: () => setViewMode('edit'),
            onBlacklist: () => setReviewAction('blacklist'),
            onApprove: approveProduct,
            onAssetAssistant: (action, target, channelId) => setAssetAssistant({ action, target, channelId }),
          }}
        />
      ) : (
        <MiniSelfUpload
          onBack={() => setViewMode('preview')}
          onDataChange={syncUploadData}
          initialValues={{
            name: editData.name,
            brand: editData.brand,
            category: editData.category,
            productType: ({ '普通实物': 'normal', '组合商品': 'combo', '虚拟商品': 'virtual', '服务商品': 'service' } as Record<string, string>)[editData.productType] || editData.productType,
            barcode: editData.barcode,
            specs: editData.specs,
            unit: editData.unit,
            material: editData.material,
            weight: editData.weight,
            origin: editData.origin,
            description: editData.description,
            costPrice: editData.cost,
            retailPrice: editData.retail,
            availableStockQty: editData.stock,
            presaleStockQty: editData.presaleStock,
            availableMinOrderQty: editData.availableMinOrderQty,
            availableDeliveryTime: editData.availableDeliveryTime,
            presaleMinOrderQty: editData.presaleMinOrderQty,
            presaleAvailableDate: editData.presaleAvailableDate,
            presaleDuration: editData.presaleDuration,
            presaleDeliveryTime: editData.presaleDeliveryTime,
            shippingType: ({ '全国包邮（默认）': 'free', '按地区运费模板': 'weight', '到付': 'cod' } as Record<string, string>)[editData.shippingType] || editData.shippingType,
            serviceGuarantees: editData.serviceGuarantees,
            supplyModes: editData.supplyModes,
            mainAssetCount: editData.mainAssets,
            sceneAssetCount: editData.sceneAssets,
            detailAssetCount: editData.detailAssets,
            videoAssetCount: editData.videoAssets,
            marketingMainAssetCount: editData.marketingMainAssets,
            marketingBannerAssetCount: editData.marketingBannerAssets,
            marketingConfigured: editData.marketingConfigured,
            channelVersions: editData.channelVersions,
            privateOutputCount: editData.privateOutputCount,
            videoScriptCount: editData.videoScriptCount,
            liveScriptCount: editData.liveScriptCount,
            marketingAudience: editData.marketingAudience,
            marketingScenario: editData.marketingScenario,
            marketingNotes: editData.marketingNotes,
          }}
          onSubmitted={(values) => {
            syncUploadData(values);
            setViewMode('preview');
          }}
        />
      )}

      <div className="absolute right-3 top-3 z-50 flex h-9 items-center rounded-full border border-gray-200 bg-white/95 p-1 shadow-lg backdrop-blur">
        <button type="button" aria-pressed={viewMode === 'preview'} onClick={() => setViewMode('preview')} className={`flex h-7 items-center gap-1 rounded-full px-2 text-[9px] font-black transition-colors ${viewMode === 'preview' ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}><Eye className="h-3 w-3" />预览</button>
        <button type="button" aria-pressed={viewMode === 'edit'} onClick={() => setViewMode('edit')} className={`flex h-7 items-center gap-1 rounded-full px-2 text-[9px] font-black transition-colors ${viewMode === 'edit' ? 'bg-black text-[#CCFF00]' : 'text-gray-500'}`}><FileText className="h-3 w-3" />编辑</button>
      </div>

      <AnimatePresence>
        {reviewAction && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[60] flex items-end bg-black/55" onClick={closeReview}>
            <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} className="w-full rounded-t-lg bg-white p-4 pb-6" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[16px] font-black text-gray-950">{reviewAction === 'supplement' ? '退回处理' : reviewAction === 'blacklist' ? '加入黑名单' : '驳回商品'}</h3>
                  <p className="mt-1 text-[10px] font-medium text-gray-400">{product.name}</p>
                </div>
                <button type="button" onClick={closeReview} className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-100"><X className="h-4 w-4" /></button>
              </div>
              {reviewAction === 'supplement' && (
                <>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-gray-500">快速选择补充项</span>
                    <button type="button" onClick={generateReturnReason} className="flex h-7 items-center gap-1 rounded-md bg-black px-2 text-[10px] font-black text-[#CCFF00]"><Sparkles className="h-3 w-3" />AI 生成</button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {returnReasonPresets.map((reason) => {
                      const selected = selectedReturnReasons.includes(reason);
                      return <button key={reason} type="button" onClick={() => toggleReturnReason(reason)} className={`rounded-md border px-2 py-1.5 text-[10px] font-bold transition-colors ${selected ? 'border-[#CCFF00] bg-[#F5FFD1] text-gray-950' : 'border-gray-200 bg-white text-gray-600'}`}>{reason}</button>;
                    })}
                  </div>
                </>
              )}
              <textarea value={reviewReason} onChange={(event) => setReviewReason(event.target.value)} className="mt-4 h-24 w-full resize-none rounded-md border border-gray-200 bg-gray-50 p-3 text-[12px] outline-none focus:border-black" placeholder={reviewAction === 'supplement' ? '请填写需要补充的资料或退回理由' : reviewAction === 'blacklist' ? '请填写原因，加入后该商品不允许再次提交' : '请填写驳回原因'} />
              <button type="button" onClick={submitReviewAction} className={`mt-3 h-11 w-full rounded-md text-[12px] font-black ${reviewAction === 'blacklist' ? 'bg-red-600 text-white' : 'bg-black text-[#CCFF00]'}`}>{reviewAction === 'blacklist' ? '确认加入黑名单' : reviewAction === 'supplement' ? '确认退回' : '确认提交'}</button>
            </motion.div>
          </motion.div>
        )}
        {assetAssistant && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[60] flex items-end bg-black/55" onClick={() => { setAssetAssistant(null); setAssetPrompt(''); }}>
            <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} className="w-full rounded-t-lg bg-white p-4 pb-6" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between gap-3">
                <div><h3 className="text-[16px] font-black">{assetAssistant.action === 'create' ? 'AI 制作素材' : 'AI 优化素材'}</h3><p className="mt-1 text-[10px] font-medium text-gray-400">{assetAssistant.target}</p></div>
                <button type="button" onClick={() => { setAssetAssistant(null); setAssetPrompt(''); }} className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-100"><X className="h-4 w-4" /></button>
              </div>
              <textarea value={assetPrompt} onChange={(event) => setAssetPrompt(event.target.value)} className="mt-4 h-20 w-full resize-none rounded-md border border-gray-200 bg-gray-50 p-3 text-[11px] outline-none focus:border-black" placeholder="描述希望 AI 优化或生成的素材方向" />
              <button type="button" onClick={runAssetAssistant} className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-md bg-black text-[12px] font-black text-[#CCFF00]"><Sparkles className="h-4 w-4" />{assetAssistant.action === 'create' ? '开始制作' : '开始优化'}</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
