// 上架配置中心 - 进货清单侧入口（3步配置抽屉）
// 注意：商品库存数据为前端 mock，未接真实库存表 / 库存流水 / 采购订单关联。
// 保存/上架操作仅为前端演示，不写入任何持久化存储。
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Store,
  Tag,
  Image as ImageIcon,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  Package,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { toast } from 'sonner';

interface ListingConfigCenterProps {
  open: boolean;
  onClose: () => void;
  product: {
    id?: string;
    name: string;
    image: string;
    myStock?: number;
    bulkPrice?: number;
    dropshipPrice?: number;
    cpsCommission?: number;
    supplyMethods?: string[];
    paymentChannels?: string[];
    price?: number;
  } | null;
  userRole?: 'platform' | 'agent';
  onSave?: (config: any) => void;
}

type CPSFulfillmentStrategy = 'auto-platform' | 'smart' | 'manual';

function initRetailPrice(product: ListingConfigCenterProps['product']): number {
  if (!product) return 128;
  if (product.price) return product.price;
  if (product.bulkPrice) return Math.round(product.bulkPrice * 1.8);
  return 128;
}

export function ListingConfigCenter({
  open,
  onClose,
  product,
  userRole = 'agent',
  onSave,
}: ListingConfigCenterProps) {
  const [retailPrice, setRetailPrice] = useState<number>(() => initRetailPrice(product));
  const [lowStockAlert, setLowStockAlert] = useState(5);
  const [operationTags, setOperationTags] = useState<string[]>([]);
  const [selfChannels, setSelfChannels] = useState<string[]>(['self_miniapp']);
  const [cpsChannels, setCpsChannels] = useState<string[]>([]);
  const [cpsStrategies, setCpsStrategies] = useState<Record<string, CPSFulfillmentStrategy>>({});
  const [currentStep, setCurrentStep] = useState(1);

  // Reset all config state when a different product is opened
  useEffect(() => {
    if (open && product) {
      setRetailPrice(initRetailPrice(product));
      setLowStockAlert(5);
      setOperationTags([]);
      setSelfChannels(['self_miniapp']);
      setCpsChannels([]);
      setCpsStrategies({});
      setCurrentStep(1);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, product?.id]);

  if (!open || !product) return null;

  const bulkPrice = product.bulkPrice || product.price || 65;
  const dropshipPrice = product.dropshipPrice || bulkPrice * 1.3;
  const cpsCommission = product.cpsCommission || 28;
  const myStock = product.myStock || 0;

  const safeRetail = Math.max(retailPrice, bulkPrice + 1);
  const profit = safeRetail - bulkPrice;
  const profitMargin = ((profit / safeRetail) * 100).toFixed(1);

  const cpsOptions = [
    { id: 'taobao', name: '淘宝CPS', commission: cpsCommission, color: '#FF6A00' },
    { id: 'jd', name: '京东CPS', commission: Math.round(cpsCommission * 1.15), color: '#E3393C' },
    { id: 'pdd', name: '拼多多CPS', commission: Math.round(cpsCommission * 0.9), color: '#E02E24' },
    { id: 'douyin', name: '抖音CPS', commission: Math.round(cpsCommission * 1.07), color: '#000000' },
  ];

  const operationTagOptions = [
    { id: 'profit', name: '利润品', color: 'bg-green-100 text-green-700 border-green-300' },
    { id: 'traffic', name: '引流品', color: 'bg-blue-100 text-blue-700 border-blue-300' },
    { id: 'repurchase', name: '复购品', color: 'bg-purple-100 text-purple-700 border-purple-300' },
    { id: 'daily-deal', name: '每日团购', color: 'bg-orange-100 text-orange-700 border-orange-300' },
    { id: 'flash-sale', name: '每日秒杀', color: 'bg-red-100 text-red-700 border-red-300' },
    { id: 'gift', name: '赠品', color: 'bg-pink-100 text-pink-700 border-pink-300' },
    { id: 'threshold', name: '门槛', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  ];

  const toggleCpsChannel = (channelId: string) => {
    if (cpsChannels.includes(channelId)) {
      setCpsChannels(cpsChannels.filter(id => id !== channelId));
      const next = { ...cpsStrategies };
      delete next[channelId];
      setCpsStrategies(next);
    } else {
      setCpsChannels([...cpsChannels, channelId]);
      setCpsStrategies({ ...cpsStrategies, [channelId]: 'smart' });
    }
  };

  const setCpsStrategy = (channelId: string, strategy: CPSFulfillmentStrategy) => {
    setCpsStrategies({ ...cpsStrategies, [channelId]: strategy });
  };

  const toggleOperationTag = (tag: string) => {
    setOperationTags(
      operationTags.includes(tag) ? operationTags.filter(t => t !== tag) : [...operationTags, tag]
    );
  };

  const handleSave = () => {
    const config = {
      productId: product.id,
      retailPrice: safeRetail,
      lowStockAlert,
      operationTags,
      selfChannels,
      cpsChannels,
      cpsStrategies,
      listed: true,
    };
    onSave?.(config);
    toast.success('上架配置已保存（演示模式，未写入真实库存/订单系统）');
    onClose();
  };

  const steps = ['定价', '渠道', '素材'];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[201] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 顶部标题栏 */}
            <div className="bg-gradient-to-r from-[#CCFF00] to-[#99FF00] px-4 py-4 flex items-center justify-between shrink-0">
              <button
                onClick={onClose}
                className="flex items-center gap-2 text-black hover:opacity-80 transition-opacity"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-bold text-sm">返回</span>
              </button>
              <h2 className="font-black text-base text-black">上架配置中心</h2>
              <div className="w-16" />
            </div>

            {/* 商品信息卡 */}
            <div className="bg-white border-b border-gray-200 p-4 shrink-0">
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 shrink-0 bg-gray-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-1">{product.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      库存 {myStock} 件
                    </span>
                    <span>批发 ¥{bulkPrice}</span>
                    <span>代发 ¥{dropshipPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 步骤指示器 */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 shrink-0">
              <div className="flex items-center justify-between">
                {steps.map((label, i) => {
                  const step = i + 1;
                  const active = currentStep === step;
                  const done = currentStep > step;
                  return (
                    <div key={step} className="flex items-center gap-1">
                      <div className={`flex items-center gap-1.5 ${active ? 'text-black' : done ? 'text-gray-500' : 'text-gray-400'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                          active ? 'bg-black text-[#CCFF00]' : done ? 'bg-gray-400 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                          {done ? '✓' : step}
                        </div>
                        <span className="text-xs font-bold">{label}</span>
                      </div>
                      {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-gray-300 ml-1" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 配置内容 */}
            <div className="flex-1 overflow-y-auto">

              {/* Step 1: 定价 */}
              {currentStep === 1 && (
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#CCFF00]" />
                      设置零售价
                    </h3>

                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200 mb-3">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-gray-600">零售价</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setRetailPrice(Math.max(bulkPrice + 1, retailPrice - 10))}
                            className="w-7 h-7 rounded-md bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <div className="flex items-baseline gap-0.5">
                            <span className="text-xs text-gray-500">¥</span>
                            <input
                              type="number"
                              value={retailPrice}
                              onChange={(e) => setRetailPrice(Number(e.target.value))}
                              className="w-20 text-2xl font-black text-green-600 bg-transparent text-center border-none outline-none"
                            />
                          </div>
                          <button
                            onClick={() => setRetailPrice(retailPrice + 10)}
                            className="w-7 h-7 rounded-md bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setRetailPrice(Math.round(bulkPrice * 1.5))}
                          className="px-2 py-1 bg-white rounded-md text-xs font-bold text-gray-700 hover:bg-gray-50"
                        >
                          1.5× 成本
                        </button>
                        <button
                          onClick={() => setRetailPrice(Math.round(bulkPrice * 2))}
                          className="px-2 py-1 bg-white rounded-md text-xs font-bold text-gray-700 hover:bg-gray-50"
                        >
                          2× 成本
                        </button>
                        <button
                          onClick={() => setRetailPrice(Math.round(bulkPrice * 2.5))}
                          className="px-2 py-1 bg-white rounded-md text-xs font-bold text-gray-700 hover:bg-gray-50"
                        >
                          2.5× 成本
                        </button>
                      </div>
                    </div>

                    {/* 利润预览 */}
                    <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">批发成本</span>
                        <span className="font-mono text-gray-800">¥{bulkPrice}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">代发成本</span>
                        <span className="font-mono text-gray-800">¥{dropshipPrice}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs border-t border-gray-200 pt-1.5">
                        <span className="text-gray-500">预计利润</span>
                        <span className="font-mono font-bold text-green-600">¥{profit.toFixed(0)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">毛利率</span>
                        <span className="font-mono font-bold text-green-600">{profitMargin}%</span>
                      </div>
                    </div>
                  </div>

                  {/* D1-D5 渠道价梯度 */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-purple-500" />
                      D1-D5 渠道价梯度
                    </h3>
                    <div className="bg-purple-50 rounded-lg border border-purple-200 overflow-hidden">
                      <div className="grid grid-cols-3 px-3 py-1.5 bg-purple-100 text-[10px] font-bold text-purple-700">
                        <span>等级</span><span>角色</span><span className="text-right">渠道价</span>
                      </div>
                      {[
                        { level: 'D1', label: '城市合伙人', rate: 0.70 },
                        { level: 'D2', label: '区域渠道商', rate: 0.77 },
                        { level: 'D3', label: '地区渠道商', rate: 0.84 },
                        { level: 'D4', label: '普通渠道', rate: 0.90 },
                        { level: 'D5', label: '零售用户', rate: 1.00 },
                      ].map(({ level, label, rate }) => (
                        <div key={level} className="grid grid-cols-3 px-3 py-2 border-t border-purple-100 text-xs">
                          <span className="font-black text-purple-700">{level}</span>
                          <span className="text-gray-600">{label}</span>
                          <span className="text-right font-mono font-bold text-gray-900">
                            ¥{(safeRetail * rate).toFixed(0)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">渠道价以零售价为基准自动计算，调整零售价后同步更新</p>
                  </div>

                  {/* 库存预警 */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                      库存预警线
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-600">低于</span>
                      <input
                        type="number"
                        value={lowStockAlert}
                        onChange={(e) => setLowStockAlert(Number(e.target.value))}
                        className="w-16 px-2 py-1 border border-gray-300 rounded-md text-center font-mono font-bold text-sm"
                      />
                      <span className="text-xs text-gray-600">件时提醒补货</span>
                    </div>
                  </div>

                  {/* 运营标签 */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-pink-500" />
                      运营标签
                    </h3>
                    <div className="bg-pink-50 rounded-lg p-3 border border-pink-200">
                      <p className="text-xs text-pink-600 mb-2">为商品打标，方便批量管理和数据分析</p>
                      <div className="flex flex-wrap gap-2">
                        {operationTagOptions.map((tag) => {
                          const selected = operationTags.includes(tag.id);
                          return (
                            <button
                              key={tag.id}
                              onClick={() => toggleOperationTag(tag.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                                selected ? tag.color : 'bg-white text-gray-600 border-gray-300 hover:border-pink-300'
                              }`}
                            >
                              {tag.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: 渠道 + CPS */}
              {currentStep === 2 && (
                <div className="p-4 space-y-4">
                  {/* 自营收单 */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Store className="w-4 h-4 text-blue-500" />
                      自营收单渠道
                    </h3>
                    <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selfChannels.includes('self_miniapp')}
                        onChange={() =>
                          setSelfChannels(
                            selfChannels.includes('self_miniapp')
                              ? selfChannels.filter(c => c !== 'self_miniapp')
                              : [...selfChannels, 'self_miniapp']
                          )
                        }
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-bold text-sm text-gray-900">自营小程序</div>
                        <div className="text-xs text-gray-500">
                          直接收款 · 有库存（{myStock}件）从库存发货，无库存走代发
                        </div>
                      </div>
                      <div className="text-xs font-bold text-green-600">¥{safeRetail}</div>
                    </label>
                  </div>

                  {/* CPS推广 */}
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-purple-500" />
                      CPS推广渠道
                    </h3>
                    <div className="space-y-3">
                      {cpsOptions.map((platform) => {
                        const isSelected = cpsChannels.includes(platform.id);
                        const strategy = cpsStrategies[platform.id] || 'smart';

                        return (
                          <div key={platform.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            <label className="flex items-center gap-3 p-3 bg-white hover:bg-gray-50 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleCpsChannel(platform.id)}
                                className="w-4 h-4"
                              />
                              <div className="flex-1">
                                <div className="font-bold text-sm text-gray-900">{platform.name}</div>
                                <div className="text-xs text-gray-500">佣金 ¥{platform.commission}/单</div>
                              </div>
                            </label>

                            {isSelected && (
                              <div className="bg-gray-50 p-3 border-t border-gray-200 space-y-2">
                                <div className="text-xs font-bold text-gray-700 mb-1">履约策略</div>

                                <label className="flex items-start gap-2 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={`strategy-${platform.id}`}
                                    checked={strategy === 'auto-platform'}
                                    onChange={() => setCpsStrategy(platform.id, 'auto-platform')}
                                    className="mt-0.5"
                                  />
                                  <div>
                                    <div className="text-xs font-bold text-gray-900">自动履约（平台发货）</div>
                                    <div className="text-xs text-gray-500">订单全部提交平台，赚佣金 ¥{platform.commission}</div>
                                  </div>
                                </label>

                                <label className="flex items-start gap-2 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={`strategy-${platform.id}`}
                                    checked={strategy === 'smart'}
                                    onChange={() => setCpsStrategy(platform.id, 'smart')}
                                    className="mt-0.5"
                                  />
                                  <div>
                                    <div className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                      智能决策
                                      <span className="px-1 py-0.5 bg-[#CCFF00] text-black rounded text-[9px] font-black">推荐</span>
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      有库存：截留自己发货赚利润 ¥{profit.toFixed(0)}<br />
                                      无库存：平台发货赚佣金 ¥{platform.commission}
                                    </div>
                                  </div>
                                </label>

                                <label className="flex items-start gap-2 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={`strategy-${platform.id}`}
                                    checked={strategy === 'manual'}
                                    onChange={() => setCpsStrategy(platform.id, 'manual')}
                                    className="mt-0.5"
                                  />
                                  <div>
                                    <div className="text-xs font-bold text-gray-900">手动决策</div>
                                    <div className="text-xs text-gray-500">每笔订单弹窗确认</div>
                                  </div>
                                </label>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 配置总结 */}
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                    <div className="text-xs font-bold text-blue-900 mb-2">配置总结</div>
                    <div className="space-y-1 text-xs text-blue-800">
                      <div>零售价 ¥{safeRetail} · 利润 ¥{profit.toFixed(0)} ({profitMargin}%)</div>
                      {selfChannels.length > 0 && <div>自营小程序 · 库存 {myStock} 件</div>}
                      {cpsChannels.length > 0 && (
                        <div>CPS：{cpsChannels.map(id => cpsOptions.find(p => p.id === id)?.name).join('、')}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: 素材 */}
              {currentStep === 3 && (
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-pink-500" />
                      商品素材
                    </h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => toast('AI文案生成功能演示中，未接真实 AI 服务')}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#CCFF00] transition-colors"
                      >
                        <Sparkles className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <div className="text-sm font-bold text-gray-600">生成 AI 推广文案</div>
                        <div className="text-xs text-gray-400 mt-1">演示模式</div>
                      </button>
                      <button
                        onClick={() => toast('图片上传功能演示中，未接真实存储服务')}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#CCFF00] transition-colors"
                      >
                        <ImageIcon className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <div className="text-sm font-bold text-gray-600">上传商品主图</div>
                        <div className="text-xs text-gray-400 mt-1">演示模式</div>
                      </button>
                    </div>
                  </div>

                  {/* 已有主图预览 */}
                  {product.image && (
                    <div>
                      <p className="text-xs font-bold text-gray-700 mb-2">当前商品图</p>
                      <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 底部操作栏 */}
            <div className="bg-white border-t border-gray-200 p-4 shrink-0">
              <div className="flex items-center gap-2">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-200 transition-colors"
                  >
                    上一步
                  </button>
                )}
                {currentStep < 3 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="flex-1 py-3 rounded-xl bg-black text-[#CCFF00] text-sm font-black hover:bg-gray-900 transition-colors"
                  >
                    下一步
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#CCFF00] to-[#99FF00] text-black text-sm font-black hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    保存并上架
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
