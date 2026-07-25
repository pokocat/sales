import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  CheckCircle,
  XCircle,
  ArrowRight,
  User,
  Briefcase,
  Building,
  Clock,
  AlertTriangle,
  FileText,
  MessageSquare,
  Sparkles,
  Edit,
  Save,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertCircle,
  TrendingUp,
  Shield,
  Award,
  Lock,
  Zap,
  Crown,
  Upload,
  CreditCard,
  IdCard,
  Building2,
  Loader
} from 'lucide-react';
import { EnterpriseServiceModal } from './EnterpriseServiceModal';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

export function SupplierAuditWorkflow(props: any) {
  const { supplier, onClose } = props;
  
  // State for uncontrolled mode (when used from UnifiedSupplierManagement)
  const [localEditedData, setLocalEditedData] = useState(supplier || {});
  const [localAction, setLocalAction] = useState('pending');
  const [localComment, setLocalComment] = useState('');
  const [localImagePreview, setLocalImagePreview] = useState<any>({ show: false });
  const [localShowEnterpriseService, setLocalShowEnterpriseService] = useState(false);
  
  // Interactive State for Demo
  const [localHasBasicQuery, setLocalHasBasicQuery] = useState(false);
  const [localIsQuerying, setLocalIsQuerying] = useState(false);
  const [localEnterpriseData, setLocalEnterpriseData] = useState<any>({
    creditScore: 92,
    creditLevel: 'AAA',
    registeredCapital: '5000万人民币',
    establishmentDate: '2018-06-18',
    operatingYears: 5,
    legalPerson: supplier?.contactPerson || '李四',
    status: '在营',
    riskCount: 0
  });

  // Use props if provided, otherwise local state
  const editedData = props.editedData || localEditedData;
  const setEditedData = props.setEditedData || setLocalEditedData;
  
  const action = props.action || localAction;
  const setAction = props.setAction || setLocalAction;
  
  const comment = props.comment || localComment;
  const setComment = props.setComment || setLocalComment;
  
  const setImagePreview = props.setImagePreview || setLocalImagePreview;
  const showEnterpriseService = props.showEnterpriseService !== undefined ? props.showEnterpriseService : localShowEnterpriseService;
  const setShowEnterpriseService = props.setShowEnterpriseService || setLocalShowEnterpriseService;

  // Defaults for other props with robust fallbacks
  const businessLicense = { 
    data: { 
      creditCode: '91440300MA5F3...', 
      registeredCapital: '500万', 
      establishmentDate: '2020-01-01', 
      validUntil: '2050-01-01', 
      legalPerson: supplier?.contactPerson || '张三',
      ...(props.businessLicense?.data || {})
    }, 
    ocrAccuracy: props.businessLicense?.ocrAccuracy || 98 
  };
  
  const bankLicense = props.bankLicense || {};
  const crossValidation = props.crossValidation || { legalPersonMatch: true, businessLicenseValid: true };
  const bankInfo = props.bankInfo || {};
  const setBankInfo = props.setBankInfo || (() => {});
  
  // Robust AI Analysis initialization
  const aiAnalysis = {
    strengths: [],
    risks: [],
    recommendation: 'review',
    confidence: 0,
    reason: '',
    ...(props.aiAnalysis || {})
  };
  // Ensure arrays are arrays (in case of null/undefined in prop)
  aiAnalysis.strengths = Array.isArray(aiAnalysis.strengths) ? aiAnalysis.strengths : [];
  aiAnalysis.risks = Array.isArray(aiAnalysis.risks) ? aiAnalysis.risks : [];

  const isAnalyzing = props.isAnalyzing || false;
  const handleAIAnalyze = props.handleAIAnalyze || (() => {});
  const handleSubmit = props.handleSubmit || (() => { toast.success('已提交'); onClose?.(); });
  
  const handleBasicQuery = props.handleBasicQuery || (async () => {
    setLocalIsQuerying(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLocalIsQuerying(false);
    setLocalHasBasicQuery(true);
    toast.success('企业征信数据已同步');
  });
  
  const isQuerying = props.isQuerying !== undefined ? props.isQuerying : localIsQuerying;
  const hasBasicQuery = props.hasBasicQuery !== undefined ? props.hasBasicQuery : localHasBasicQuery;
  const enterpriseData = props.enterpriseData || localEnterpriseData;
  const syncToSupplierInfo = props.syncToSupplierInfo || (() => {});
  const setShowUpgradeModal = props.setShowUpgradeModal || (() => {});
  const hasEnterpriseAccess = props.hasEnterpriseAccess || false;
  const handleAIOptimize = props.handleAIOptimize || (() => {});
  // ... (keep props logic)

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-[24px] py-[16px] flex items-center justify-between flex-shrink-0 shadow-sm z-10 m-[0px]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-black rounded-lg">
            <CheckCircle className="w-5 h-5 text-[#CCFF00]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">供应商入驻审核</h2>
            <p className="text-xs text-gray-500">全流程智能辅助审核工作台</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Header Stats Group */}
          <div className="flex items-center gap-2 border-r border-gray-200 pr-3 mr-1">
             <div className="flex items-center gap-1">
               <Sparkles className="w-3.5 h-3.5 text-blue-600" />
               <span className="text-xs text-gray-600">OCR准确率：</span>
               <span className="text-xs font-bold text-blue-600">{businessLicense.ocrAccuracy}%</span>
             </div>
             <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">已认证</span>
             {!showEnterpriseService && (
                <>
                  <Popover>
                  <PopoverTrigger asChild>
                    <button
                      onClick={() => setShowEnterpriseService(true)}
                      className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 rounded px-2 py-1 hover:border-amber-400 transition-all group cursor-pointer"
                    >
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 rounded bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                           <Shield className="w-2.5 h-2.5 text-white" />
                        </div>
                        <div className="text-[10px] font-bold text-gray-900 flex items-center gap-0.5">
                           AI企业信誉
                           <span className="px-1 py-0.5 bg-amber-500 text-white text-[8px] rounded">付费</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-amber-600" />
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[320px] p-0 bg-gray-900 border border-[#CCFF00]/30 shadow-2xl z-50 text-white" align="start">
                    <div className="p-3 border-b border-gray-800 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-[#CCFF00]">
                        <Shield className="w-4 h-4" />
                        <span className="font-bold text-sm">企业信誉档案</span>
                      </div>
                      <span className="px-1.5 py-0.5 bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 text-[10px] rounded">AI实时分析</span>
                    </div>
                    
                    <div className="p-4 space-y-4">
                      {/* Score Section */}
                      <div className="flex items-center justify-between bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                        <div>
                          <div className="text-[10px] text-gray-400 mb-1">综合信誉评分</div>
                          <div className="text-3xl font-bold text-white tracking-wider">{enterpriseData?.creditScore || 92}</div>
                        </div>
                        <div className="h-8 w-[1px] bg-gray-700"></div>
                        <div className="text-right">
                          <div className="text-[10px] text-gray-400 mb-1">信用评级</div>
                          <div className="text-xl font-bold text-[#CCFF00]">{enterpriseData?.creditLevel || 'AAA'}</div>
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-2">
                         <div className="bg-gray-800 p-2 rounded border border-gray-700">
                            <div className="text-[10px] text-gray-400">经营风险</div>
                            <div className="text-sm font-medium text-white flex items-center gap-1">
                               {enterpriseData?.riskCount || 0} <span className="text-gray-600 text-[10px]">项</span>
                            </div>
                         </div>
                         <div className="bg-gray-800 p-2 rounded border border-gray-700">
                            <div className="text-[10px] text-gray-400">经营状态</div>
                            <div className="text-sm font-medium text-white truncate">{enterpriseData?.status || '在营'}</div>
                         </div>
                         <div className="bg-gray-800 p-2 rounded border border-gray-700">
                            <div className="text-[10px] text-gray-400">法定代表人</div>
                            <div className="text-sm font-medium text-white truncate">{enterpriseData?.legalPerson || '未知'}</div>
                         </div>
                         <div className="bg-gray-800 p-2 rounded border border-gray-700">
                            <div className="text-[10px] text-gray-400">注册资本</div>
                            <div className="text-sm font-medium text-white truncate">{enterpriseData?.registeredCapital || '未知'}</div>
                         </div>
                      </div>
                      
                      {/* Action */}
                       <button 
                          onClick={() => setShowEnterpriseService(true)}
                          className="w-full bg-[#CCFF00] text-black text-xs font-bold py-2 rounded hover:bg-[#b3e600] transition-colors flex items-center justify-center gap-1"
                       >
                          <FileText className="w-3 h-3" /> 查看完整征信报告
                       </button>
                    </div>
                  </PopoverContent>
                </Popover>
                  <EnterpriseServiceModal
                    isOpen={showEnterpriseService}
                    onClose={() => setShowEnterpriseService(false)}
                    supplier={supplier || { companyName: '供应商企业' }}
                    hasBasicQuery={hasBasicQuery}
                    hasEnterpriseAccess={hasEnterpriseAccess}
                    isQuerying={isQuerying}
                    enterpriseData={enterpriseData}
                    onBasicQuery={handleBasicQuery}
                    onUpgrade={() => setShowUpgradeModal(true)}
                  />
                </>
             )}
          </div>
          <Popover>
             <PopoverTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-gray-50 text-gray-900 rounded-lg text-xs font-bold transition-all border border-gray-200 shadow-sm hover:shadow-md group">
                    <div className="flex items-center gap-1.5 text-gray-500 group-hover:text-gray-900 transition-colors">
                        <Shield className="w-3.5 h-3.5 text-[#CCFF00] fill-black" />
                        <span className="hidden sm:inline">风险评估</span>
                    </div>
                    <div className="w-px h-3 bg-gray-200"></div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-[10px]">
                            <span className="text-gray-400">完整</span>
                            <span className="font-mono text-gray-900">85%</span>
                        </div>
                        <div className="w-px h-2 bg-gray-100"></div>
                        <div className="flex items-center gap-1 text-[10px]">
                            <span className="text-gray-400">准确</span>
                            <span className="font-mono text-gray-900">92%</span>
                        </div>
                        <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[10px] rounded leading-none shadow-[0_0_5px_rgba(204,255,0,0.3)] whitespace-nowrap">低风险</span>
                    </div>
                </button>
             </PopoverTrigger>
             <PopoverContent className="w-[320px] p-0 border-none bg-transparent shadow-none" align="end" sideOffset={10}>
                <div className="bg-black text-[#CCFF00] rounded-2xl p-5 shadow-2xl relative overflow-hidden ring-1 ring-[#CCFF00]/30">
                    <h4 className="font-black text-sm mb-4 flex items-center gap-2 relative z-10">
                       <Shield className="w-4 h-4" /> 风险评估仪表盘
                    </h4>
                    
                    <div className="space-y-4 relative z-10">
                       <div>
                           <div className="flex justify-between items-end mb-1">
                              <span className="text-[10px] font-bold text-white/70">资料合规度</span>
                              <span className="text-xs font-mono font-bold">92%</span>
                           </div>
                           <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#CCFF00] h-full w-[92%] shadow-[0_0_10px_#CCFF00]"></div>
                           </div>
                       </div>
                       
                       <div>
                           <div className="flex justify-between items-end mb-1">
                              <span className="text-[10px] font-bold text-white/70">信息完整性</span>
                              <span className="text-xs font-mono font-bold">85%</span>
                           </div>
                           <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#CCFF00] h-full w-[85%] shadow-[0_0_10px_#CCFF00]"></div>
                           </div>
                       </div>

                       <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                          <span className="text-[10px] font-bold text-white/50">综合风险等级</span>
                          <span className="text-xs font-black bg-[#CCFF00] text-black px-2 py-0.5 rounded">低风险</span>
                       </div>
                    </div>
                </div>
             </PopoverContent>
          </Popover>

          <div className="px-3 py-1 bg-purple-50 text-purple-700 text-xs rounded-full font-medium border border-purple-100 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            AI助手已就绪
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
          <div className="w-full min-w-[90vw] mx-auto space-y-4">
            
            {/* Top Section: Single Column Layout (Mobile First) */}
            <div className="flex flex-col gap-4">
              
              {/* Top: Recommendation Chain & Risk (Full Width) */}
              <div className="w-full space-y-4 relative">
                {/* Top Section: Carousel for Recommendation & Progress */}
                {/* Recommendation Chain & Audit Progress Merged Card */}
                <div className="w-full">
                  <div className="w-full h-full bg-gradient-to-r from-gray-900 to-black border border-[#CCFF00]/30 rounded-xl p-3 shadow-lg relative overflow-hidden flex gap-4">
                     {/* Background Decor */}
                     <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00]/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                     
                     {/* Left Column: Recommendation Chain */}
                     <div className="flex-1 flex flex-col min-w-0 border-r border-white/10 pr-2">
                         <div className="flex items-center justify-between mb-2 relative z-10 shrink-0">
                            <h4 className="text-[10px] font-bold text-[#CCFF00] flex items-center gap-1">
                               <TrendingUp className="w-3 h-3" />
                               推荐关系链
                            </h4>
                            <div className="text-[8px] text-gray-500 flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"></span>
                              可溯源
                            </div>
                         </div>
      
                         <div className="flex items-center gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden snap-x relative z-10 min-h-0 flex-1">
                            {/* Node 1: Current Supplier */}
                            <div className="flex-shrink-0 w-28 bg-white/5 border border-white/10 rounded-lg p-2 backdrop-blur-sm snap-center">
                               <div className="flex items-center gap-1.5 mb-1.5">
                                  <div className="relative">
                                     <img src={editedData.wechatAvatar || "https://images.unsplash.com/photo-1738566061505-556830f8b8f5?w=200&q=80"} className="w-6 h-6 rounded-full border border-[#CCFF00] object-cover"/>
                                     <div className="absolute -bottom-0.5 -right-0.5 bg-[#07C160] p-[1px] rounded-full border border-black flex items-center justify-center">
                                        <MessageSquare className="w-1.5 h-1.5 text-white" />
                                     </div>
                                  </div>
                                  <div className="min-w-0 flex-1">
                                     <div className="text-[10px] font-bold text-white truncate">{editedData.contactPerson || '供应商'}</div>
                                     <div className="text-[8px] text-gray-400 truncate">申请人</div>
                                  </div>
                               </div>
                               <div className="px-1 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded text-[8px] text-[#CCFF00] text-center">
                                  已提交
                               </div>
                            </div>
      
                            {/* Connector Arrow */}
                            <ArrowRight className="w-3 h-3 text-gray-600 flex-shrink-0" />
      
                            {/* Node 2: Referrer */}
                            <div className="flex-shrink-0 w-28 bg-white/5 border border-white/10 rounded-lg p-2 backdrop-blur-sm snap-center group hover:border-[#CCFF00]/50 transition-colors">
                               <div className="flex items-center gap-1.5 mb-1.5">
                                  <div className="relative">
                                     <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" className="w-6 h-6 rounded-full border border-gray-600 group-hover:border-[#CCFF00] object-cover"/>
                                  </div>
                                  <div className="min-w-0 flex-1">
                                     <div className="text-[10px] font-bold text-white truncate">李明</div>
                                     <div className="text-[8px] text-gray-400 truncate">推荐人</div>
                                  </div>
                               </div>
                               <div className="px-1 py-0.5 bg-green-500/20 border border-green-500/30 rounded text-[8px] text-green-400 text-center flex items-center justify-center gap-1">
                                  <CheckCircle className="w-2 h-2" /> 已核实
                               </div>
                            </div>
      
                            {/* Connector Arrow */}
                            <ArrowRight className="w-3 h-3 text-gray-600 flex-shrink-0" />
      
                            {/* Node 3: Superior */}
                            <div className="flex-shrink-0 w-28 bg-white/5 border border-white/10 rounded-lg p-2 backdrop-blur-sm snap-center group hover:border-[#CCFF00]/50 transition-colors">
                               <div className="flex items-center gap-1.5 mb-1.5">
                                  <div className="relative">
                                     <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" className="w-6 h-6 rounded-full border border-gray-600 group-hover:border-[#CCFF00] object-cover"/>
                                  </div>
                                  <div className="min-w-0 flex-1">
                                     <div className="text-[10px] font-bold text-white truncate">张总监</div>
                                     <div className="text-[8px] text-gray-400 truncate">主管</div>
                                  </div>
                               </div>
                               <div className="px-1 py-0.5 bg-orange-500/20 border border-orange-500/30 rounded text-[8px] text-orange-400 text-center flex items-center justify-center gap-1">
                                  <Clock className="w-2 h-2" /> 待复核
                               </div>
                            </div>
                         </div>
                     </div>

                     {/* Right Column: Audit Progress (Vertical) */}
                     <div className="w-32 flex flex-col justify-center shrink-0 pt-7 relative z-10 p-[0px]">
                         <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0"></div>
                         
                         <div className="flex items-center gap-1.5 mb-2">
                             <h4 className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                                 <CheckCircle className="w-3 h-3 text-[#CCFF00]" />
                                 审核进度
                             </h4>
                         </div>
                         
                         <div className="relative pl-1.5 flex-1 flex flex-col justify-center">
                             {/* Vertical Line */}
                             <div className="absolute left-[7px] top-1 bottom-3 w-0.5 bg-gray-800 rounded-full"></div>
                             {/* Active Vertical Line */}
                             <div className="absolute left-[7px] top-1 h-[60%] w-0.5 bg-[#CCFF00] rounded-full shadow-[0_0_8px_#CCFF00]"></div>

                             {[
                                 { name: '提交', date: '12-10', status: 'done' }, 
                                 { name: '初审', date: '12-11', status: 'done' }, 
                                 { name: '复核', date: '处理中', status: 'active' }, 
                                 { name: '终审', date: '待定', status: 'pending' }
                             ].map((step, idx) => (
                                 <div key={idx} className="relative z-10 flex items-center gap-2 mb-2 last:mb-0 group">
                                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all z-20 ${
                                       step.status === 'done' ? 'bg-black border-[#CCFF00] text-[#CCFF00]' : 
                                       step.status === 'active' ? 'bg-[#CCFF00] border-black text-black shadow-[0_0_8px_#CCFF00]' : 
                                       'bg-gray-900 border-gray-700 text-gray-600'
                                    }`}>
                                       {step.status === 'done' ? <CheckCircle className="w-2 h-2" /> : 
                                        step.status === 'active' ? <Loader className="w-2 h-2 animate-spin" /> :
                                        <span className="text-[8px] font-bold">{idx + 1}</span>}
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                       <span className={`text-[9px] font-bold leading-none truncate ${step.status === 'pending' ? 'text-gray-600' : 'text-gray-200'}`}>{step.name}</span>
                                       <span className="text-[7px] text-gray-500 font-mono leading-none mt-0.5 truncate">{step.date}</span>
                                    </div>
                                 </div>
                             ))}
                         </div>
                     </div>
                  </div>
                </div>

                {/* Risk Assessment moved to Header */}
              </div>

              {/* Bottom: Main Supplier Info (Full Width) */}
              <div className="w-full space-y-3">
                  {/* 供应商信息 + 营业执照信息（合并板块） */}
                  <div className="bg-white border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2.5">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-blue-600" />
                        供应商基本信息 & 营业执照
                      </h3>
                      {/* Moved to Header */}
                    </div>

                    {/* 左右布局：证件列 + 信息列 */}
                    <div className="flex gap-3">
                      {/* 左侧：证件上传核实区 */}
                      <div className="w-60 flex-shrink-0 flex flex-col gap-2.5">
                        {/* 营业执照 */}
                        <div className="flex-1">
                          <button 
                            onClick={() => setImagePreview({
                              show: true,
                              imageUrl: 'https://images.unsplash.com/photo-1554224311-beee4ece0933?w=1200&h=900&fit=crop',
                              title: '营业执照'
                            })}
                            className="group relative w-full h-32 bg-white border border-gray-300 rounded overflow-hidden hover:border-blue-500 hover:shadow-sm transition-all"
                          >
                            <img 
                              src="https://images.unsplash.com/photo-1554224311-beee4ece0933?w=400&h=300&fit=crop" 
                              alt="营业执照"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-green-500 text-white text-[10px] rounded">
                              已上传
                            </div>
                            <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[10px] rounded">
                              营业执照
                            </div>
                          </button>
                        </div>

                        {/* 法人身份证 */}
                        <div className="flex-1">
                          <button 
                            onClick={() => setImagePreview({
                              show: true,
                              imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200&h=900&fit=crop',
                              title: '法人身份证'
                            })}
                            className="group relative w-full h-32 bg-white border border-gray-300 rounded overflow-hidden hover:border-blue-500 hover:shadow-sm transition-all"
                          >
                            {/* 正常状态：显示正面 */}
                            <div className="absolute inset-0 group-hover:opacity-0 transition-opacity duration-300">
                              <img 
                                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=300&fit=crop" 
                                alt="法人身份证正面"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            {/* 悬停状态：显示正反面 */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid grid-cols-2 gap-0.5 p-0.5">
                              <img 
                                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=300&fit=crop" 
                                alt="正面"
                                className="w-full h-full object-cover rounded-sm"
                              />
                              <img 
                                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop" 
                                alt="反面"
                                className="w-full h-full object-cover rounded-sm"
                              />
                            </div>
                            {crossValidation.legalPersonMatch ? (
                              <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-green-500 text-white text-[10px] rounded flex items-center gap-0.5 z-10">
                                <CheckCircle className="w-2.5 h-2.5" />
                                已验证
                              </div>
                            ) : (
                              <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-amber-500 text-white text-[10px] rounded z-10">
                                待上传
                              </div>
                            )}
                            <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[10px] rounded z-10">
                              法人身份证
                            </div>
                            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/50 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity z-10">
                              正面 / 反面
                            </div>
                          </button>
                        </div>

                        {/* 负责人身份证 */}
                        <div className="flex-1">
                          <button 
                            className="group relative w-full h-32 bg-gray-50 border border-dashed border-gray-300 rounded overflow-hidden hover:border-blue-400 hover:bg-gray-100 transition-all"
                            disabled
                          >
                            <div className="w-full h-full flex flex-col items-center justify-center">
                              <IdCard className="w-7 h-7 text-gray-300 mb-1" />
                              <span className="text-[10px] text-gray-400">待上传</span>
                            </div>
                            <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-gray-700/60 text-white text-[10px] rounded">
                              负责人身份证
                            </div>
                            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 text-gray-400 text-[9px]">
                              待上传正反面
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* 右侧：信息区域（与证件行对齐） */}
                      <div className="flex-1 flex flex-col gap-2.5">
                        {/* 第一行：公司信息（对应营业执照） */}
                        <div className="bg-amber-50/50 rounded border border-amber-200/50 p-2.5 flex-1">
                          <div className="text-[10px] font-semibold text-amber-800 mb-2">公司基本信息（营业执照识别）</div>
                          <div className="grid grid-cols-6 gap-2 mb-2">
                            <div className="col-span-3">
                              <label className="block text-[10px] text-gray-600 mb-0.5">公司名称</label>
                              <div className="flex gap-1">
                                <input
                                  type="text"
                                  value={editedData.companyName}
                                  onChange={(e) => setEditedData({ ...editedData, companyName: e.target.value })}
                                  className="flex-1 px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                                />
                                <button
                                  onClick={() => handleAIOptimize('companyName')}
                                  className="p-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded hover:shadow transition-all h-6 w-6 flex items-center justify-center flex-shrink-0"
                                  title="AI优化"
                                >
                                  <Sparkles className="w-3 h-3" />
                                </button>
                              </div>
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">信用代码</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white font-mono text-gray-700 h-6 flex items-center">
                                {businessLicense.data.creditCode}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">注册资本</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-700 h-6 flex items-center">
                                {businessLicense.data.registeredCapital}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-6 gap-2">
                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">成立日期</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-700 h-6 flex items-center">
                                {businessLicense.data.establishmentDate}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5 flex items-center gap-0.5">
                                有效期至
                                {crossValidation.businessLicenseValid && (
                                  <CheckCircle className="w-2.5 h-2.5 text-green-600" title="证件有效" />
                                )}
                              </label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-green-600 font-medium h-6 flex items-center">
                                {businessLicense.data.validUntil}
                              </div>
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">注册地址</label>
                              <input
                                type="text"
                                value={editedData.address}
                                onChange={(e) => setEditedData({ ...editedData, address: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">实际经营地</label>
                              <input
                                type="text"
                                value={editedData.actualAddress || ''}
                                onChange={(e) => setEditedData({ ...editedData, actualAddress: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                                placeholder="实际经营地址"
                              />
                            </div>
                          </div>
                        </div>

                        {/* 第二行：法人信息（对应法人身份证） */}
                        <div className="bg-green-50/50 rounded border border-green-200/50 p-2.5 flex-1">
                          <div className="text-[10px] font-semibold text-green-800 mb-2">法人信息（身份证识别）</div>
                          <div className="grid grid-cols-4 gap-2 mb-2">
                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5 flex items-center gap-0.5">
                                法人代表
                                {crossValidation.legalPersonMatch && (
                                  <CheckCircle className="w-2.5 h-2.5 text-green-600" title="与营业执照一致" />
                                )}
                              </label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-700 h-6 flex items-center">
                                {businessLicense.data.legalPerson}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">法人电话</label>
                              <input
                                type="tel"
                                value={editedData.legalPersonPhone || ''}
                                onChange={(e) => setEditedData({ ...editedData, legalPersonPhone: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                                placeholder="法人联系方式"
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">法人邮箱</label>
                              <input
                                type="email"
                                value={editedData.legalPersonEmail || ''}
                                onChange={(e) => setEditedData({ ...editedData, legalPersonEmail: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                                placeholder="法人电子邮箱"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">出生年月</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                1980-01-01
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">性别</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                男
                              </div>
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">身份证地址</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                上海市黄浦区南京东路100号
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 第三行：联系人信息（对应负责人身份证） */}
                        <div className="bg-blue-50/50 rounded border border-blue-200/50 p-2.5 flex-1">
                          <div className="text-[10px] font-semibold text-blue-800 mb-2">供应商联系人信息（负责人身份证识别）</div>
                          <div className="grid grid-cols-4 gap-2 mb-2">
                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">联系人</label>
                              <input
                                type="text"
                                value={editedData.contactPerson}
                                onChange={(e) => setEditedData({ ...editedData, contactPerson: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">联系电话</label>
                              <input
                                type="tel"
                                value={editedData.phone}
                                onChange={(e) => setEditedData({ ...editedData, phone: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">电子邮箱</label>
                              <input
                                type="email"
                                value={editedData.email}
                                onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">微信号</label>
                              <input
                                type="text"
                                value={editedData.wechat || ''}
                                onChange={(e) => setEditedData({ ...editedData, wechat: e.target.value })}
                                className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white h-6"
                                placeholder="微信号"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">出生年月</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                1990-01-01
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-gray-600 mb-0.5">性别</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                男
                              </div>
                            </div>

                            <div className="col-span-2">
                              <label className="block text-[10px] text-gray-600 mb-0.5">身份证地址</label>
                              <div className="px-2 py-0.5 border border-gray-200 rounded text-xs bg-white text-gray-600 h-6 flex items-center">
                                上海市浦东新区世纪大道200号
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI企业信誉查询服务 */}
                  {showEnterpriseService && (
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-300 rounded p-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[10px] font-semibold text-gray-900 flex items-center gap-0.5">
                          <Shield className="w-2.5 h-2.5 text-amber-600" />
                          企业信誉
                        </h3>
                        <button
                          onClick={() => setShowEnterpriseService(false)}
                          className="p-0.5 text-gray-500 hover:text-gray-700"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      {!hasBasicQuery ? (
                        <div className="space-y-1">

                          {/* 基础查询 - ¥199 */}
                          <div className="bg-white rounded p-1 border border-blue-300">
                            <div className="flex items-center gap-1 mb-1">
                              <Zap className="w-3 h-3 text-blue-600" />
                              <div className="flex-1 text-[10px] font-bold text-gray-900">基础查询</div>
                              <div className="text-sm font-bold text-blue-600">¥199</div>
                            </div>
                            
                            <div className="bg-blue-50 rounded p-1 mb-1">
                              <div className="grid grid-cols-3 gap-x-1 gap-y-0.5 text-[8px] text-blue-600">
                                <div className="flex items-center gap-0.5">✓ 注册资本</div>
                                <div className="flex items-center gap-0.5">✓ 成立时间</div>
                                <div className="flex items-center gap-0.5">✓ 法人代表</div>
                                <div className="flex items-center gap-0.5">✓ 经营状态</div>
                                <div className="flex items-center gap-0.5">✓ 员工规模</div>
                                <div className="flex items-center gap-0.5">✓ 经营年限</div>
                              </div>
                            </div>

                            <button
                              onClick={handleBasicQuery}
                              disabled={isQuerying}
                              className="w-full py-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded text-[10px] font-semibold hover:shadow-md transition-all disabled:opacity-70 flex items-center justify-center gap-1.5"
                            >
                              {isQuerying ? (
                                <>
                                  <Loader className="w-2.5 h-2.5 animate-spin" />
                                  <span>查询中...</span>
                                </>
                              ) : (
                                <>
                                  <Zap className="w-2.5 h-2.5 fill-current" />
                                  <span>立即查询</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* 企业级服务引导 */}
                          <div className="bg-amber-100 rounded p-1 border border-amber-300 flex items-center justify-between">
                            <div className="flex items-center gap-0.5">
                              <Crown className="w-2.5 h-2.5 text-amber-600" />
                              <span className="text-[8px] text-amber-900">需要高级信息？</span>
                            </div>
                            <button
                              onClick={() => setShowUpgradeModal(true)}
                              className="text-[8px] text-amber-700 underline"
                            >
                              解锁 →
                            </button>
                          </div>
                        </div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-1"
                        >
                          {enterpriseData && (
                            <>
                              {/* 一键同步 + 信用评分合并 */}
                              <div className="bg-white rounded p-1 border border-gray-200">
                                <div className="flex items-center justify-between mb-0.5">
                                  <div className="flex items-center gap-0.5">
                                    <Award className="w-2.5 h-2.5 text-amber-500" />
                                    <span className="text-[8px] font-semibold text-gray-900">信用评分</span>
                                    <span className="text-sm font-bold text-amber-600">{enterpriseData.creditScore}</span>
                                    <span className="px-1 py-0.5 bg-amber-100 text-amber-700 text-[7px] rounded">
                                      {enterpriseData.creditLevel}
                                    </span>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toast.promise(new Promise(resolve => setTimeout(resolve, 1500)), {
                                        loading: '正在连接企查查数据源...',
                                        success: '已成功同步并生成供应商资质档案',
                                        error: '同步失败'
                                      });
                                      if (syncToSupplierInfo) syncToSupplierInfo();
                                    }}
                                    className="group relative px-2 py-0.5 bg-[#CCFF00] hover:bg-[#b3e600] text-black rounded text-[8px] font-bold flex items-center gap-1 shadow-[0_0_8px_rgba(204,255,0,0.4)] hover:shadow-[0_0_12px_rgba(204,255,0,0.6)] transition-all hover:-translate-y-0.5 active:translate-y-0"
                                  >
                                    <Zap className="w-2.5 h-2.5 fill-black group-hover:animate-pulse" />
                                    同步档案
                                  </button>
                                </div>
                                <div className="h-0.5 bg-gray-200 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
                                    style={{ width: `${enterpriseData.creditScore}%` }}
                                  />
                                </div>
                              </div>

                              {/* 基础信息网格 */}
                              <div className="grid grid-cols-6 gap-0.5">
                                {/* 基础信息 - 已解锁 */}
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">注册资本</div>
                                  <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.registeredCapital}</div>
                                </div>
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">成立时间</div>
                                  <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.establishmentDate}</div>
                                </div>
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">经营年限</div>
                                  <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.operatingYears}年</div>
                                </div>
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">法人代表</div>
                                  <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.legalPerson}</div>
                                </div>
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">经营状态</div>
                                  <div className="text-[8px] font-semibold text-green-600">{enterpriseData.businessStatus}</div>
                                </div>
                                <div className="bg-white rounded p-0.5 border border-gray-200">
                                  <div className="text-[7px] text-gray-500">员工规模</div>
                                  <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.employees}</div>
                                </div>

                                {/* 高级信息（锁定） */}
                                {!hasEnterpriseAccess && (
                                  <>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">专利</div>
                                    </button>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">商标</div>
                                    </button>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">诉讼</div>
                                    </button>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">违规</div>
                                    </button>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">营收</div>
                                    </button>
                                    <button
                                      onClick={() => setShowUpgradeModal(true)}
                                      className="bg-gray-100 rounded p-0.5 border border-gray-300 hover:border-amber-400 transition-all group"
                                    >
                                      <Lock className="w-2.5 h-2.5 text-gray-400 group-hover:text-amber-500 mx-auto" />
                                      <div className="text-[7px] text-gray-500 group-hover:text-amber-600">盈利</div>
                                    </button>
                                  </>
                                )}

                                {/* 企业级会员已开通 */}
                                {hasEnterpriseAccess && (
                                  <>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">专利��量</div>
                                      <div className="text-[8px] font-semibold text-blue-600">{enterpriseData.patents}个</div>
                                    </div>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">商标数量</div>
                                      <div className="text-[8px] font-semibold text-blue-600">{enterpriseData.trademarks}个</div>
                                    </div>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">诉讼记录</div>
                                      <div className="text-[8px] font-semibold text-green-600">{enterpriseData.lawsuits}起</div>
                                    </div>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">违规记录</div>
                                      <div className="text-[8px] font-semibold text-green-600">{enterpriseData.violations}起</div>
                                    </div>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">年营收</div>
                                      <div className="text-[8px] font-semibold text-gray-900">{enterpriseData.yearRevenue}</div>
                                    </div>
                                    <div className="bg-white rounded p-0.5 border border-gray-200">
                                      <div className="text-[7px] text-gray-500">盈利状态</div>
                                      <div className="text-[8px] font-semibold text-green-600">{enterpriseData.profitStatus}</div>
                                    </div>
                                  </>
                                )}
                              </div>
                            </>
                          )}
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* 步骤3：企业银行账户信息 */}
                  <div className="bg-amber-50/50 rounded border border-amber-200/50 p-2.5">
                    <div className="text-[10px] font-semibold text-amber-800 mb-2 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-amber-600" />
                      企业银行账户信息
                    </div>

                    <div className="space-y-2.5">
                      {/* 银行账户信息表单 */}
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] text-gray-600 mb-0.5">账户名称</label>
                          <input
                            type="text"
                            value={bankInfo.accountName}
                            onChange={(e) => setBankInfo({ ...bankInfo, accountName: e.target.value })}
                            placeholder="必须与营业执照名称一致"
                            className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white h-6"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-gray-600 mb-0.5">银行账号</label>
                          <input
                            type="text"
                            value={bankInfo.accountNumber}
                            onChange={(e) => setBankInfo({ ...bankInfo, accountNumber: e.target.value })}
                            placeholder="企业银行账号"
                            className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white h-6"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-gray-600 mb-0.5">开户银行/开户支行</label>
                          <input
                            type="text"
                            value={bankInfo.bankName}
                            onChange={(e) => setBankInfo({ ...bankInfo, bankName: e.target.value })}
                            placeholder="如：中国工商银行深圳科技园支行"
                            className="w-full px-2 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white h-6"
                          />
                        </div>
                      </div>

                      {bankLicense.data && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-gradient-to-br from-amber-50 to-orange-50 rounded border border-amber-200 p-2"
                        >
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <Sparkles className="w-3 h-3 text-amber-600" />
                            <span className="text-[10px] font-semibold text-amber-900">AI识别结果</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div>
                              <span className="text-gray-600">账户名称：</span>
                              <span className="font-medium text-gray-900">{bankLicense.data.accountName}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">银行账号：</span>
                              <span className="font-medium text-gray-900">{bankLicense.data.accountNumber}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">开户银行：</span>
                              <span className="font-medium text-gray-900">{bankLicense.data.bankName}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* AI自动分类和标注企业各项证书资质 */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      AI自动分类和标注企业各项证书资质
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {/* ISO认证 */}
                      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all group cursor-pointer">
                        <div className="relative h-24 bg-gray-50">
                          <img 
                            src="https://images.unsplash.com/photo-1554224311-beee4ece0933?w=400&h=300&fit=crop" 
                            alt="ISO认证证书"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" />
                            AI识别
                          </div>
                        </div>
                        <div className="p-2">
                          <div className="text-xs font-medium text-gray-900 mb-1">ISO 9001认证</div>
                          <div className="flex flex-wrap gap-1">
                            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-[9px] rounded">质量管理</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded">有效期内</span>
                          </div>
                        </div>
                      </div>

                      {/* 商标注册证 */}
                      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all group cursor-pointer">
                        <div className="relative h-24 bg-gray-50">
                          <img 
                            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop" 
                            alt="商标注册证"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" />
                            AI识别
                          </div>
                        </div>
                        <div className="p-2">
                          <div className="text-xs font-medium text-gray-900 mb-1">商标注册证</div>
                          <div className="flex flex-wrap gap-1">
                            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[9px] rounded">知识产权</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded">已注册</span>
                          </div>
                        </div>
                      </div>

                      {/* 专利证书 */}
                      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all group cursor-pointer">
                        <div className="relative h-24 bg-gray-50">
                          <img 
                            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=300&fit=crop" 
                            alt="专利证书"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" />
                            AI识别
                          </div>
                        </div>
                        <div className="p-2">
                          <div className="text-xs font-medium text-gray-900 mb-1">发明专利证书</div>
                          <div className="flex flex-wrap gap-1">
                            <span className="px-1.5 py-0.5 bg-amber-100 text-amber-700 text-[9px] rounded">发明专利</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded">已授权</span>
                          </div>
                        </div>
                      </div>

                      {/* 行业资质 */}
                      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all group cursor-pointer">
                        <div className="relative h-24 bg-gray-50">
                          <img 
                            src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&h=300&fit=crop" 
                            alt="行业资质证书"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" />
                            AI识别
                          </div>
                        </div>
                        <div className="p-2">
                          <div className="text-xs font-medium text-gray-900 mb-1">食品经营许可证</div>
                          <div className="flex flex-wrap gap-1">
                            <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 text-[9px] rounded">行业许可</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded">有效</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI智能审核 */}
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        AI智能审核助手
                      </h3>
                      {!aiAnalysis && (
                        <button
                          onClick={handleAIAnalyze}
                          disabled={isAnalyzing}
                          className="px-3 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:shadow-lg transition-all disabled:opacity-50"
                        >
                          {isAnalyzing ? (
                            <span className="flex items-center gap-1">
                              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              分析中...
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              启动AI分析
                            </span>
                          )}
                        </button>
                      )}
                    </div>

                    {aiAnalysis ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-2"
                      >
                        {/* AI推荐 */}
                        <div className="bg-white rounded-lg p-3 border border-purple-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-700">AI推荐决策</span>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                aiAnalysis.recommendation === 'approve' 
                                  ? 'bg-green-100 text-green-700'
                                  : aiAnalysis.recommendation === 'reject'
                                  ? 'bg-red-100 text-red-700'
                                  : aiAnalysis.recommendation === 'blacklist'
                                  ? 'bg-gray-900 text-white'
                                  : 'bg-orange-100 text-orange-700'
                              }`}>
                                {aiAnalysis.recommendation === 'approve' && '通过'}
                                {aiAnalysis.recommendation === 'reject' && '拒绝'}
                                {aiAnalysis.recommendation === 'return' && '驳回'}
                                {aiAnalysis.recommendation === 'blacklist' && '黑名单'}
                              </span>
                              <span className="text-xs text-gray-500">置信度: {aiAnalysis.confidence}%</span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-600 mb-2">{aiAnalysis.reason}</div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all"
                              style={{ width: `${aiAnalysis.confidence}%` }}
                            />
                          </div>
                        </div>

                        {/* 优势分析 */}
                        <div className="bg-white rounded-lg p-3 border border-green-200">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                            <span className="text-xs font-semibold text-gray-700">优势评估</span>
                          </div>
                          <ul className="space-y-1">
                            {aiAnalysis.strengths.map((strength: string, index: number) => (
                              <li key={index} className="flex items-start gap-1.5 text-xs text-gray-600">
                                <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0 mt-0.5" />
                                <span>{strength}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 风险分析 */}
                        <div className="bg-white rounded-lg p-3 border border-blue-200">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <Shield className="w-3.5 h-3.5 text-blue-600" />
                            <span className="text-xs font-semibold text-gray-700">风险评估</span>
                          </div>
                          <ul className="space-y-1">
                            {aiAnalysis.risks.map((risk: string, index: number) => (
                              <li key={index} className="flex items-start gap-1.5 text-xs text-gray-600">
                                <AlertCircle className="w-3 h-3 text-blue-500 flex-shrink-0 mt-0.5" />
                                <span>{risk}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center py-6">
                        <Sparkles className="w-12 h-12 text-purple-300 mx-auto mb-2" />
                        <p className="text-xs text-gray-500">点击按钮，让AI帮您智能分析供应商资质</p>
                      </div>
                    )}
                  </div>

                  {/* 审核决策 */}
                  <div className="bg-white border border-gray-200 rounded-lg p-3">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">审核决策</h3>
                    
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <button
                        onClick={() => setAction('approve')}
                        className={`p-2 border-2 rounded-lg transition-all ${
                          action === 'approve'
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <CheckCircle className={`w-5 h-5 mx-auto mb-1 ${
                          action === 'approve' ? 'text-green-500' : 'text-gray-400'
                        }`} />
                        <div className="font-medium text-gray-900 text-xs">通过</div>
                      </button>

                      <button
                        onClick={() => setAction('return')}
                        className={`p-2 border-2 rounded-lg transition-all ${
                          action === 'return'
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <XCircle className={`w-5 h-5 mx-auto mb-1 ${
                          action === 'return' ? 'text-orange-500' : 'text-gray-400'
                        }`} />
                        <div className="font-medium text-gray-900 text-xs">驳回</div>
                      </button>

                      <button
                        onClick={() => setAction('blacklist')}
                        className={`p-2 border-2 rounded-lg transition-all ${
                          action === 'blacklist'
                            ? 'border-gray-900 bg-gray-900 text-white'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <AlertCircle className={`w-5 h-5 mx-auto mb-1 ${
                          action === 'blacklist' ? 'text-white' : 'text-gray-400'
                        }`} />
                        <div className={`font-medium text-xs ${
                          action === 'blacklist' ? 'text-white' : 'text-gray-900'
                        }`}>黑名单</div>
                      </button>
                    </div>

                    {action && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-2"
                      >
                        {/* AI智能建议 - 驳回时显示 */}
                        {action === 'return' && !comment && (
                          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-2 border border-purple-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                                <span className="text-xs font-semibold text-purple-700">AI智能分析驳回原因</span>
                              </div>
                              <button
                                onClick={() => {
                                  // AI生成驳回原因（合并原来的驳回和拒绝两种场景）
                                  const returnReasons = [
                                    '📋 **资质文件问题**\n- 营业执照副本扫描件不清晰或已过期\n- 税务登记证未提供或信息不完整\n- 法人身份证正反面照片模糊，无法辨识',
                                    '\n\n💼 **企业信息不完善**\n- 公司简介及主营业务范围描述过于简单\n- 注册资本证明材料缺失\n- 办公地址证明文件不完整或与注册地址不符',
                                    '\n\n🔍 **业务匹配度分析**\n- 供应商主营业务与我司采购需求存在偏差\n- 缺少相关行业资质认证\n- 专业领域经验不足（成立时间不足2年）',
                                    '\n\n⚠️ **信用风险提示**\n- 企业信用评级低于合作要求（需B级以上）\n- 存在未结清的法律诉讼或行政处罚记录\n- 经营状态异常或曾被列入异常名录',
                                    '\n\n🏦 **财务资料待补充**\n- 近三个月银行流水未提供\n- 最近一年财务报表缺失\n- 纳税证明需补充完整',
                                    '\n\n📞 **联系方式需确认**\n- 企业座机号码未验证\n- 紧急联系人信息未填写完整\n- ��业邮箱需使用公司域名',
                                    '\n\n💡 **建议**：请供应商补充完善以上资料后重新提交审核。'
                                  ];
                                  setComment(returnReasons.join(''));
                                }}
                                className="px-2.5 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded text-xs font-medium hover:shadow-lg transition-all flex items-center gap-1"
                              >
                                <Sparkles className="w-3 h-3" />
                                AI生成建议
                              </button>
                            </div>
                          </div>
                        )}

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center justify-between">
                            <span>
                              {action === 'approve' && '审核意见（可选）'}
                              {action === 'return' && '驳回原因（必填）'}
                              {action === 'blacklist' && '加入黑名单原因（必填）'}
                            </span>
                            {comment && action === 'return' && (
                              <button
                                onClick={() => setComment('')}
                                className="text-xs text-gray-500 hover:text-purple-600 flex items-center gap-0.5"
                              >
                                <Sparkles className="w-3 h-3" />
                                重新生成
                              </button>
                            )}
                          </label>
                          <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            rows={action === 'return' ? 8 : 2}
                            placeholder={
                              action === 'approve'
                                ? '输入审核意见...'
                                : action === 'return'
                                ? '点击"AI生成建议"按钮，智能分析驳回原因...'
                                : '请说明加入黑名单的原因...'
                            }
                            className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-purple-500"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={handleSubmit}
                            disabled={!comment && action !== 'approve'}
                            className={`flex-1 py-2 rounded-lg font-medium transition-all text-xs ${
                              action === 'approve'
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg'
                                : action === 'return'
                                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:shadow-lg'
                                : 'bg-gray-900 text-white hover:bg-gray-800'
                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                          >
                            确认{action === 'approve' ? '通过' : action === 'return' ? '驳回' : '加入黑名单'}
                          </button>
                          <button
                            onClick={() => {
                              setAction(null);
                              setComment('');
                            }}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs"
                          >
                            取消
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
              </div>
            </div>



          </div>
        </div>
      </div>
  );
}
