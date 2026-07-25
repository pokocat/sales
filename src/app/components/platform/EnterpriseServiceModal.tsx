import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  X,
  Shield,
  Zap,
  Crown,
  CheckCircle,
  Building,
  Calendar,
  User,
  TrendingUp,
  Clock,
  Loader,
  Sparkles,
  Award,
  Lock,
  AlertTriangle
} from 'lucide-react';

interface EnterpriseServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  supplier: { companyName: string };
  hasBasicQuery: boolean;
  hasEnterpriseAccess: boolean;
  isQuerying: boolean;
  enterpriseData: any;
  onBasicQuery: () => void;
  onUpgrade: () => void;
}

export function EnterpriseServiceModal({
  isOpen,
  onClose,
  supplier,
  hasBasicQuery,
  hasEnterpriseAccess,
  isQuerying,
  enterpriseData,
  onBasicQuery,
  onUpgrade
}: EnterpriseServiceModalProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* 头部 */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold">AI企业信誉查询</h3>
                <p className="text-xs opacity-90">{supplier.companyName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          {!hasBasicQuery ? (
            /* 未查询状态 */
            <div className="space-y-4">
              {/* 基础查询 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">基础查询</h4>
                      <p className="text-xs text-gray-600">获取企业工商基础信息</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">¥199</div>
                    <p className="text-xs text-gray-500">单次查询</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <Building className="w-5 h-5 text-blue-600" />
                    <span className="text-xs text-gray-700">注册资本</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <span className="text-xs text-gray-700">成立时间</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-600" />
                    <span className="text-xs text-gray-700">法人代表</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    <span className="text-xs text-gray-700">经营状态</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                    <span className="text-xs text-gray-700">员工规模</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-600" />
                    <span className="text-xs text-gray-700">经营年限</span>
                  </div>
                </div>

                <button
                  onClick={onBasicQuery}
                  disabled={isQuerying}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isQuerying ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      查询中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      立即查询
                    </>
                  )}
                </button>
              </div>

              {/* 企业级服务 */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Crown className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 flex items-center gap-2">
                        企业级年度会员
                        <span className="px-2 py-0.5 bg-amber-500 text-white text-xs rounded">推荐</span>
                      </h4>
                      <p className="text-xs text-gray-600">无限次查询 + 完整数据 + AI分析</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-amber-600">¥9,999</div>
                    <p className="text-xs text-amber-700">省98%费用</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    无限次企业信誉查询
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    完整工商信息
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    专利、商标数据
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    诉讼、违规记录
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    财务数据分析
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    AI智能风险评估
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    实时监控预警
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    专属客户经理
                  </div>
                </div>

                <button
                  onClick={onUpgrade}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  立即开通企业级会员
                </button>
              </div>
            </div>
          ) : (
            /* 已查询状态 */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {enterpriseData && (
                <>
                  {/* 信用评分 */}
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="w-6 h-6 text-amber-600" />
                          <h4 className="font-bold text-gray-900">企业信用评分</h4>
                        </div>
                        <p className="text-xs text-gray-600">基于多维度数据的综合评估</p>
                      </div>
                      <div className="text-right">
                        <div className="text-5xl font-bold text-amber-600">{enterpriseData.creditScore}</div>
                        <div className="mt-1 px-3 py-1 bg-amber-500 text-white rounded-full text-sm font-semibold inline-block">
                          {enterpriseData.creditLevel}级
                        </div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${enterpriseData.creditScore}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500"
                      />
                    </div>
                  </div>

                  {/* 基础信息 */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Building className="w-5 h-5 text-blue-600" />
                      企业工商信息
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">注册资本</div>
                        <div className="font-semibold text-gray-900">{enterpriseData.registeredCapital}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">成立时间</div>
                        <div className="font-semibold text-gray-900">{enterpriseData.establishmentDate}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">经营年限</div>
                        <div className="font-semibold text-gray-900">{enterpriseData.operatingYears}年</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">法人代表</div>
                        <div className="font-semibold text-gray-900">{enterpriseData.legalPerson}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">经营状态</div>
                        <div className="font-semibold text-green-600">{enterpriseData.businessStatus}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">员工规模</div>
                        <div className="font-semibold text-gray-900">{enterpriseData.employees}</div>
                      </div>
                    </div>
                  </div>

                  {/* 高级信息 */}
                  {!hasEnterpriseAccess ? (
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border-2 border-dashed border-gray-300 relative overflow-hidden min-h-[300px]">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-sm flex items-center justify-center z-10">
                        <div className="text-center">
                          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                          <h4 className="font-bold text-gray-700 mb-2">高级数据已锁定</h4>
                          <p className="text-sm text-gray-600 mb-4">开通企业级会员查看完整信息</p>
                          <button
                            onClick={onUpgrade}
                            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                          >
                            立即解锁
                          </button>
                        </div>
                      </div>
                      <div className="opacity-20 blur-sm grid grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div key={i} className="bg-white rounded-lg p-3">
                            <div className="h-3 bg-gray-200 rounded mb-2 w-20"></div>
                            <div className="h-5 bg-gray-300 rounded w-16"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* 知识产权 */}
                      <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Award className="w-5 h-5 text-purple-600" />
                          知识产权
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-purple-50 rounded-lg p-4">
                            <div className="text-xs text-purple-600 mb-1">专利数量</div>
                            <div className="text-2xl font-bold text-purple-700">{enterpriseData.patents}个</div>
                          </div>
                          <div className="bg-indigo-50 rounded-lg p-4">
                            <div className="text-xs text-indigo-600 mb-1">商标数量</div>
                            <div className="text-2xl font-bold text-indigo-700">{enterpriseData.trademarks}个</div>
                          </div>
                        </div>
                      </div>

                      {/* 风险提示 */}
                      <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          风险提示
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                            <div className="text-xs text-green-600 mb-1">诉讼记录</div>
                            <div className="text-2xl font-bold text-green-700">{enterpriseData.lawsuits}起</div>
                            <div className="text-xs text-green-600 mt-1">无风险</div>
                          </div>
                          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                            <div className="text-xs text-green-600 mb-1">违规记录</div>
                            <div className="text-2xl font-bold text-green-700">{enterpriseData.violations}起</div>
                            <div className="text-xs text-green-600 mt-1">无风险</div>
                          </div>
                        </div>
                      </div>

                      {/* 财务状况 */}
                      <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          财务状况
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="text-xs text-gray-500 mb-1">年营收规模</div>
                            <div className="font-semibold text-gray-900">{enterpriseData.yearRevenue}</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="text-xs text-gray-500 mb-1">盈利状态</div>
                            <div className="font-semibold text-green-600">{enterpriseData.profitStatus}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 底部操作 */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        onClose();
                        toast.success('企业信誉数据已同步到供应商资料');
                      }}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      同步到供应商资料
                    </button>
                    {!hasEnterpriseAccess && (
                      <button
                        onClick={onUpgrade}
                        className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                      >
                        <Crown className="w-5 h-5" />
                        解锁高级数据
                      </button>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
