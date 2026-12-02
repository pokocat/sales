import { motion } from "motion/react";
import { useState } from "react";
import {
  AlertTriangle,
  Shield,
  TrendingDown,
  Package,
  Clock,
  DollarSign,
  Truck,
  XCircle,
  CheckCircle,
  Info,
  Bell,
  AlertCircle,
  Target,
  Activity,
  Zap,
  Eye,
  ChevronRight,
  MessageSquare,
  FileText,
  BarChart3,
} from "lucide-react";

interface RiskItem {
  id: string;
  title: string;
  description: string;
  category: 'inventory' | 'supplier' | 'quality' | 'logistics' | 'price' | 'compliance';
  severity: 'critical' | 'high' | 'medium' | 'low';
  impact: string;
  affectedItems: number;
  detectedTime: string;
  status: 'active' | 'monitoring' | 'resolved';
  suggestion: string;
  estimatedLoss?: number;
  probability: number;
}

export function SupplyChainRiskWarning() {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);

  const riskItems: RiskItem[] = [
    {
      id: '1',
      title: '核心供应商交货延迟风险',
      description: '深圳优品供应链近3次交货均有延迟，平均延迟5.2天',
      category: 'supplier',
      severity: 'critical',
      impact: '可能导致15个热销产品断货',
      affectedItems: 15,
      detectedTime: '2小时前',
      status: 'active',
      suggestion: '建议立即联系供应商确认交货时间，同时寻找备用供应商',
      estimatedLoss: 85000,
      probability: 85,
    },
    {
      id: '2',
      title: '美白精华液库存告急',
      description: '日本进口美白精华液当前库存仅够销售2.5天',
      category: 'inventory',
      severity: 'critical',
      impact: '即将断货，影响销售',
      affectedItems: 1,
      detectedTime: '30分钟前',
      status: 'active',
      suggestion: '紧急联系供应商加急采购300件，考虑空运',
      estimatedLoss: 120000,
      probability: 95,
    },
    {
      id: '3',
      title: '澳洲保健品价格大幅上涨',
      description: '澳洲钙片供应商通知成本上涨22%，要求调整价格',
      category: 'price',
      severity: 'high',
      impact: '利润率下降，竞争力减弱',
      affectedItems: 8,
      detectedTime: '5小时前',
      status: 'monitoring',
      suggestion: '评估价格调整方案，或寻找替代供应商',
      estimatedLoss: 45000,
      probability: 75,
    },
    {
      id: '4',
      title: '跨境物流异常增多',
      description: '近7天跨境订单物流异常率达12%，远超正常水平',
      category: 'logistics',
      severity: 'high',
      impact: '客户投诉增加，退货率上升',
      affectedItems: 38,
      detectedTime: '1天前',
      status: 'monitoring',
      suggestion: '与物流商紧急沟通，必要时更换物流渠道',
      estimatedLoss: 28000,
      probability: 68,
    },
    {
      id: '5',
      title: '护肤品批次质量问题',
      description: '某批次护肤三件套收到3起质量投诉',
      category: 'quality',
      severity: 'medium',
      impact: '品牌信誉受损，可能需要召回',
      affectedItems: 156,
      detectedTime: '3天前',
      status: 'monitoring',
      suggestion: '暂停销售该批次，联系供应商检测，准备召回方案',
      estimatedLoss: 65000,
      probability: 45,
    },
    {
      id: '6',
      title: '知识付费课程合规风险',
      description: 'Python课程内容可能涉及未授权第三方资料',
      category: 'compliance',
      severity: 'medium',
      impact: '可能面临版权纠纷',
      affectedItems: 1,
      detectedTime: '5天前',
      status: 'monitoring',
      suggestion: '法务审核课程内容，必要时下架整改',
      estimatedLoss: 15000,
      probability: 35,
    },
    {
      id: '7',
      title: '季节性产品库存过高',
      description: '冬季保暖用品库存偏高，季节即将结束',
      category: 'inventory',
      severity: 'medium',
      impact: '可能产生滞销库存',
      affectedItems: 12,
      detectedTime: '1周前',
      status: 'monitoring',
      suggestion: '启动促销清仓计划，避免库存积压',
      estimatedLoss: 32000,
      probability: 60,
    },
    {
      id: '8',
      title: '新供应商信用评级下降',
      description: '成都母婴用品信用评级从A降至B+',
      category: 'supplier',
      severity: 'low',
      impact: '未来合作存在潜在风险',
      affectedItems: 5,
      detectedTime: '3天前',
      status: 'resolved',
      suggestion: '加强监控，必要时调整采购策略',
      probability: 25,
    },
  ];

  const categories = [
    { value: 'all', label: '全部风险', icon: Shield },
    { value: 'inventory', label: '库存风险', icon: Package },
    { value: 'supplier', label: '供应商风险', icon: AlertTriangle },
    { value: 'quality', label: '质量风险', icon: XCircle },
    { value: 'logistics', label: '物流风险', icon: Truck },
    { value: 'price', label: '价格风险', icon: DollarSign },
    { value: 'compliance', label: '合规风险', icon: FileText },
  ];

  const severityLevels = [
    { value: 'all', label: '全部等级' },
    { value: 'critical', label: '紧急' },
    { value: 'high', label: '重要' },
    { value: 'medium', label: '一般' },
    { value: 'low', label: '低' },
  ];

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          label: '紧急',
          color: 'bg-red-500',
          textColor: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          icon: AlertTriangle,
        };
      case 'high':
        return {
          label: '重要',
          color: 'bg-orange-500',
          textColor: 'text-orange-600',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
          icon: AlertCircle,
        };
      case 'medium':
        return {
          label: '一般',
          color: 'bg-yellow-500',
          textColor: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          icon: Info,
        };
      case 'low':
        return {
          label: '低',
          color: 'bg-blue-500',
          textColor: 'text-blue-600',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          icon: Info,
        };
      default:
        return {
          label: '未知',
          color: 'bg-gray-500',
          textColor: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          icon: Info,
        };
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return { label: '进行中', color: 'bg-red-500', textColor: 'text-red-600' };
      case 'monitoring':
        return { label: '监控中', color: 'bg-yellow-500', textColor: 'text-yellow-600' };
      case 'resolved':
        return { label: '已解决', color: 'bg-green-500', textColor: 'text-green-600' };
      default:
        return { label: '未知', color: 'bg-gray-500', textColor: 'text-gray-600' };
    }
  };

  const filteredRisks = riskItems
    .filter((risk) => filterCategory === 'all' || risk.category === filterCategory)
    .filter((risk) => filterSeverity === 'all' || risk.severity === filterSeverity);

  const riskStats = {
    total: riskItems.length,
    critical: riskItems.filter((r) => r.severity === 'critical').length,
    high: riskItems.filter((r) => r.severity === 'high').length,
    active: riskItems.filter((r) => r.status === 'active').length,
    totalLoss: riskItems.reduce((sum, r) => sum + (r.estimatedLoss || 0), 0),
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl">供应链风险预警</h1>
              <span className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 rounded-full text-sm font-medium">
                <Zap className="w-4 h-4" />
                实时监控
              </span>
            </div>
            <p className="text-sm text-gray-600">AI智能识别风险，提前预警，避免损失</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <Bell className="w-4 h-4" />
              预警设置
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all text-sm">
              <BarChart3 className="w-4 h-4" />
              风险分析报告
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">总风险数</p>
              <p className="text-2xl font-bold text-gray-900">{riskStats.total}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">紧急风险</p>
              <p className="text-2xl font-bold">{riskStats.critical}</p>
            </div>
          </div>
          <p className="text-xs opacity-75">需立即处理</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">重要风险</p>
              <p className="text-2xl font-bold">{riskStats.high}</p>
            </div>
          </div>
          <p className="text-xs opacity-75">需尽快处理</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">活跃风险</p>
              <p className="text-2xl font-bold">{riskStats.active}</p>
            </div>
          </div>
          <p className="text-xs opacity-75">正在发生</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">潜在损失</p>
              <p className="text-2xl font-bold">¥{(riskStats.totalLoss / 1000).toFixed(0)}K</p>
            </div>
          </div>
          <p className="text-xs opacity-75">预估金额</p>
        </motion.div>
      </div>

      {/* 筛选器 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* 分类筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">风险类型:</span>
            <div className="flex gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setFilterCategory(cat.value)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterCategory === cat.value
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          {/* 严重程度筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">严重程度:</span>
            <div className="flex gap-2">
              {severityLevels.map((level) => (
                <button
                  key={level.value}
                  onClick={() => setFilterSeverity(level.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterSeverity === level.value
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 风险列表 */}
      <div className="space-y-4">
        {filteredRisks.map((risk, index) => {
          const severityConfig = getSeverityConfig(risk.severity);
          const statusConfig = getStatusConfig(risk.status);
          const SeverityIcon = severityConfig.icon;

          return (
            <motion.div
              key={risk.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`bg-white rounded-xl shadow-sm border-2 ${severityConfig.borderColor} overflow-hidden hover:shadow-md transition-all`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* 风险图标 */}
                    <div className={`p-3 rounded-xl ${severityConfig.bgColor}`}>
                      <SeverityIcon className={`w-6 h-6 ${severityConfig.textColor}`} />
                    </div>

                    {/* 风险信息 */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{risk.title}</h3>
                          <p className="text-sm text-gray-600">{risk.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-3 text-sm">
                        <span className={`px-3 py-1 rounded-full font-medium ${severityConfig.bgColor} ${severityConfig.textColor}`}>
                          {severityConfig.label}
                        </span>
                        <span className={`px-3 py-1 rounded-full font-medium bg-${statusConfig.color.replace('bg-', '')}-100 ${statusConfig.textColor}`}>
                          {statusConfig.label}
                        </span>
                        <span className="flex items-center gap-1 text-gray-600">
                          <Clock className="w-4 h-4" />
                          {risk.detectedTime}
                        </span>
                        <span className="flex items-center gap-1 text-gray-600">
                          <Package className="w-4 h-4" />
                          影响{risk.affectedItems}个项目
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 右侧操作 */}
                  <button
                    onClick={() => setSelectedRisk(risk)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium flex-shrink-0"
                  >
                    <Eye className="w-4 h-4" />
                    查看详情
                  </button>
                </div>

                {/* 风险详情 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">影响范围</p>
                    <p className="text-sm font-medium text-gray-900">{risk.impact}</p>
                  </div>

                  {risk.estimatedLoss && (
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-xs text-red-600 mb-1">预估损失</p>
                      <p className="text-sm font-bold text-red-700">¥{risk.estimatedLoss.toLocaleString()}</p>
                    </div>
                  )}

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-600 mb-1">发生概率</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${risk.probability}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-blue-700">{risk.probability}%</span>
                    </div>
                  </div>
                </div>

                {/* AI建议 */}
                <div className={`p-4 rounded-lg border-2 ${severityConfig.borderColor} ${severityConfig.bgColor}`}>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white/80 rounded-lg">
                      <Target className={`w-5 h-5 ${severityConfig.textColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${severityConfig.textColor} mb-1`}>AI建议方案</p>
                      <p className="text-sm text-gray-700">{risk.suggestion}</p>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex items-center gap-3 mt-4 pt-4 border-t">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    标记为已处理
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium">
                    <MessageSquare className="w-4 h-4" />
                    联系相关方
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium">
                    <FileText className="w-4 h-4" />
                    生成报告
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 空状态 */}
      {filteredRisks.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">暂无风险预警</h3>
          <p className="text-gray-600">当前筛选条件下没有发现风险</p>
        </div>
      )}
    </div>
  );
}
