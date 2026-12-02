import { useState } from "react";
import {
  Building,
  User,
  Phone,
  Download,
  Copy,
  Link,
  QrCode,
  Gift,
} from "lucide-react";
import { toast } from 'sonner';

export function MiniInviteSupplier({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "invite" | "invited"
  >("invite");
  const [showQRCode, setShowQRCode] = useState(false);
  const inviteCode = "SP888888";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode);
    toast.success("邀请码已复制");
  };

  const handleCopyLink = () => {
    const link = `https://b2b.platform.com/invite/supplier/${inviteCode}`;
    navigator.clipboard.writeText(link);
    toast.success("邀请链接已复制");
  };

  const handleDownloadQR = () => {
    toast.success("二维码已保存到相册");
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] text-white relative overflow-hidden">
      {/* 赛博朋克背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-[#0a0a0f] to-black pointer-events-none"></div>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(204,255,0,0.03)_0px,transparent_1px,transparent_2px,rgba(204,255,0,0.03)_3px)] pointer-events-none"></div>

      {/* Header */}
      <div className="relative z-10 pt-14 pb-6 px-6">
        {/* Tab切换 */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-1.5 border border-white/10 shadow-lg">
          <div className="flex gap-2">
            {[
              { id: "invite", label: "发起邀请", icon: "📤" },
              { id: "invited", label: "邀请记录", icon: "📋" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black shadow-lg shadow-[#CCFF00]/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4 no-scrollbar relative z-10">
        {activeTab === "invite" ? (
          <>
            {/* 邀请码卡片 */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-[#CCFF00]/30 shadow-xl overflow-hidden">
              {/* 霓虹发光效果 */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#CCFF00]/5 via-purple-500/5 to-[#CCFF00]/5 animate-pulse"></div>

              <div className="relative z-10">
                <h3 className="text-center text-sm font-black text-[#CCFF00] mb-4 flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-ping"></span>
                  我的邀请码
                  <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-ping"></span>
                </h3>

                {/* 邀请码显示 */}
                <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 mb-4 border border-[#CCFF00]/20">
                  <div className="text-4xl font-black font-mono text-[#CCFF00] text-center tracking-widest mb-3 drop-shadow-[0_0_10px_rgba(204,255,0,0.5)]">
                    {inviteCode}
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="w-full py-3 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#CCFF00]/30 hover:shadow-[#CCFF00]/50 active:scale-95 transition-all"
                  >
                    <Copy className="w-4 h-4" />
                    复制邀请码
                  </button>
                </div>

                {/* 分享链接 */}
                <button
                  onClick={handleCopyLink}
                  className="w-full py-3 bg-white/10 border border-white/20 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/20 active:scale-95 transition-all mb-3"
                >
                  <Link className="w-4 h-4" />
                  复制邀请链接
                </button>

                {/* 二维码按钮 */}
                <button
                  onClick={() => setShowQRCode(!showQRCode)}
                  className="w-full py-3 bg-gradient-to-r from-purple-600/80 to-blue-600/80 border border-purple-400/30 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:from-purple-600 hover:to-blue-600 active:scale-95 transition-all"
                >
                  <QrCode className="w-4 h-4" />
                  {showQRCode ? "隐藏二维码" : "生成二维码"}
                </button>

                {/* 二维码显示区域 */}
                {showQRCode && (
                  <div className="mt-4 bg-black/60 backdrop-blur-md rounded-xl p-6 border-2 border-dashed border-[#CCFF00]/30">
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <div className="w-full aspect-square flex items-center justify-center">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://b2b.platform.com/invite/supplier/${inviteCode}`}
                          alt="邀请二维码"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                    <p className="text-center text-xs text-gray-400 mb-3">
                      扫描二维码邀请供应商入驻
                    </p>
                    <button
                      onClick={handleDownloadQR}
                      className="w-full py-2.5 bg-[#CCFF00] text-black rounded-lg font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#CCFF00]/30 hover:bg-[#b3e600] active:scale-95 transition-all"
                    >
                      <Download className="w-4 h-4" />
                      保存二维码
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 邀请奖励说明 */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-5 border border-blue-400/20">
              <h4 className="text-sm font-black text-white mb-4 flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#CCFF00]" />
                邀请奖励
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#CCFF00] rounded-lg flex items-center justify-center text-black font-black text-xs flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white mb-1">
                      供应商注册成功
                    </p>
                    <p className="text-[10px] text-gray-400">
                      奖励 500 W-Coin
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#CCFF00] rounded-lg flex items-center justify-center text-black font-black text-xs flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white mb-1">
                      供应商首次上架
                    </p>
                    <p className="text-[10px] text-gray-400">
                      奖励 1000 W-Coin
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#CCFF00] rounded-lg flex items-center justify-center text-black font-black text-xs flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white mb-1">
                      持续销售分成
                    </p>
                    <p className="text-[10px] text-gray-400">
                      每笔订单 2-5% 持续分润
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 分享方式 */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
              <h4 className="text-sm font-black text-white mb-4">
                快速分享
              </h4>
              <div className="grid grid-cols-4 gap-3">
                {[
                  {
                    id: "wechat",
                    label: "微信",
                    icon: "💬",
                    color:
                      "from-green-500/20 to-green-600/20 border-green-400/30",
                  },
                  {
                    id: "link",
                    label: "链接",
                    icon: "🔗",
                    color:
                      "from-blue-500/20 to-blue-600/20 border-blue-400/30",
                  },
                  {
                    id: "qr",
                    label: "二维码",
                    icon: "📱",
                    color:
                      "from-purple-500/20 to-purple-600/20 border-purple-400/30",
                  },
                  {
                    id: "poster",
                    label: "海报",
                    icon: "🖼️",
                    color:
                      "from-orange-500/20 to-orange-600/20 border-orange-400/30",
                  },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      if (method.id === "qr") {
                        setShowQRCode(true);
                      } else {
                        toast.success(
                          `已打开${method.label}分享`,
                        );
                      }
                    }}
                    className={`aspect-square bg-gradient-to-br ${method.color} backdrop-blur-sm rounded-xl border flex flex-col items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all`}
                  >
                    <span className="text-2xl">
                      {method.icon}
                    </span>
                    <span className="text-[10px] font-bold text-white">
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {/* 邀请记录列表 */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 hover:border-[#CCFF00]/30 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#CCFF00]/20 to-purple-500/20 border border-[#CCFF00]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building className="w-6 h-6 text-[#CCFF00]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white mb-1">
                      XX供应链管理公司{i}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-full font-bold border border-white/20">
                        日用品
                      </span>
                      <span className="text-[9px] text-gray-500 font-bold">
                        2024-03-{10 + i}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="flex items-center gap-1 text-gray-400">
                        <User className="w-3 h-3" />
                        <span>李经理</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400">
                        <Phone className="w-3 h-3" />
                        <span>139****{6666 + i}</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black border ${
                      i === 1
                        ? "bg-green-500/20 text-green-400 border-green-400/30"
                        : i === 2
                          ? "bg-yellow-500/20 text-yellow-400 border-yellow-400/30"
                          : "bg-gray-500/20 text-gray-400 border-gray-400/30"
                    }`}
                  >
                    {i === 1
                      ? "✓ 已入驻"
                      : i === 2
                        ? "⏳ 待处理"
                        : "📤 已发送"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// 供应商列表页面
