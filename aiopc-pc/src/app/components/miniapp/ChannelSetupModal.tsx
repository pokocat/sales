import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Store, Sparkles, Info } from 'lucide-react';
import { channelConfig, projectMarketData, type Project } from './projectData';

interface ChannelSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProjectId: string | null;
  myChannels: string[];
  onSave: (channels: string[]) => void;
}

export function ChannelSetupModal({
  isOpen,
  onClose,
  selectedProjectId,
  myChannels,
  onSave,
}: ChannelSetupModalProps) {
  const [selectedChannels, setSelectedChannels] = useState<string[]>(myChannels);

  // 获取当前项目
  const currentProject = selectedProjectId
    ? projectMarketData.find(p => p.id === selectedProjectId)
    : null;

  // 获取可用的渠道（基于当前项目）
  const availableChannels = currentProject
    ? currentProject.supportedChannels
    : [];

  // 获取所有渠道（用于显示不可用的）
  const allChannelIds = Object.keys(channelConfig);

  const handleToggleChannel = (channelId: string) => {
    // 只有可用的渠道才能切换
    if (!availableChannels.includes(channelId)) return;

    if (selectedChannels.includes(channelId)) {
      setSelectedChannels(selectedChannels.filter(id => id !== channelId));
    } else {
      setSelectedChannels([...selectedChannels, channelId]);
    }
  };

  const handleSave = () => {
    onSave(selectedChannels);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
        {/* 遮罩层 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* 弹窗内容 */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md mx-4 bg-[#0a0a0a] rounded-t-2xl sm:rounded-2xl border border-[#CCFF00]/20 shadow-2xl max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-4 py-4 border-b border-[#CCFF00]/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#CCFF00] flex items-center justify-center">
                  <Store className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-white">
                    设置我擅长的渠道
                  </h3>
                  <p className="text-[9px] text-[#CCFF00]/60 font-medium uppercase">
                    Channel Settings
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 项目信息 */}
            {currentProject ? (
              <div className="bg-[#1a1a1a] rounded-lg p-2.5 border border-[#CCFF00]/10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{currentProject.supplierLogo}</span>
                  <span className="text-xs font-bold text-white">
                    {currentProject.name}
                  </span>
                </div>
                <p className="text-[10px] text-[#CCFF00]/60">
                  只能选择该项目支持的收单渠道
                </p>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-[#CCFF00]/10 to-transparent rounded-lg p-2.5 border border-[#CCFF00]/20">
                <div className="flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-[#CCFF00] flex-shrink-0" />
                  <p className="text-[10px] text-white font-medium">
                    请先选择一个项目，才能设置收单渠道
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 渠道列表 */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 no-scrollbar">
            {currentProject ? (
              <>
                {/* 可用渠道 */}
                <div className="mb-4">
                  <div className="flex items-center gap-1 mb-2">
                    <Sparkles className="w-3 h-3 text-[#CCFF00]" />
                    <span className="text-[10px] font-bold text-[#CCFF00] uppercase">
                      项目支持的渠道
                    </span>
                  </div>
                  {availableChannels.map(channelId => {
                    const channel = channelConfig[channelId];
                    if (!channel) return null;

                    const isSelected = selectedChannels.includes(channelId);

                    return (
                      <button
                        key={channelId}
                        onClick={() => handleToggleChannel(channelId)}
                        className={`w-full p-3 rounded-xl transition-all border-2 ${
                          isSelected
                            ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                            : 'border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#CCFF00]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {/* 渠道图标 */}
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                            style={{ backgroundColor: channel.brandColor }}
                          >
                            {channel.icon}
                          </div>

                          {/* 渠道信息 */}
                          <div className="flex-1 min-w-0 text-left">
                            <div className="text-xs font-bold text-white mb-0.5">
                              {channel.name}
                            </div>
                            <div className="text-[9px] text-gray-400">
                              {isSelected ? '已选择此渠道' : '点击选择'}
                            </div>
                          </div>

                          {/* 选中标识 */}
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                              isSelected
                                ? 'bg-[#CCFF00]'
                                : 'bg-[#2a2a2a] border-2 border-gray-600'
                            }`}
                          >
                            {isSelected && (
                              <Check className="w-4 h-4 text-black" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 不可用渠道 */}
                {allChannelIds.filter(id => !availableChannels.includes(id)).length > 0 && (
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase">
                        项目不支持的渠道
                      </span>
                    </div>
                    {allChannelIds
                      .filter(id => !availableChannels.includes(id))
                      .map(channelId => {
                        const channel = channelConfig[channelId];
                        if (!channel) return null;

                        return (
                          <div
                            key={channelId}
                            className="w-full p-3 rounded-xl bg-[#1a1a1a] border-2 border-[#2a2a2a] opacity-40"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                                style={{ backgroundColor: channel.brandColor }}
                              >
                                {channel.icon}
                              </div>
                              <div className="flex-1 min-w-0 text-left">
                                <div className="text-xs font-bold text-white mb-0.5">
                                  {channel.name}
                                </div>
                                <div className="text-[9px] text-gray-400">
                                  项目不支持
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[#1a1a1a] border border-[#CCFF00]/20 flex items-center justify-center">
                  <Store className="w-8 h-8 text-[#CCFF00]/40" />
                </div>
                <p className="text-sm font-bold text-gray-400">
                  请先选择项目
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {currentProject && (
            <div className="px-4 py-3 border-t border-[#CCFF00]/20 bg-[#0a0a0a]">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-3.5 h-3.5 text-[#CCFF00] flex-shrink-0" />
                <p className="text-[10px] text-[#CCFF00]/80">
                  已选择 <span className="font-bold">{selectedChannels.length}</span> 个渠道，系统将优先推荐匹配这些渠道的商品
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="flex-1 h-10 rounded-xl bg-[#1a1a1a] border border-[#CCFF00]/20 text-white text-xs font-bold hover:border-[#CCFF00]/40 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 h-10 rounded-xl bg-[#CCFF00] text-black text-xs font-bold hover:bg-[#CCFF00]/90 transition-all"
                >
                  保存设置
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
