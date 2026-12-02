import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle,
  XCircle,
  Package,
  DollarSign,
  Image as ImageIcon,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  Upload,
  X,
  BookOpen,
  Sparkles,
  Building2,
  Target,
  FileText,
  Wand2,
  RefreshCw,
  AlertTriangle,
  ChevronDown
} from 'lucide-react';
import { MiniProductDetail } from '../miniapp/MiniProductDetail';

interface ProductAuditModalProps {
  product: any;
  onClose: () => void;
  onConfirm: (notes: string, moduleStatus: any, moduleFeedback: any) => void;
}

export function ProductAuditModal({ product, onClose, onConfirm }: ProductAuditModalProps) {
  // 2053 Version: 5 Major Tabs, Top Navigation Layout
  const [activeTab, setActiveTab] = useState<'basic' | 'marketing' | 'assets' | 'compliance' | 'preview'>('basic');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [fieldValues, setFieldValues] = useState<Record<string, any>>({});
  
  const handleFieldChange = (key: string, value: any) => {
    setFieldValues(prev => ({ ...prev, [key]: value }));
  };
  
  const tabs = [
    { id: 'basic', label: '商品基础信息', icon: Package },
    { id: 'marketing', label: '营销策略定价', icon: DollarSign },
    { id: 'assets', label: '营销推广素材', icon: ImageIcon },
    { id: 'compliance', label: '商品质量合规', icon: ShieldCheck },
    { id: 'preview', label: '小程序预览', icon: Smartphone },
  ];

  // Configuration for Basic Info Fields - Strictly Vertical Stack (Single Column)
  const basicFields = [
    { 
        id: 'images', 
        type: 'images', 
        label: '商品主图', 
        value: product?.images || ['📸', '📦', '✨', '🏷️']
    },
    { 
        id: 'name', 
        type: 'textarea', 
        label: '商品标题', 
        value: product?.name || '示例商品标题',
        rows: 2
    },
    {
        id: 'category',
        type: 'select',
        label: '产品品类', 
        value: product?.category || '居家日用 > 水杯/水壶',
        options: ['居家日用', '数码家电', '美妆个护', '食品饮料', '知识付费']
    },
    {
        id: 'knowledgeBase',
        type: 'knowledge',
        label: '关联知识库',
        value: '智能保温杯产品知识库'
    },
    { 
        id: 'spec', 
        type: 'display', 
        label: '规格参数', 
        value: '标准规格 / 均码'
    },
    { 
        id: 'desc', 
        type: 'textarea', 
        label: '商品详情描述', 
        value: product?.description || '暂无描述',
        rows: 4
    },
    {
        id: 'cert',
        type: 'file',
        label: '资质证明 (3C认证)',
        value: ''
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl w-full max-w-5xl h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        
        {/* Header - Classic Blue Gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white tracking-wide">商品审核详情</h2>
              <div className="flex items-center gap-2 text-xs text-blue-100/80">
                 <span>ID: {product?.id || 'P--20240129'}</span>
                 <span className="w-px h-3 bg-blue-400/50"></span>
                 <span>版本: v2053</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Tab Navigation */}
        <div className="bg-white border-b border-gray-200 px-6 pt-2 shrink-0">
            <div className="flex space-x-8">
                {tabs.map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 pb-3 pt-2 text-sm font-medium border-b-2 transition-all ${
                                isActive 
                                    ? 'border-blue-600 text-blue-600' 
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                        >
                            <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                            {tab.label}
                        </button>
                    )
                })}
            </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
            <div className={activeTab === 'preview' ? 'h-full flex justify-center' : 'max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8'}>
                
                {/* Basic Info Tab - Vertical Stack Layout */}
                {activeTab === 'basic' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 5 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                <span className="w-1 h-5 bg-blue-600 rounded-full"></span>
                                基础信息校验
                            </h3>
                            <span className="text-xs text-gray-400">上次更新: 2024-01-29 10:30</span>
                        </div>
                        
                        <div className="flex flex-col space-y-8">
                            {basicFields.map((field) => {
                                const currentValue = fieldValues[field.id] || field.value;

                                return (
                                    <div key={field.id} className="w-full">
                                        <div className="flex items-center justify-between mb-2.5">
                                            <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                                                {field.label}
                                                {['name', 'category', 'images'].includes(field.id) && <span className="text-red-500">*</span>}
                                            </label>
                                        </div>

                                        {field.type === 'images' && (
                                            <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                                    {(currentValue as string[]).map((img, idx) => (
                                                        <div
                                                            key={idx}
                                                            onClick={() => setPreviewImage(img)}
                                                            className="w-24 h-24 rounded-lg bg-white border border-gray-200 hover:border-blue-500 transition-all flex items-center justify-center text-4xl cursor-pointer shadow-sm relative group flex-shrink-0"
                                                        >
                                                            {img}
                                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors rounded-lg"/>
                                                        </div>
                                                    ))}
                                                    <button className="w-24 h-24 rounded-lg bg-white border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all flex flex-col items-center justify-center gap-2 group flex-shrink-0">
                                                        <Upload className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                                                        <span className="text-xs text-gray-500 group-hover:text-blue-600">上传图片</span>
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {field.type === 'textarea' && (
                                            <textarea
                                                value={currentValue}
                                                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                rows={field.rows}
                                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all text-sm resize-none placeholder-gray-400 shadow-sm"
                                            />
                                        )}

                                        {field.type === 'select' && (
                                            <div className="relative">
                                                <select
                                                    value={currentValue}
                                                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all text-sm appearance-none cursor-pointer shadow-sm"
                                                >
                                                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                </select>
                                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                            </div>
                                        )}

                                        {field.type === 'knowledge' && (
                                            <div className="relative group cursor-pointer">
                                                <div className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-lg flex items-center gap-3 text-blue-900 text-sm font-medium hover:bg-blue-50 transition-colors">
                                                    <div className="p-1.5 bg-blue-100 rounded-md">
                                                        <BookOpen className="w-4 h-4 text-blue-600" />
                                                    </div>
                                                    <span className="flex-1 truncate">{currentValue}</span>
                                                    <ChevronRight className="w-4 h-4 text-blue-400" />
                                                </div>
                                            </div>
                                        )}

                                        {field.type === 'display' && (
                                            <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 font-mono">
                                                {currentValue}
                                            </div>
                                        )}

                                        {field.type === 'file' && (
                                            <button className="w-full py-4 bg-gray-50 border border-dashed border-gray-300 rounded-lg text-center hover:bg-gray-100 transition-colors group flex items-center justify-center gap-2">
                                                <Upload className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                                                <span className="text-sm text-gray-500 group-hover:text-gray-700">点击上传资质文件</span>
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Marketing Tab */}
                {activeTab === 'marketing' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 5 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                         <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                <span className="w-1 h-5 bg-green-600 rounded-full"></span>
                                价格与利润
                            </h3>
                        </div>

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-xl shadow-lg">
                            <div className="flex items-center justify-between mb-8">
                                <h4 className="font-bold flex items-center gap-2 text-gray-200">利润结构分析</h4>
                                <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full font-mono border border-green-500/30">
                                    预期毛利: 55%
                                </span>
                            </div>
                            <div className="flex justify-between divide-x divide-gray-700">
                                <div className="flex-1 text-center px-4">
                                    <div className="text-xs text-gray-400 mb-2">供货成本</div>
                                    <div className="text-3xl font-bold font-mono">¥89.00</div>
                                </div>
                                <div className="flex-1 text-center px-4">
                                    <div className="text-xs text-green-400 mb-2">利润空间</div>
                                    <div className="text-3xl font-bold font-mono text-green-400">+¥110.00</div>
                                </div>
                                <div className="flex-1 text-center px-4">
                                    <div className="text-xs text-gray-400 mb-2">建议零售价</div>
                                    <div className="text-3xl font-bold font-mono">¥199.00</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6 pt-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">分销佣金设置 (%)</label>
                                <div className="relative">
                                    <input type="number" defaultValue={15} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">平台服务费率 (%)</label>
                                <div className="relative">
                                    <input type="number" defaultValue={5} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Assets Tab */}
                {activeTab === 'assets' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 5 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                         <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                <span className="w-1 h-5 bg-purple-600 rounded-full"></span>
                                推广素材包
                            </h3>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                <label className="block text-sm font-bold text-gray-700 mb-3">朋友圈分享文案</label>
                                <textarea 
                                    className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 leading-relaxed min-h-[120px]"
                                    defaultValue="🔥 冬季爆款！智能显温保温杯，24小时长效保温，科技感十足！\n\n✅ 316不锈钢内胆\n✅ 智能触控显温\n✅ 500ml大容量\n\n限时特惠，点击购买👇"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Compliance Tab */}
                {activeTab === 'compliance' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 5 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                <span className="w-1 h-5 bg-orange-600 rounded-full"></span>
                                合规性检查
                            </h3>
                        </div>
                        
                        <div className="p-6 bg-green-50 rounded-xl border border-green-100 flex flex-col items-center justify-center gap-4 text-center py-12">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-lg">系统初审通过</h4>
                                <p className="text-green-700 mt-1">该商品资质齐全，未发现违规关键词</p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Preview Tab */}
                {activeTab === 'preview' && (
                    <div className="flex justify-center h-full items-center py-4">
                        <div className="w-[375px] h-full bg-white rounded-[32px] overflow-hidden shadow-2xl relative border-[8px] border-gray-800 scale-95 origin-top">
                            <div className="absolute top-0 left-0 w-full h-11 bg-transparent z-50 flex justify-between px-6 items-center pointer-events-none">
                                <span className="text-xs font-bold text-black">9:41</span>
                            </div>
                            <div className="h-full overflow-y-auto no-scrollbar">
                                <MiniProductDetail productId={product?.id} productData={product} onBack={() => {}} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-white flex justify-end gap-3 shrink-0 z-20">
           <button onClick={onClose} className="px-6 py-2.5 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200">取消</button>
           <button 
             onClick={() => onConfirm('审核通过', {}, {})} 
             className="px-8 py-2.5 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 flex items-center gap-2"
           >
                <CheckCircle className="w-4 h-4" />
                通过审核
           </button>
        </div>

      </div>

      {/* Image Preview */}
      {previewImage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm" onClick={() => setPreviewImage(null)}>
           <img src={previewImage} alt="Preview" className="max-w-full max-h-full rounded-lg shadow-2xl" />
           <button className="absolute top-6 right-6 p-2 text-white/50 hover:text-white bg-white/10 rounded-full transition-all">
              <X className="w-8 h-8" />
           </button>
        </div>
      )}
    </div>
  );
}