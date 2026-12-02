import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  LayoutDashboard,
  ChevronDown,
  ShoppingBag,
  Check,
  Globe,
  ShieldCheck,
  Settings,
  Brain,
  ChevronRight,
  FolderOpen,
  ImageIcon,
  Tag,
  FileText,
  Plus,
  Upload,
  X,
  ArrowRight,
  Wand2
} from 'lucide-react';

interface AIAnalysisEngineProps {
  analyzing: boolean;
  analysisProgress: number;
  uploadedFiles: any[];
  setUploadedFiles: (files: any[]) => void;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  startAnalysis: () => void;
}

export function AIAnalysisEngine({
  analyzing,
  analysisProgress,
  uploadedFiles,
  setUploadedFiles,
  handleFileUpload,
  startAnalysis
}: AIAnalysisEngineProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 shrink-0 flex flex-col relative">
       <div className="px-6 py-3 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-30 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center border border-black shadow-sm">
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
            </div>
            <div>
                <h3 className="font-bold text-gray-900 text-sm">AI 智能分析引擎</h3>
                <p className="text-[10px] text-gray-500">自动构建商品知识图谱</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-100">
                <span className="text-[10px] font-medium text-gray-500 px-2">当前模式:</span>
                <details className="relative group">
                   <summary className="flex items-center gap-1 text-[10px] bg-white shadow-sm border border-gray-200 px-2 py-1 rounded text-gray-700 hover:text-black transition-colors cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
                      <LayoutDashboard className="w-3 h-3" />
                      标准电商模板
                      <ChevronDown className="w-3 h-3 text-gray-400 group-open:rotate-180 transition-transform" />
                   </summary>
                   
                   {/* Dropdown Menu */}
                   <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-[50] animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                      <div className="p-2 bg-gray-50 border-b border-gray-100">
                         <span className="text-[10px] font-bold text-gray-500">切换业务场景模板</span>
                      </div>
                      <div className="p-1 flex flex-col gap-0.5">
                         {/* Item 1: Active */}
                         <div className="flex items-start gap-3 p-2 rounded-lg bg-gray-100 border border-gray-200 cursor-pointer">
                            <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                               <ShoppingBag className="w-4 h-4 text-black" />
                            </div>
                            <div className="flex-1">
                               <div className="flex items-center justify-between w-full">
                                  <span className="text-xs font-bold text-gray-900">标准电商</span>
                                  <Check className="w-3 h-3 text-black" />
                               </div>
                               <p className="text-[10px] text-gray-500 leading-tight mt-0.5">适用于通用实物商品销售</p>
                            </div>
                         </div>

                         {/* Item 2 */}
                         <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group/item">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover/item:bg-gray-200 flex items-center justify-center shrink-0 transition-colors">
                               <Globe className="w-4 h-4 text-gray-500 group-hover/item:text-black" />
                            </div>
                            <div>
                               <span className="text-xs font-bold text-gray-700 group-hover/item:text-gray-900">跨境出海</span>
                               <p className="text-[10px] text-gray-400 leading-tight mt-0.5">多语言、关税与合规检测</p>
                            </div>
                         </div>

                         {/* Item 3 */}
                          <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group/item">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover/item:bg-gray-200 flex items-center justify-center shrink-0 transition-colors">
                               <ShieldCheck className="w-4 h-4 text-gray-500 group-hover/item:text-black" />
                            </div>
                            <div>
                               <span className="text-xs font-bold text-gray-700 group-hover/item:text-gray-900">医药保健</span>
                               <p className="text-[10px] text-gray-400 leading-tight mt-0.5">严格的资质审核与GSP流程</p>
                            </div>
                         </div>
                      </div>
                      <div className="p-2 border-t border-gray-100 bg-gray-50 text-center cursor-pointer hover:bg-gray-100 transition-colors">
                         <span className="text-[10px] text-gray-500 flex items-center justify-center gap-1">
                            <Settings className="w-3 h-3" />
                            配置自定义模板
                         </span>
                      </div>
                   </div>
                </details>
             </div>
             <span className={`text-[10px] px-2.5 py-1 rounded-full border flex items-center gap-1.5 transition-colors ${analyzing ? 'bg-black text-[#CCFF00] border-black' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                <span className={`relative flex h-2 w-2`}>
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${analyzing ? 'bg-[#CCFF00]' : 'bg-gray-400'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${analyzing ? 'bg-[#CCFF00]' : 'bg-gray-500'}`}></span>
                </span>
                {analyzing ? '正在解析知识库...' : 'AI 模型就绪'}
             </span>
          </div>
       </div>
       
       {/* Unified Input & Process Area */}
       <div className="h-[300px] lg:h-[280px] flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-gray-100 rounded-b-2xl overflow-hidden">
          {/* Left: Smart Knowledge Structure */}
          <div className="flex-1 bg-gray-50/30 flex flex-col overflow-hidden relative">
             {/* Toolbar */}
             <div className="px-4 py-2 border-b border-gray-100 bg-white/50 backdrop-blur-sm flex items-center justify-between shrink-0">
                <span className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-black" /> 资料分类归档
                </span>
                <button className="flex items-center gap-1 text-[10px] text-black bg-gray-100 px-2 py-1 rounded border border-gray-200 cursor-default shadow-sm transition-all animate-in fade-in zoom-in duration-300">
                   <Check className="w-3 h-3" />
                   分类结构已优化
                </button>
             </div>
             
             {/* Folders Grid */}
             <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
                <div className="flex flex-col gap-2 select-none">
                   {[
                      {
                         group: '项目基础信息',
                         items: [
                            { name: '项目介绍', count: 2, type: 'doc' },
                            { name: '招商资料', count: 1, type: 'doc' },
                            { name: '合同协议', count: 0, type: 'doc' },
                            { name: '资质证书', count: 2, type: 'doc' },
                         ]
                      },
                      {
                         group: '核心资料',
                         items: [
                            { name: '产品介绍', count: 5, type: 'doc' },
                            { name: '产品基础', count: 20, type: 'media' },
                            { name: '产品培训', count: 3, type: 'doc' },
                            { name: '规格参数', count: 1, type: 'doc', tag: 'AI 提取' },
                         ]
                      },
                      {
                         group: '营销推广素材',
                         items: [
                            { name: '成功案例', count: 2, type: 'doc' },
                            { name: '营销素材', count: 10, type: 'media' },
                            { name: '活动物料', count: 4, type: 'media' },
                            { name: '买家秀', count: 12, type: 'media' },
                         ]
                      },
                      {
                         group: '销售与服务',
                         items: [
                            { name: '销售培训', count: 2, type: 'doc' },
                            { name: '客服反馈', count: 5, type: 'doc' },
                         ]
                      },
                      {
                         group: 'AI 智能标签',
                         items: [
                            { name: '高利润商品', count: 8, type: 'tag' },
                            { name: '爆款潜力', count: 3, type: 'tag' },
                         ]
                      }
                   ].map((section, idx) => (
                      <details key={idx} open className="group/section">
                         <summary className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 cursor-pointer list-none text-gray-700 transition-colors focus:outline-none">
                            <div className="w-4 h-4 flex items-center justify-center transition-transform group-open/section:rotate-90 text-gray-400">
                               <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                            <FolderOpen className="w-4 h-4 text-black fill-gray-200" />
                            <span className="text-xs font-bold">{section.group}</span>
                            <span className="ml-auto text-[10px] text-gray-400 bg-gray-50 px-1.5 rounded-full border border-gray-100">
                               {section.items.length}
                            </span>
                         </summary>
                         <div className="relative ml-[19px] pl-2 border-l border-gray-100 mt-1 flex flex-col gap-0.5 pb-1">
                            {section.items.map((item, i) => (
                               <div key={i} className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs cursor-pointer group/item transition-all ${
                                  item.count > 0 ? 'hover:bg-gray-100 text-gray-700' : 'hover:bg-gray-50 text-gray-400'
                               }`}>
                                  <div className="w-3.5 h-3.5 shrink-0 flex items-center justify-center">
                                     {item.type === 'media' ? (
                                        <ImageIcon className={`w-3 h-3 ${item.count > 0 ? 'text-black' : 'text-gray-300'}`} />
                                     ) : item.type === 'tag' ? (
                                        <Tag className={`w-3 h-3 text-black`} />
                                     ) : (
                                        <FileText className={`w-3 h-3 ${item.count > 0 ? 'text-gray-600' : 'text-gray-300'}`} />
                                     )}
                                  </div>
                                  <span className={`truncate ${item.count > 0 ? 'font-medium' : ''}`}>{item.name}</span>
                                  
                                  {(item as any).tag && (
                                     <span className="text-[9px] bg-black text-[#CCFF00] px-1 rounded border border-black scale-90 origin-left">
                                        {(item as any).tag}
                                     </span>
                                  )}

                                  {item.count > 0 && (
                                     <span className="ml-auto text-[10px] font-medium text-black bg-gray-100 px-1 rounded">
                                        {item.count}
                                     </span>
                                  )}
                                  
                                  {/* Hover Actions */}
                                  <div className={`ml-auto opacity-0 group-hover/item:opacity-100 flex items-center gap-1 ${item.count > 0 ? 'hidden' : ''}`}>
                                     <button className="p-0.5 rounded hover:bg-white text-gray-400 hover:text-black">
                                        <Plus className="w-3 h-3" />
                                     </button>
                                  </div>
                               </div>
                            ))}
                         </div>
                      </details>
                   ))}
                   
                   {/* Add New Root Folder */}
                   <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 cursor-pointer text-gray-400 hover:text-black mt-1 ml-6 border border-dashed border-transparent hover:border-black transition-all">
                      <Plus className="w-3.5 h-3.5" />
                      <span className="text-xs">新建文件夹</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Right: Data Input (Reusing Optimized Component) */}
          <div className="w-full lg:w-[360px] p-4 flex flex-col shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 bg-white relative z-10">
             <div className="flex items-center justify-between mb-2 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-200">
                     <Upload className="w-4 h-4 text-black" />
                  </div>
                  <div className="flex flex-col">
                     <span className="font-bold text-gray-900 text-sm leading-tight">资料上传</span>
                     <span className="text-[10px] text-gray-400 leading-tight mt-0.5">自动识别并分类</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded-md border border-gray-200">
                   <FileText className="w-3 h-3 text-gray-400" />
                   <span className="text-[10px] font-bold text-gray-700">{uploadedFiles.length}</span>
                </div>
             </div>
             <div className="flex-1 bg-white rounded-xl border border-gray-200 p-1 shadow-sm relative overflow-hidden flex flex-col h-[200px] lg:h-auto group hover:border-black transition-colors duration-300">
                
                {/* Inline Upload Area with Better UX */}
                <div className="w-full h-full relative flex flex-col">
                   {/* 1. Dropzone Background (Interactive) */}
                   <div className={`absolute inset-0 m-1 rounded-lg border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center ${
                      uploadedFiles.length > 0 ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-black hover:bg-gray-50'
                   }`}>
                      {uploadedFiles.length === 0 && (
                         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center pointer-events-none">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-2">
                               <Upload className="w-5 h-5 text-black" />
                            </div>
                            <span className="text-xs font-bold text-gray-700">点击上传资料</span>
                            <span className="text-[10px] text-gray-400 mt-1">支持 PDF, Word, 图片, 视频</span>
                         </motion.div>
                      )}
                      {/* Invisible Input */}
                      <input 
                         type="file" 
                         multiple 
                         className={`absolute inset-0 w-full h-full opacity-0 z-10 ${uploadedFiles.length > 0 ? 'pointer-events-none' : 'cursor-pointer'}`}
                         onChange={handleFileUpload}
                      />
                   </div>

                   {/* 2. File Stack Visualization (When files exist) */}
                   <AnimatePresence>
                      {uploadedFiles.length > 0 && (
                         <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
                         >
                            <div className="relative w-full flex justify-center h-20 mb-2">
                               {uploadedFiles.slice(0, 5).map((f, i) => (
                                  <motion.div
                                     key={i}
                                     initial={{ scale: 0, y: 20, rotate: 0 }}
                                     animate={{ scale: 1, y: 0, rotate: (i - (Math.min(uploadedFiles.length, 5) - 1) / 2) * 8 }}
                                     className="absolute w-12 h-16 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col items-center justify-center gap-1 origin-bottom transition-transform hover:-translate-y-2 z-10"
                                     style={{ left: `calc(50% - 24px + ${i * 0}px)` }}
                                  >
                                     {f.type === 'image' ? <ImageIcon className="w-5 h-5 text-black" /> : <FileText className="w-5 h-5 text-black" />}
                                     <div className="w-6 h-0.5 bg-gray-100 rounded-full" />
                                  </motion.div>
                               ))}
                            </div>
                            
                            <div className="bg-white/90 backdrop-blur shadow-sm border border-gray-200 rounded-full pl-3 pr-1 py-1 flex items-center gap-2 pointer-events-auto mb-3">
                               <span className="text-[10px] font-bold text-gray-700">已选 {uploadedFiles.length} 个文件</span>
                               <button 
                                  onClick={(e) => { e.stopPropagation(); setUploadedFiles([]); }} 
                                  className="w-5 h-5 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                               >
                                  <X className="w-3 h-3" />
                               </button>
                            </div>

                            <button 
                               onClick={(e) => { e.stopPropagation(); startAnalysis(); }}
                               className="pointer-events-auto bg-black text-[#CCFF00] px-5 py-2.5 rounded-xl text-xs font-bold shadow-xl shadow-gray-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group/btn animate-in zoom-in duration-300"
                            >
                               <Sparkles className="w-3.5 h-3.5 fill-current" />
                               开始 AI 解析与填充
                               <ArrowRight className="w-3 h-3 opacity-50 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                            
                            {/* Add More Button (Bottom Right) */}
                            <div className="absolute bottom-3 right-3 pointer-events-auto">
                               <div className="relative">
                                  <button className="w-8 h-8 bg-white border border-gray-200 shadow-sm rounded-full flex items-center justify-center text-gray-500 hover:text-black hover:border-black transition-colors">
                                     <Plus className="w-4 h-4" />
                                  </button>
                                  <input 
                                     type="file" 
                                     multiple 
                                     className="absolute inset-0 opacity-0 cursor-pointer"
                                     onChange={handleFileUpload}
                                  />
                               </div>
                            </div>
                         </motion.div>
                      )}
                   </AnimatePresence>
                </div>
                
                {/* Progress Overlay with 3-Step Visualization */}
                <AnimatePresence>
                  {analyzing && (
                    <motion.div 
                      initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                      animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
                      exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                      className="absolute inset-0 z-30 bg-white/95 flex flex-col items-center justify-center p-4"
                    >
                       <div className="w-full max-w-[200px] space-y-4">
                           {/* Step 1: Upload */}
                           <div className="flex items-center gap-3 opacity-50">
                               <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                   <Check className="w-3.5 h-3.5 text-black" />
                               </div>
                               <span className="text-xs font-bold text-gray-500 line-through">资料上传完成</span>
                           </div>
                           
                           {/* Connector */}
                           <div className="ml-3 w-0.5 h-4 bg-gray-100"></div>

                           {/* Step 2: Analysis */}
                           <div className="flex items-center gap-3">
                               <div className="relative shrink-0">
                                   <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center relative z-10">
                                       <Sparkles className="w-3.5 h-3.5 text-[#CCFF00] animate-pulse" />
                                   </div>
                                   <div className="absolute inset-0 bg-black rounded-full animate-ping opacity-10"></div>
                               </div>
                               <div className="flex flex-col">
                                   <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold text-gray-900">AI 深度解析中</span>
                                      <span className="text-[10px] text-black font-mono bg-[#CCFF00] px-1 rounded">{analysisProgress}%</span>
                                   </div>
                                   <div className="w-24 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                      <motion.div 
                                         className="h-full bg-black rounded-full" 
                                         initial={{ width: 0 }}
                                         animate={{ width: `${analysisProgress}%` }}
                                      />
                                   </div>
                               </div>
                           </div>
                           
                           {/* Connector */}
                           <div className="ml-3 w-0.5 h-4 bg-gray-100"></div>

                           {/* Step 3: Filling */}
                           <div className={`flex items-center gap-3 transition-opacity duration-500 ${analysisProgress > 80 ? 'opacity-100' : 'opacity-40'}`}>
                               <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${analysisProgress > 90 ? 'bg-black' : 'bg-gray-100'}`}>
                                   {analysisProgress >= 100 ? (
                                       <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                                   ) : (
                                       <Wand2 className={`w-3.5 h-3.5 ${analysisProgress > 90 ? 'text-[#CCFF00]' : 'text-gray-400'}`} />
                                   )}
                               </div>
                               <span className={`text-xs font-bold ${analysisProgress > 90 ? 'text-gray-900' : 'text-gray-400'}`}>智能填充表单</span>
                           </div>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>
       </div>
    </div>
  );
}