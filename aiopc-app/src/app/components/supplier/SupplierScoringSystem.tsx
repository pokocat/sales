import { useState } from 'react';
import {
  Star,
  Award,
  TrendingUp,
  Shield,
  Package,
  FileCheck,
  ThumbsUp,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Sparkles,
} from 'lucide-react';

interface ScoringDimension {
  name: string;
  weight: number;
  score: number;
  factors: {
    name: string;
    score: number;
    description: string;
  }[];
}

interface SupplierScore {
  overall: number;
  dimensions: ScoringDimension[];
  level: 'A+' | 'A' | 'B' | 'C' | 'D';
  recommendations: string[];
}

interface ProductScore {
  overall: number;
  completeness: number;
  quality: number;
  certification: number;
  endorsement: number;
  dimensions: {
    name: string;
    score: number;
    details: string[];
  }[];
  missingItems: string[];
}

export function SupplierScoringSystem() {
  const [viewMode, setViewMode] = useState<'supplier' | 'product'>('supplier');

  // 供应商评分维度
  const supplierScore: SupplierScore = {
    overall: 92,
    level: 'A+',
    dimensions: [
      {
        name: '资质认证',
        weight: 30,
        score: 95,
        factors: [
          { name: '营业执照', score: 100, description: '已上传，且在有效期内' },
          { name: '税务登记', score: 100, description: '已验证' },
          { name: '行业认证', score: 90, description: 'FDA、GMP认证齐全' },
          { name: '海关备案', score: 90, description: '已备案，无违规记录' },
        ],
      },
      {
        name: '业务实力',
        weight: 25,
        score: 88,
        factors: [
          { name: '注册资本', score: 85, description: '¥500万，中等规模' },
          { name: '成立年限', score: 90, description: '3年，稳定经营' },
          { name: '团队规模', score: 85, description: '20-50人' },
          { name: '产品线广度', score: 92, description: '156个SKU，品类丰富' },
        ],
      },
      {
        name: '交易表现',
        weight: 25,
        score: 93,
        factors: [
          { name: '月度销售额', score: 95, description: '¥28.5万，持续增长' },
          { name: '订单完成率', score: 98, description: '98.5%，表现优秀' },
          { name: '发货及时性', score: 90, description: '平均24小时内发货' },
          { name: '退货率', score: 88, description: '2.3%，低于行业平均' },
        ],
      },
      {
        name: '服务质量',
        weight: 15,
        score: 90,
        factors: [
          { name: '客户评价', score: 92, description: '4.8星，好评如潮' },
          { name: '响应速度', score: 95, description: '平均2小时内响应' },
          { name: '售后处理', score: 88, description: '问题解决率95%' },
          { name: '合作配合度', score: 85, description: '沟通顺畅，配合度高' },
        ],
      },
      {
        name: '风险评估',
        weight: 5,
        score: 95,
        factors: [
          { name: '信用记录', score: 100, description: '无不良记录' },
          { name: '纠纷率', score: 95, description: '0.5%，极低' },
          { name: '投诉处理', score: 90, description: '及时妥善处理' },
          { name: '合规性', score: 95, description: '符合所有法规要求' },
        ],
      },
    ],
    recommendations: [
      '该供应商综合评分优秀，建议优先合作',
      '可以给予更多流量和资源倾斜',
      '建议签订长期合作协议',
      '可以作为标杆供应商进行推广',
    ],
  };

  // 产品评分系统
  const productScore: ProductScore = {
    overall: 88,
    completeness: 92,
    quality: 85,
    certification: 90,
    endorsement: 86,
    dimensions: [
      {
        name: '基础信息完整度 (25%)',
        score: 95,
        details: [
          '✅ 产品名称：完整规范',
          '✅ 产品描述：详细专业',
          '✅ 规格参数：齐全准确',
          '✅ 价格信息：合理透明',
          '✅ 库存数据：实时更新',
        ],
      },
      {
        name: '视觉素材质量 (20%)',
        score: 88,
        details: [
          '✅ 主图：高清，符合规范',
          '✅ 详情图：5张以上，展示充分',
          '✅ 场景图：3张，使用场景清晰',
          '⚠️ 视频：建议补充产品视频',
          '✅ 尺寸图：规格尺寸标注清晰',
        ],
      },
      {
        name: '质量认证 (20%)',
        score: 90,
        details: [
          '✅ 质检报告：已上传，有效期内',
          '✅ 行业认证：FDA认证',
          '✅ 生产许可：齐全',
          '✅ 原产地证明：已备案',
          '⚠️ 第三方检测：建议补充SGS检测',
        ],
      },
      {
        name: '品牌背书 (15%)',
        score: 86,
        details: [
          '✅ 品牌授权：正规授权书',
          '✅ 商标注册：已注册',
          '✅ 专利证书：2项专利',
          '⚠️ 获奖证明：建议补充行业奖项',
          '✅ 媒体报道：有正面报道',
        ],
      },
      {
        name: '营销素材 (10%)',
        score: 82,
        details: [
          '✅ 产品卖点：提炼清晰',
          '⚠️ 朋友圈文案：建议AI优化',
          '⚠️ 种草内容：需要补充',
          '✅ 促销海报：已准备',
          '⚠️ 短视频：建议制作',
        ],
      },
      {
        name: '详情页优化 (10%)',
        score: 85,
        details: [
          '✅ 首图吸引力：较好',
          '✅ 详情逻辑：清晰合理',
          '⚠️ SEO优化：建议优化关键词',
          '✅ 信任背书：充分',
          '✅ 行动引导：明确',
        ],
      },
    ],
    missingItems: [
      '产品视频（建议补充）',
      'SGS第三方检测报告（建议补充）',
      '行业获奖证明（选填）',
      'AI优化朋友圈文案（建议生成）',
      '社群种草内容（建议生成）',
      '短视频素材（建议制作）',
    ],
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getLevelBadge = (level: string) => {
    const badges = {
      'A+': { bg: 'bg-gradient-to-r from-yellow-400 to-orange-500', text: '卓越' },
      'A': { bg: 'bg-gradient-to-r from-green-400 to-emerald-500', text: '优秀' },
      'B': { bg: 'bg-gradient-to-r from-blue-400 to-indigo-500', text: '良好' },
      'C': { bg: 'bg-gradient-to-r from-orange-400 to-red-500', text: '一般' },
      'D': { bg: 'bg-gradient-to-r from-red-400 to-pink-500', text: '较差' },
    };
    return badges[level as keyof typeof badges];
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">智能评分系统</h1>
        <p className="text-gray-600">多维度评估供应商和产品质量</p>
      </div>

      {/* 视图切换 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex gap-4">
          <button
            onClick={() => setViewMode('supplier')}
            className={`flex-1 py-3 rounded-lg transition-all ${
              viewMode === 'supplier'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Award className="w-5 h-5" />
              <span className="font-medium">供应商评分</span>
            </div>
          </button>
          <button
            onClick={() => setViewMode('product')}
            className={`flex-1 py-3 rounded-lg transition-all ${
              viewMode === 'product'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Package className="w-5 h-5" />
              <span className="font-medium">产品评分</span>
            </div>
          </button>
        </div>
      </div>

      {/* 供应商评分 */}
      {viewMode === 'supplier' && (
        <>
          {/* 总分展示 */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-8 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-2">供应商综合评分</p>
                <div className="flex items-end gap-4">
                  <p className="text-6xl font-bold">{supplierScore.overall}</p>
                  <div className={`px-4 py-2 ${getLevelBadge(supplierScore.level).bg} rounded-lg mb-2`}>
                    <p className="text-2xl font-semibold">{supplierScore.level}</p>
                    <p className="text-xs">{getLevelBadge(supplierScore.level).text}</p>
                  </div>
                </div>
              </div>
              <Star className="w-24 h-24 opacity-20" />
            </div>
            <div className="mt-6 grid grid-cols-5 gap-4">
              {supplierScore.dimensions.map((dim, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-3xl font-semibold">{dim.score}</p>
                  <p className="text-xs text-blue-100 mt-1">{dim.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 详细评分 */}
          <div className="space-y-6">
            {supplierScore.dimensions.map((dimension, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${getScoreBg(dimension.score)} rounded-lg flex items-center justify-center text-white font-semibold`}>
                      {dimension.score}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{dimension.name}</h3>
                      <p className="text-sm text-gray-500">权重: {dimension.weight}%</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-semibold ${getScoreColor(dimension.score)}`}>
                      {dimension.score}分
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {dimension.factors.map((factor, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-16 text-center">
                        <p className={`text-lg font-semibold ${getScoreColor(factor.score)}`}>
                          {factor.score}
                        </p>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1">{factor.name}</p>
                        <p className="text-sm text-gray-600">{factor.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        {factor.score >= 90 ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : factor.score >= 70 ? (
                          <AlertCircle className="w-5 h-5 text-orange-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* AI建议 */}
          <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold mb-3">AI智能建议</h3>
                <ul className="space-y-2">
                  {supplierScore.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 产品评分 */}
      {viewMode === 'product' && (
        <>
          {/* 总分展示 */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-8 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm mb-2">产品综合评分</p>
                <div className="flex items-end gap-4">
                  <p className="text-6xl font-bold">{productScore.overall}</p>
                  <div className="mb-2">
                    <p className="text-sm text-purple-100">等级: 优秀</p>
                  </div>
                </div>
              </div>
              <Package className="w-24 h-24 opacity-20" />
            </div>
            <div className="mt-6 grid grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-3xl font-semibold">{productScore.completeness}</p>
                <p className="text-xs text-purple-100 mt-1">完整度</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-semibold">{productScore.quality}</p>
                <p className="text-xs text-purple-100 mt-1">质量</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-semibold">{productScore.certification}</p>
                <p className="text-xs text-purple-100 mt-1">认证</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-semibold">{productScore.endorsement}</p>
                <p className="text-xs text-purple-100 mt-1">背书</p>
              </div>
            </div>
          </div>

          {/* 详细评分维度 */}
          <div className="space-y-6">
            {productScore.dimensions.map((dimension, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{dimension.name}</h3>
                  <p className={`text-2xl font-semibold ${getScoreColor(dimension.score)}`}>
                    {dimension.score}分
                  </p>
                </div>

                <div className="space-y-2">
                  {dimension.details.map((detail, dIdx) => {
                    const isComplete = detail.startsWith('✅');
                    const isWarning = detail.startsWith('⚠️');

                    return (
                      <div
                        key={dIdx}
                        className={`p-3 rounded-lg flex items-start gap-2 ${
                          isComplete
                            ? 'bg-green-50'
                            : isWarning
                            ? 'bg-orange-50'
                            : 'bg-gray-50'
                        }`}
                      >
                        <span className="text-sm">{detail}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* 待完善项 */}
          <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              待完善项目
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {productScore.missingItems.map((item, idx) => (
                <div key={idx} className="p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start justify-between">
                  <span className="text-sm text-orange-800">{item}</span>
                  <button className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1 whitespace-nowrap ml-2">
                    <Sparkles className="w-3 h-3" />
                    AI生成
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI优化建议 */}
          <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-3">AI优化建议</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-white rounded-lg">
                    <p className="font-medium mb-2">🎯 提升综合评分至95分</p>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• 补充产品视频，预计提升2分</li>
                      <li>• 添加SGS检测报告，预计提升3分</li>
                      <li>• 使用AI生成营销素材，预计提升2分</li>
                    </ul>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all">
                      一键优化全部
                    </button>
                    <button className="flex-1 py-2 bg-white border-2 border-purple-500 text-purple-600 rounded-lg hover:bg-purple-50 transition-all">
                      查看详细方案
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
