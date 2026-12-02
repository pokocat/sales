import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Package,
  Truck,
  DollarSign,
  Globe,
  GraduationCap,
  Pill,
  Sparkles,
  Layout,
  Zap,
  Users,
  Settings,
} from 'lucide-react';

interface Application {
  id: string;
  applicantCompany: string;
  systemType: string;
  productTypes: string[];
}

interface SystemConfigProps {
  application: Application | null;
  onBack: () => void;
  onComplete: () => void;
}

type ProductMode = 'warehouse' | 'dropship' | 'cps' | 'crossborder' | 'knowledge' | 'pharmacy';

interface ConfigData {
  productModes: ProductMode[];
  designTemplate: string;
  operationTemplate: string;
  profitSharing: {
    level1: number;
    level2: number;
    level3: number;
  };
  features: string[];
  aiSettings: {
    autoListing: boolean;
    contentGeneration: boolean;
    dataAnalysis: boolean;
  };
}

export function SystemConfig({ application, onBack, onComplete }: SystemConfigProps) {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<ConfigData>({
    productModes: [],
    designTemplate: '',
    operationTemplate: '',
    profitSharing: {
      level1: 8,
      level2: 3,
      level3: 1,
    },
    features: [],
    aiSettings: {
      autoListing: true,
      contentGeneration: true,
      dataAnalysis: true,
    },
  });

  const productModeOptions = [
    {
      id: 'warehouse',
      name: '云仓囤货',
      icon: Package,
      description: '集中库存管理，快速发货',
      color: 'bg-blue-500',
      recommended: true,
    },
    {
      id: 'dropship',
      name: '一件代发',
      icon: Truck,
      description: '零库存压力，SKU丰富',
      color: 'bg-green-500',
      recommended: true,
    },
    {
      id: 'cps',
      name: 'CPS分销',
      icon: DollarSign,
      description: '按成交付费，风险低',
      color: 'bg-purple-500',
      recommended: false,
    },
    {
      id: 'crossborder',
      name: '跨境电商',
      icon: Globe,
      description: '全球采购，海外直邮',
      color: 'bg-orange-500',
      recommended: false,
    },
    {
      id: 'knowledge',
      name: '知识付费',
      icon: GraduationCap,
      description: '课程、培训、会员',
      color: 'bg-indigo-500',
      recommended: false,
    },
    {
      id: 'pharmacy',
      name: '医药健康',
      icon: Pill,
      description: '药品、保健品销售',
      color: 'bg-red-500',
      recommended: false,
    },
  ];

  const designTemplates = [
    {
      id: 'premium',
      name: '高端精品模板',
      preview: '高端大气，适合品质商家',
      recommended: true,
    },
    {
      id: 'social',
      name: '社交电商模板',
      preview: '社交裂变，私域运营',
      recommended: true,
    },
    {
      id: 'simple',
      name: '简约清新模板',
      preview: '简洁明了，快速上手',
      recommended: false,
    },
    {
      id: 'live',
      name: '直播带货模板',
      preview: '直播导向，实时互动',
      recommended: false,
    },
  ];

  const operationTemplates = [
    {
      id: 'growth',
      name: '社交裂变增长',
      description: '拼团、砍价、分销裂变',
      recommended: true,
    },
    {
      id: 'membership',
      name: '会员体系运营',
      description: '会员等级、积分、权益',
      recommended: false,
    },
    {
      id: 'content',
      name: '内容营销模板',
      description: '种草、测评、UGC',
      recommended: true,
    },
    {
      id: 'activity',
      name: '促销活动模板',
      description: '秒杀、限时购、满减',
      recommended: false,
    },
  ];

  const featureOptions = [
    { id: 'ai_listing', name: 'AI智能上货', icon: Sparkles },
    { id: 'content_maker', name: 'AI内容制作', icon: Layout },
    { id: 'auto_operation', name: '自动化运营', icon: Zap },
    { id: 'crm', name: '客户管理CRM', icon: Users },
    { id: 'data_analysis', name: '数据分析看板', icon: Settings },
  ];

  const handleProductModeToggle = (modeId: ProductMode) => {
    setConfig((prev) => ({
      ...prev,
      productModes: prev.productModes.includes(modeId)
        ? prev.productModes.filter((m) => m !== modeId)
        : [...prev.productModes, modeId],
    }));
  };

  const handleFeatureToggle = (featureId: string) => {
    setConfig((prev) => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter((f) => f !== featureId)
        : [...prev.features, featureId],
    }));
  };

  const handleComplete = () => {
    console.log('系统配置完成:', config);
    alert('系统配置成功！即将跳转到关系管理页面');
    onComplete();
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return config.productModes.length > 0;
      case 2:
        return config.designTemplate && config.operationTemplate;
      case 3:
        return true;
      case 4:
        return config.features.length > 0;
      default:
        return false;
    }
  };

  const renderStep1 = () => (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl mb-2">选择产品模式</h2>
        <p className="text-gray-600">支持多选，可组合使用</p>
      </div>

      {/* AI推荐 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-indigo-600 flex-shrink-0" />
          <div>
            <h3 className="font-medium mb-2">AI智能推荐</h3>
            <p className="text-gray-700 mb-3">
              根据{application?.applicantCompany}的业务特点，推荐使用：
              <span className="font-medium text-indigo-600">云仓囤货 + 一件代发</span> 组合模式
            </p>
            <p className="text-sm text-gray-600">
              • 云仓囤货：适合高频复购SKU，提升发货速度和用户体验
              <br />• 一件代发：扩大商品覆盖面，降低库存压力和资金占用
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {productModeOptions.map((mode) => {
          const Icon = mode.icon;
          const isSelected = config.productModes.includes(mode.id as ProductMode);
          const isRecommended = mode.recommended;

          return (
            <div
              key={mode.id}
              onClick={() => handleProductModeToggle(mode.id as ProductMode)}
              className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-indigo-300 bg-white'
              }`}
            >
              {isRecommended && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-orange-500 text-white text-xs rounded-full">
                  AI推荐
                </span>
              )}

              <div className={`w-12 h-12 ${mode.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="font-medium mb-2">{mode.name}</h3>
              <p className="text-sm text-gray-600">{mode.description}</p>

              {isSelected && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl mb-2">选择模板配置</h2>
        <p className="text-gray-600">为系统选择装修和运营模板</p>
      </div>

      {/* 装修模板 */}
      <div className="mb-8">
        <h3 className="text-xl mb-4">装修模板</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {designTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => setConfig((prev) => ({ ...prev, designTemplate: template.id }))}
              className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                config.designTemplate === template.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-indigo-300 bg-white'
              }`}
            >
              {template.recommended && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-orange-500 text-white text-xs rounded-full">
                  推荐
                </span>
              )}

              <h4 className="font-medium mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600">{template.preview}</p>

              {config.designTemplate === template.id && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 运营模板 */}
      <div>
        <h3 className="text-xl mb-4">运营模板</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {operationTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => setConfig((prev) => ({ ...prev, operationTemplate: template.id }))}
              className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                config.operationTemplate === template.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-indigo-300 bg-white'
              }`}
            >
              {template.recommended && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-orange-500 text-white text-xs rounded-full">
                  推荐
                </span>
              )}

              <h4 className="font-medium mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600">{template.description}</p>

              {config.operationTemplate === template.id && (
                <div className="absolute top-3 left-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl mb-2">配置分润比例</h2>
        <p className="text-gray-600">设置三级分销的佣金比例</p>
      </div>

      {/* AI推荐 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-indigo-600 flex-shrink-0" />
          <div>
            <h3 className="font-medium mb-2">AI智能推荐</h3>
            <p className="text-gray-700">
              根据行业标准和平台规则，推荐分润比例：一级 8%、二级 3%、三级 1%
              <br />
              该比例能够有效激励渠道商积极性，同时保证平台利润空间
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* 一级分润 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">一级渠道佣金</h3>
              <p className="text-sm text-gray-600">直接推荐的渠道商</p>
            </div>
            <div className="text-3xl text-indigo-600">{config.profitSharing.level1}%</div>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            step="0.5"
            value={config.profitSharing.level1}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                profitSharing: { ...prev.profitSharing, level1: parseFloat(e.target.value) },
              }))
            }
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>0%</span>
            <span>20%</span>
          </div>
        </div>

        {/* 二级分润 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">二级渠道佣金</h3>
              <p className="text-sm text-gray-600">间接推荐的渠道商</p>
            </div>
            <div className="text-3xl text-indigo-600">{config.profitSharing.level2}%</div>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={config.profitSharing.level2}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                profitSharing: { ...prev.profitSharing, level2: parseFloat(e.target.value) },
              }))
            }
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>0%</span>
            <span>10%</span>
          </div>
        </div>

        {/* 三级分润 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">三级渠道佣金</h3>
              <p className="text-sm text-gray-600">三级关系链的渠道商</p>
            </div>
            <div className="text-3xl text-indigo-600">{config.profitSharing.level3}%</div>
          </div>
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={config.profitSharing.level3}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                profitSharing: { ...prev.profitSharing, level3: parseFloat(e.target.value) },
              }))
            }
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>0%</span>
            <span>5%</span>
          </div>
        </div>

        {/* 总佣金预览 */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
          <h3 className="font-medium mb-3">分润方案预览</h3>
          <div className="space-y-2">
            <p className="text-sm">
              单笔订单1000元，总佣金支出：
              <span className="font-medium text-green-600 ml-2">
                ¥{((config.profitSharing.level1 + config.profitSharing.level2 + config.profitSharing.level3) * 10).toFixed(2)}
              </span>
            </p>
            <p className="text-sm text-gray-600">
              一级：¥{(config.profitSharing.level1 * 10).toFixed(2)} · 
              二级：¥{(config.profitSharing.level2 * 10).toFixed(2)} · 
              三级：¥{(config.profitSharing.level3 * 10).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl mb-2">开通功能模块</h2>
        <p className="text-gray-600">选择要为该系统开通的功能</p>
      </div>

      {/* AI功能推荐 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-indigo-600 flex-shrink-0" />
          <div>
            <h3 className="font-medium mb-2">AI功能推荐</h3>
            <p className="text-gray-700 mb-3">建议全部开通AI功能，可大幅提升运营效率</p>
            <div className="flex gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.aiSettings.autoListing}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      aiSettings: { ...prev.aiSettings, autoListing: e.target.checked },
                    }))
                  }
                  className="w-4 h-4"
                />
                <span>AI智能上货</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.aiSettings.contentGeneration}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      aiSettings: { ...prev.aiSettings, contentGeneration: e.target.checked },
                    }))
                  }
                  className="w-4 h-4"
                />
                <span>AI内容生成</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.aiSettings.dataAnalysis}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      aiSettings: { ...prev.aiSettings, dataAnalysis: e.target.checked },
                    }))
                  }
                  className="w-4 h-4"
                />
                <span>AI数据分析</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureOptions.map((feature) => {
          const Icon = feature.icon;
          const isSelected = config.features.includes(feature.id);

          return (
            <div
              key={feature.id}
              onClick={() => handleFeatureToggle(feature.id)}
              className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-indigo-300 bg-white'
              }`}
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-medium">{feature.name}</h3>

              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 配置预览 */}
      <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-medium mb-4">配置总览</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600 mb-1">产品模式</p>
            <p>{config.productModes.length} 个模式</p>
          </div>
          <div>
            <p className="text-gray-600 mb-1">功能模块</p>
            <p>{config.features.length} 个功能</p>
          </div>
          <div>
            <p className="text-gray-600 mb-1">总佣金比例</p>
            <p>{(config.profitSharing.level1 + config.profitSharing.level2 + config.profitSharing.level3).toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-gray-600 mb-1">AI功能</p>
            <p>
              {Object.values(config.aiSettings).filter(Boolean).length} / 3 已开启
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* 返回按钮 */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        返回
      </button>

      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">系统配置向导</h1>
        <p className="text-gray-600">为 {application?.applicantCompany} 配置系统</p>
      </div>

      {/* 步骤指示器 */}
      <div className="mb-12">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                    s < step
                      ? 'bg-green-600 text-white'
                      : s === step
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                <p
                  className={`text-sm mt-2 ${
                    s === step ? 'text-indigo-600 font-medium' : 'text-gray-600'
                  }`}
                >
                  {s === 1 && '产品模式'}
                  {s === 2 && '模板配置'}
                  {s === 3 && '分润设置'}
                  {s === 4 && '功能开通'}
                </p>
              </div>
              {s < 4 && (
                <div
                  className={`h-0.5 flex-1 mx-4 ${
                    s < step ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 步骤内容 */}
      <div className="mb-8">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
      </div>

      {/* 操作按钮 */}
      <div className="flex justify-between pt-6 border-t border-gray-200">
        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          上一步
        </button>

        {step < 4 ? (
          <button
            onClick={() => setStep(step + 1)}
            disabled={!isStepValid()}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            下一步
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleComplete}
            disabled={!isStepValid()}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            完成配置
          </button>
        )}
      </div>
    </div>
  );
}
