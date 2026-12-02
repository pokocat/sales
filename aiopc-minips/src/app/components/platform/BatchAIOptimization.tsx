import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  CheckCircle,
  Clock,
  Zap,
  TrendingUp,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  DollarSign,
  Video,
  Package,
  Play,
  Pause,
  SkipForward,
  AlertCircle,
  Download,
  Eye,
  ChevronRight,
  Loader2,
  Award,
  Target,
  Rocket,
  Cpu,
  Scan,
  Database,
  Layers,
  Wand2
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  image?: string;
  aiScore: number;
  completeness: number;
  [key: string]: any;
}

interface OptimizationDimension {
  id: string;
  name: string;
  description: string;
  icon: any;
  progress: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  estimatedTime: number; // in milliseconds for simulation
}

interface BatchAIOptimizationProps {
  products: Product[];
  selectedProductIds: string[];
  onClose: () => void;
  onComplete?: (optimizedProducts: string[]) => void;
}

export function BatchAIOptimization({ products, selectedProductIds, onClose, onComplete }: BatchAIOptimizationProps) {
  // Filter only selected products
  const selectedProducts = products.filter(p => selectedProductIds.includes(p.id));

  const [currentStep, setCurrentStep] = useState<'setup' | 'processing' | 'completed'>('setup');
  const [selectedDimensions, setSelectedDimensions] = useState<string[]>([
    'basicInfo',
    'mainImages',
    'detailImages',
    'momentsMaterial',
    'pricingStrategy',
    'productVideo'
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);
  
  // Dimensions definition
  const [dimensions, setDimensions] = useState<OptimizationDimension[]>([
    {
      id: 'basicInfo',
      name: '智能改写',
      description: '优化标题与描述',
      icon: FileText,
      progress: 0,
      status: 'pending',
      estimatedTime: 800
    },
    {
      id: 'mainImages',
      name: '视觉增强',
      description: '提升主图质感',
      icon: ImageIcon,
      progress: 0,
      status: 'pending',
      estimatedTime: 1200
    },
    {
      id: 'detailImages',
      name: '详情重构',
      description: '生成营销详情页',
      icon: Layers,
      progress: 0,
      status: 'pending',
      estimatedTime: 1500
    },
    {
      id: 'momentsMaterial',
      name: '种草文案',
      description: '生成朋友圈素材',
      icon: MessageSquare,
      progress: 0,
      status: 'pending',
      estimatedTime: 600
    },
    {
      id: 'pricingStrategy',
      name: '定价模型',
      description: 'AI 竞争定价分析',
      icon: DollarSign,
      progress: 0,
      status: 'pending',
      estimatedTime: 500
    },
    {
      id: 'productVideo',
      name: '短视频生成',
      description: '合成带货短视频',
      icon: Video,
      progress: 0,
      status: 'pending',
      estimatedTime: 2000
    }
  ]);

  const [completedProducts, setCompletedProducts] = useState<string[]>([]);
  const [failedProducts, setFailedProducts] = useState<string[]>([]);
  const processingRef = useRef<boolean>(false);

  // Stats
  const totalItems = selectedProducts.length;
  const currentProduct = selectedProducts[currentProductIndex];

  // Simulation Logic
  useEffect(() => {
    let mounted = true;

    const processQueue = async () => {
      if (currentStep !== 'processing' || !mounted) return;
      
      processingRef.current = true;

      for (let i = 0; i < selectedProducts.length; i++) {
        if (!mounted) break;
        if (completedProducts.includes(selectedProducts[i].id)) continue;
        
        setCurrentProductIndex(i);
        
        // Wait if paused
        while (isPaused && mounted) {
          await new Promise(r => setTimeout(r, 500));
        }

        // Process each dimension
        const activeDimensions = dimensions.filter(d => selectedDimensions.includes(d.id));
        
        for (const dim of activeDimensions) {
           if (!mounted) break;
           
           // Update dimension status to processing
           setDimensions(prev => prev.map(d => 
             d.id === dim.id ? { ...d, status: 'processing', progress: 0 } : d
           ));

           // Simulate progress
           const steps = 10;
           for (let step = 1; step <= steps; step++) {
             if (!mounted) break;
             await new Promise(r => setTimeout(r, dim.estimatedTime / steps));
             setDimensions(prev => prev.map(d => 
               d.id === dim.id ? { ...d, progress: step * 10 } : d
             ));
           }

           // Mark dimension as completed
           setDimensions(prev => prev.map(d => 
             d.id === dim.id ? { ...d, status: 'completed', progress: 100 } : d
           ));
        }

        // Product completed
        if (mounted) {
          setCompletedProducts(prev => [...prev, selectedProducts[i].id]);
          setOverallProgress(((i + 1) / totalItems) * 100);
          
          // Reset dimensions for next product
          if (i < totalItems - 1) {
             setDimensions(prev => prev.map(d => ({
               ...d, 
               status: 'pending',
               progress: 0
             })));
          }
        }
      }
      
      if (mounted) {
        setIsProcessing(false);
        setCurrentStep('completed');
        if (onComplete) {
           onComplete(selectedProducts.map(p => p.id));
        }
      }
    };

    if (isProcessing && !processingRef.current) {
      processQueue();
    }

    return () => {
      mounted = false;
    };
  }, [isProcessing, isPaused, currentStep, selectedProducts, completedProducts, onComplete, dimensions, selectedDimensions, totalItems]);


  // Timer for elapsed time
  const [elapsedTime, setElapsedTime] = useState(0);
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isProcessing && !isPaused) {
      interval = setInterval(() => {
        setElapsedTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isProcessing, isPaused]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleDimension = (id: string) => {
    setSelectedDimensions(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white/50 backdrop-blur-xl z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-900 rounded-lg shadow-lg shadow-gray-200">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">批量 AI 智能优化</h2>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>选定 {selectedProducts.length} 个商品</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span>预计耗时 {Math.ceil(selectedProducts.length * 5.5)} 秒</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SETUP */}
            {currentStep === 'setup' && (
              <motion.div 
                key="setup"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Dimensions Selection */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                      <Target className="w-4 h-4 text-purple-600" />
                      优化维度配置
                    </h3>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => setSelectedDimensions(dimensions.map(d => d.id))}
                        className="text-xs text-purple-600 hover:bg-purple-50 px-2 py-1 rounded transition-colors"
                      >
                        全选
                      </button>
                      <button 
                        onClick={() => setSelectedDimensions([])}
                        className="text-xs text-gray-500 hover:bg-gray-100 px-2 py-1 rounded transition-colors"
                      >
                        清空
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {dimensions.map(dim => {
                      const isSelected = selectedDimensions.includes(dim.id);
                      const Icon = dim.icon;
                      
                      return (
                        <div 
                          key={dim.id}
                          onClick={() => toggleDimension(dim.id)}
                          className={`
                            relative cursor-pointer group rounded-xl p-4 border transition-all duration-200
                            ${isSelected 
                              ? 'bg-white border-purple-500 shadow-lg shadow-purple-100 ring-1 ring-purple-500/20' 
                              : 'bg-white border-gray-100 hover:border-purple-200 hover:shadow-md'
                            }
                          `}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className={`
                              p-2 rounded-lg transition-colors
                              ${isSelected ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-500 group-hover:bg-purple-50 group-hover:text-purple-500'}
                            `}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className={`
                              w-5 h-5 rounded-full border flex items-center justify-center transition-colors
                              ${isSelected ? 'bg-purple-500 border-purple-500' : 'border-gray-300'}
                            `}>
                              {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                            </div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{dim.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{dim.description}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Selected Products Preview */}
                <section>
                  <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    待优化商品清单
                  </h3>
                  <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                    <div className="max-h-[240px] overflow-y-auto p-2 space-y-2 custom-scrollbar">
                      {selectedProducts.map((product, idx) => (
                        <div key={product.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                          <span className="text-xs font-mono text-gray-400 w-6 text-center">{idx + 1}</span>
                          <div className="w-10 h-10 rounded-md bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                             {product.image ? (
                               <img src={product.image} className="w-full h-full object-cover" alt="" />
                             ) : (
                               <div className="w-full h-full flex items-center justify-center text-gray-300">
                                 <ImageIcon className="w-5 h-5" />
                               </div>
                             )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{product.name}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                                当前评分: {product.aiScore}
                              </span>
                              <span className="text-[10px] text-green-600 flex items-center gap-0.5">
                                <TrendingUp className="w-3 h-3" />
                                预期 +15%
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {/* STEP 2: PROCESSING */}
            {currentStep === 'processing' && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 h-full flex flex-col"
              >
                {/* Main Progress Circle */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-6">
                  <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="48" cy="48" r="40" className="stroke-gray-100" strokeWidth="8" fill="none" />
                      <circle 
                        cx="48" cy="48" r="40" 
                        className="stroke-purple-600 transition-all duration-300 ease-linear" 
                        strokeWidth="8" 
                        fill="none" 
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * overallProgress) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-bold text-gray-900">{Math.round(overallProgress)}%</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">AI 正在深度优化商品...</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      正在处理: <span className="text-purple-600 font-medium">{currentProduct?.name}</span>
                    </p>
                    <div className="flex gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded">
                        <Clock className="w-3.5 h-3.5" />
                        耗时: {formatTime(elapsedTime)}
                      </div>
                      <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded">
                        <Package className="w-3.5 h-3.5" />
                        进度: {currentProductIndex + 1}/{totalItems}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Processing Details */}
                <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">实时处理日志</h4>
                  </div>
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {dimensions.filter(d => selectedDimensions.includes(d.id)).map(dim => (
                       <div key={dim.id} className="flex items-center gap-4">
                         <div className={`
                           w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
                           ${dim.status === 'completed' ? 'bg-green-100 text-green-600' : 
                             dim.status === 'processing' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-400'}
                         `}>
                           {dim.status === 'completed' ? <CheckCircle className="w-5 h-5" /> : 
                            dim.status === 'processing' ? <Loader2 className="w-5 h-5 animate-spin" /> : 
                            <dim.icon className="w-4 h-4" />}
                         </div>
                         <div className="flex-1">
                           <div className="flex justify-between mb-1">
                             <span className={`text-sm font-medium ${dim.status === 'pending' ? 'text-gray-400' : 'text-gray-900'}`}>{dim.name}</span>
                             <span className="text-xs text-gray-500">{dim.progress}%</span>
                           </div>
                           <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                             <motion.div 
                               className={`h-full rounded-full ${dim.status === 'completed' ? 'bg-green-500' : 'bg-purple-600'}`}
                               initial={{ width: 0 }}
                               animate={{ width: `${dim.progress}%` }}
                               transition={{ duration: 0.2 }}
                             />
                           </div>
                         </div>
                       </div>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-4">
                   <button 
                     onClick={() => setIsPaused(!isPaused)}
                     className="px-6 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg shadow-sm font-medium flex items-center gap-2 transition-colors"
                   >
                     {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                     {isPaused ? '继续处理' : '暂停'}
                   </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: COMPLETED */}
            {currentStep === 'completed' && (
              <motion.div 
                key="completed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4 relative">
                  <div className="absolute inset-0 bg-green-500 rounded-full opacity-20 animate-ping"></div>
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">优化任务已完成</h3>
                  <p className="text-gray-500">
                    成功优化 {completedProducts.length} 个商品，耗时 {formatTime(elapsedTime)}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-2xl font-bold text-purple-600">
                      +{Math.floor(Math.random() * 10) + 15}%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">流量曝光预估</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">
                      +{Math.floor(Math.random() * 8) + 12}%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">点击率预估</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-2xl font-bold text-green-600">
                      98.5
                    </div>
                    <div className="text-xs text-gray-500 mt-1">平均 AI 评分</div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button 
                    onClick={onClose}
                    className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                  >
                    关闭窗口
                  </button>
                  <button 
                    onClick={onClose}
                    className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium shadow-lg shadow-gray-200 transition-all flex items-center gap-2"
                  >
                    <Rocket className="w-4 h-4" />
                    查看优化结果
                  </button>
                </div>
              </motion.div>
            )}
            
          </AnimatePresence>
        </div>

        {/* Footer Actions (Only for Setup) */}
        {currentStep === 'setup' && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 z-10">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 text-gray-600 hover:bg-gray-200 hover:text-gray-900 rounded-xl font-medium transition-colors"
            >
              取消
            </button>
            <button 
              onClick={() => {
                setIsProcessing(true);
                setCurrentStep('processing');
              }}
              disabled={selectedDimensions.length === 0}
              className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold shadow-lg shadow-purple-900/10 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Wand2 className="w-4 h-4" />
              马上开始优化
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}