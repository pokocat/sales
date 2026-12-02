import { ArrowLeft } from "lucide-react";

interface MiniAppShowcaseProps {
  onBackToHome?: () => void;
}

export function MiniAppShowcaseSimple({ onBackToHome }: MiniAppShowcaseProps) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8">
      <div className="text-center">
        {onBackToHome && (
          <button
            onClick={onBackToHome}
            className="mb-8 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 
                     border border-white/20 text-white hover:bg-white/20 transition-colors mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首页</span>
          </button>
        )}
        
        <h1 className="text-4xl font-bold text-white mb-4">
          小程序展示中心
        </h1>
        <p className="text-gray-400 text-lg">
          测试版本 - 如果看到这个页面说明组件加载正常
        </p>
      </div>
    </div>
  );
}
