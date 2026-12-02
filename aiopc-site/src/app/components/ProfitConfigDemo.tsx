import { useState } from 'react';
import MiniProfitConfigV2 from './miniapp/MiniProfitConfigV2';
import { motion } from 'motion/react';
import { Settings, ArrowLeft } from 'lucide-react';

export function ProfitConfigDemo() {
  const [showConfig, setShowConfig] = useState(false);

  if (showConfig) {
    return <MiniProfitConfigV2 onBack={() => setShowConfig(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-teal-900 flex items-center justify-center p-8">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-4xl w-full"
      >
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl border-2 border-[#2a2a2a] shadow-2xl overflow-hidden">
          {/* 头部 */}
          <div className="bg-gradient-to-r from-[#CCFF00]/20 to-[#00FFCC]/20 p-8 border-b border-[#2a2a2a]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center">
                <Settings className="w-8 h-8 text-black" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white mb-2">
                  分润配置系统 V2.0
                </h1>
                <p className="text-gray-400">
                  三种配置方案，深度设计，极致体验
                </p>
              </div>
            </div>
          </div>

          {/* 内容 */}
          <div className="p-8 space-y-6">
            {/* 方案介绍 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a] hover:border-[#CCFF00] transition-all">
                <div className="text-3xl mb-3">🧙‍♂️</div>
                <h3 className="text-lg font-black text-white mb-2">方案A：向导模式</h3>
                <p className="text-sm text-gray-400 mb-4">
                  三步完成配置，新手友好，智能推荐
                </p>
                <ul className="space-y-2 text-xs text-gray-500">
                  <li>✓ 场景模板选择</li>
                  <li>✓ 可视化参数配置</li>
                  <li>✓ 实时收益模拟器</li>
                  <li>✓ 一键批量应用</li>
                </ul>
              </div>

              <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a] hover:border-[#00FFCC] transition-all">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="text-lg font-black text-white mb-2">方案B：工作台</h3>
                <p className="text-sm text-gray-400 mb-4">
                  拖拽式配置，高效批量，专业体验
                </p>
                <ul className="space-y-2 text-xs text-gray-500">
                  <li>✓ 拖拽分配分润方式</li>
                  <li>✓ 批量选择应用</li>
                  <li>✓ 配置快速复制</li>
                  <li>✓ 实时状态预览</li>
                </ul>
              </div>

              <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a] hover:border-[#FF0066] transition-all">
                <div className="text-3xl mb-3">🤖</div>
                <h3 className="text-lg font-black text-white mb-2">方案C：AI助手</h3>
                <p className="text-sm text-gray-400 mb-4">
                  对话式配置，智能推荐，零学习成本
                </p>
                <ul className="space-y-2 text-xs text-gray-500">
                  <li>✓ 智能业务分析</li>
                  <li>✓ 个性化方案推荐</li>
                  <li>✓ 自然语言交互</li>
                  <li>✓ 实时配置预览</li>
                </ul>
              </div>
            </div>

            {/* 特性亮点 */}
            <div className="bg-gradient-to-br from-[#CCFF00]/10 to-[#00FFCC]/10 rounded-2xl p-6 border border-[#CCFF00]/30">
              <h3 className="text-lg font-black text-white mb-4">✨ 核心特性</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl mb-2">📦</div>
                  <div className="text-sm font-bold text-white">16种分润方式</div>
                  <div className="text-xs text-gray-400">全面覆盖</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-sm font-bold text-white">智能推荐</div>
                  <div className="text-xs text-gray-400">AI辅助决策</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-sm font-bold text-white">极速配置</div>
                  <div className="text-xs text-gray-400">3步完成</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm font-bold text-white">实时预览</div>
                  <div className="text-xs text-gray-400">可视化模拟</div>
                </div>
              </div>
            </div>

            {/* 设计理念 */}
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a]">
              <h3 className="text-lg font-black text-white mb-4">🎨 设计理念</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#CCFF00]/20 flex items-center justify-center flex-shrink-0 text-[#CCFF00] font-bold text-xs">1</div>
                  <div>
                    <span className="font-bold text-white">暗黑赛博朋克风</span> - 纯黑底色+极光绿高光，营造科技感
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#00FFCC]/20 flex items-center justify-center flex-shrink-0 text-[#00FFCC] font-bold text-xs">2</div>
                  <div>
                    <span className="font-bold text-white">移动优先设计</span> - 针对小程序竖屏交互优化，大按钮大间距
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FF0066]/20 flex items-center justify-center flex-shrink-0 text-[#FF0066] font-bold text-xs">3</div>
                  <div>
                    <span className="font-bold text-white">统一数据模型</span> - 三种方案共享数据，无缝切换
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-400 font-bold text-xs">4</div>
                  <div>
                    <span className="font-bold text-white">渐进式复杂度</span> - 从简单到复杂，满足不同用户需求
                  </div>
                </div>
              </div>
            </div>

            {/* 启动按钮 */}
            <button
              onClick={() => setShowConfig(true)}
              className="w-full bg-gradient-to-r from-[#CCFF00] to-[#99FF00] hover:from-[#99FF00] hover:to-[#CCFF00] text-black font-black text-lg py-6 rounded-2xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              🚀 开始体验新配置系统
            </button>
          </div>
        </div>

        {/* 底部说明 */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            💡 提示：三种方案可随时切换，配置数据实时同步
          </p>
        </div>
      </motion.div>
    </div>
  );
}
