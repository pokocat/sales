import { useState } from "react";
import { Home, User, ShoppingBag, Briefcase, Package, TrendingUp, Users, Gift } from "lucide-react";

// 直接内联的小程序内容组件
function MiniAppContent() {
  const [activePage, setActivePage] = useState("workspace");
  const [tabIndex, setTabIndex] = useState(2);

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex flex-col">
      {/* Top Status Bar placeholder */}
      <div className="h-12"></div>

      {/* Header */}
      <div className="px-4 py-3 bg-black/50 backdrop-blur-md border-b border-[#CCFF00]/20">
        <h1 className="text-white text-lg font-bold flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-[#CCFF00]" />
          BOSS养成系统
        </h1>
        <p className="text-gray-400 text-xs mt-1">经销商工作台</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activePage === "workspace" && (
          <div className="space-y-4">
            {/* 统计卡片 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-4 rounded-2xl">
                <TrendingUp className="w-6 h-6 text-white mb-2" />
                <p className="text-white/80 text-xs">本月业绩</p>
                <p className="text-white text-xl font-bold">¥128,500</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-4 rounded-2xl">
                <Users className="w-6 h-6 text-white mb-2" />
                <p className="text-white/80 text-xs">团队人数</p>
                <p className="text-white text-xl font-bold">24人</p>
              </div>
            </div>

            {/* 快捷功能 */}
            <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 border border-gray-700">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#CCFF00]" />
                快捷功能
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <button className="flex flex-col items-center p-3 bg-gray-900/50 rounded-xl hover:bg-gray-900 transition-colors">
                  <Package className="w-6 h-6 text-[#CCFF00] mb-1" />
                  <span className="text-white text-xs">选品</span>
                </button>
                <button className="flex flex-col items-center p-3 bg-gray-900/50 rounded-xl hover:bg-gray-900 transition-colors">
                  <ShoppingBag className="w-6 h-6 text-[#CCFF00] mb-1" />
                  <span className="text-white text-xs">订单</span>
                </button>
                <button className="flex flex-col items-center p-3 bg-gray-900/50 rounded-xl hover:bg-gray-900 transition-colors">
                  <Users className="w-6 h-6 text-[#CCFF00] mb-1" />
                  <span className="text-white text-xs">团队</span>
                </button>
              </div>
            </div>

            {/* 任务列表 */}
            <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 border border-gray-700">
              <h3 className="text-white font-semibold mb-3">待办任务</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                  <div>
                    <p className="text-white text-sm">审核新商品</p>
                    <p className="text-gray-400 text-xs">3个待审核</p>
                  </div>
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                  <div>
                    <p className="text-white text-sm">处理订单</p>
                    <p className="text-gray-400 text-xs">12个新订单</p>
                  </div>
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === "home" && (
          <div className="text-center py-8">
            <Home className="w-16 h-16 text-[#CCFF00] mx-auto mb-4" />
            <h2 className="text-white text-xl font-bold mb-2">首页</h2>
            <p className="text-gray-400">查看系统概览和最新动态</p>
          </div>
        )}

        {activePage === "products" && (
          <div className="text-center py-8">
            <ShoppingBag className="w-16 h-16 text-[#CCFF00] mx-auto mb-4" />
            <h2 className="text-white text-xl font-bold mb-2">选品中心</h2>
            <p className="text-gray-400">浏览和选择优质商品</p>
          </div>
        )}

        {activePage === "mine" && (
          <div className="text-center py-8">
            <User className="w-16 h-16 text-[#CCFF00] mx-auto mb-4" />
            <h2 className="text-white text-xl font-bold mb-2">我的</h2>
            <p className="text-gray-400">个人中心和设置</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="h-16 bg-black/90 backdrop-blur-md border-t border-gray-800 flex items-center justify-around pb-2">
        <button
          onClick={() => { setActivePage("home"); setTabIndex(0); }}
          className={`flex flex-col items-center ${tabIndex === 0 ? 'text-[#CCFF00]' : 'text-gray-500'}`}
        >
          <Home className="w-5 h-5 mb-1" />
          <span className="text-xs">首页</span>
        </button>
        <button
          onClick={() => { setActivePage("products"); setTabIndex(1); }}
          className={`flex flex-col items-center ${tabIndex === 1 ? 'text-[#CCFF00]' : 'text-gray-500'}`}
        >
          <ShoppingBag className="w-5 h-5 mb-1" />
          <span className="text-xs">选品</span>
        </button>
        <button
          onClick={() => { setActivePage("workspace"); setTabIndex(2); }}
          className={`flex flex-col items-center ${tabIndex === 2 ? 'text-[#CCFF00]' : 'text-gray-500'}`}
        >
          <Briefcase className="w-5 h-5 mb-1" />
          <span className="text-xs">工作台</span>
        </button>
        <button
          onClick={() => { setActivePage("mine"); setTabIndex(3); }}
          className={`flex flex-col items-center ${tabIndex === 3 ? 'text-[#CCFF00]' : 'text-gray-500'}`}
        >
          <User className="w-5 h-5 mb-1" />
          <span className="text-xs">我的</span>
        </button>
      </div>
    </div>
  );
}

export function MobilePreviewWrapperSimple({ onSwitchToPC, onBackToHome }: any) {
  const [scale] = useState(0.85);

  return (
    <div className="flex flex-col h-full w-full bg-gray-100 overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToHome}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="返回首页"
          >
            <Home className="w-5 h-5 text-gray-700" />
          </button>
          <span className="text-sm font-semibold text-gray-900">小程序端 - BOSS养成系统</span>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden p-8">
        <div
          className="relative transition-transform duration-300"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Phone Frame */}
          <div
            className="bg-[#050505] p-3 shadow-2xl ring-1 ring-white/10"
            style={{
              width: 393,
              height: 852,
              borderRadius: '3.5rem'
            }}
          >
            <div
              className="w-full h-full bg-[#111111] overflow-hidden relative"
              style={{ borderRadius: 'calc(3.5rem - 0.75rem)' }}
            >
              {/* Status Bar */}
              <div className="absolute top-[15px] left-[32px] z-50 text-white text-[14px] font-semibold mix-blend-difference">
                9:41
              </div>

              {/* Dynamic Island */}
              <div className="absolute top-[11px] left-1/2 transform -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-[20px] z-50 border border-[#CCFF00]/20"></div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[130px] h-[5px] bg-[#CCFF00]/40 rounded-full z-50"></div>

              {/* App Content - 直接渲染，不使用lazy */}
              <div className="relative w-full h-full">
                <MiniAppContent />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobilePreviewWrapperSimple;
