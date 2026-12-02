/**
 * MiniAgentPurchase.tsx UI集成代码片段
 *
 * 将以下代码片段插入到MiniAgentPurchase.tsx的相应位置
 * 注意：本文件仅供参考，不可直接导入
 */

export {};

/*
============================================
片段1：在产品Tab的Header中添加项目选择器
位置：在搜索框或排序按钮上方
============================================

<div className="px-4 py-3 bg-[#0a0a0a] border-b border-[#CCFF00]/20">
  <div className="mb-3">
    <div className="flex items-center gap-2 mb-2">
      <span className="text-[10px] font-bold text-[#CCFF00] uppercase">当前项目</span>
    </div>
    <ProjectSelector
      selectedProjectId={selectedProjectId}
      onSelectProject={setSelectedProjectId}
      onNavigateToMarket={() => onNavigate?.('project_market')}
    />
  </div>
  <div className="flex items-center gap-2">
    <button
      onClick={() => setShowChannelSetup(true)}
      disabled={!selectedProjectId}
      className={`flex-1 h-9 ...`}
    >
      设置渠道
    </button>
  </div>
</div>

============================================
片段2：在return最外层添加渠道设置弹窗
位置：return语句的最后，所有内容之外
============================================

return (
  <div className="h-full flex flex-col bg-gray-50">
    <ChannelSetupModal
      isOpen={showChannelSetup}
      onClose={() => setShowChannelSetup(false)}
      selectedProjectId={selectedProjectId}
      myChannels={myChannels}
      onSave={(channels) => {
        setMyChannels(channels);
        toast.success(`已设置${channels.length}个擅长渠道`);
      }}
    />
  </div>
);

============================================
片段3（可选）：在商品卡片中显示匹配度标签
============================================

const mappedProduct = {
  ...product,
  marketPrice: product.price,
  projectName: product.projectName,
  channelMatchLevel: product.channelMatchLevel,
  officialChannels: product.officialChannels,
};

============================================
使用说明
============================================

1. 片段1是必须的，提供项目选择和渠道设置入口
2. 片段2是必须的，渲染渠道设置弹窗
3. 片段3-5是可选的，根据UI需求选择使用

注意事项：
- 确保已经导入ProjectSelector和ChannelSetupModal组件
- 确保状态变量已定义（selectedProjectId, myChannels, showChannelSetup等）
- 确保onNavigate prop已经传递
- 根据实际的UI布局调整样式类名
*/
