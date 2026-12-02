import { motion, AnimatePresence } from "motion/react";
import { X, RotateCcw, Check, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { getPlatformLogoStyle, getScaledSpriteLogoStyle } from "../../config/platformLogos";

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterState) => void;
  currentFilters: FilterState;
}

export interface FilterState {
  productTypes: string[];
  categories: string[];
  positioning: string[];
  formats: string[];
  scenarios: string[];
  supplyMethods: string[];
  channels: string[];
  authStatus: string[];
  stockStatus: string[];
}

export function FilterDrawer({ isOpen, onClose, onApplyFilters, currentFilters }: FilterDrawerProps) {
  const [filters, setFilters] = useState<FilterState>(currentFilters);
  const [expandedSupplyGroups, setExpandedSupplyGroups] = useState<Record<string, boolean>>({
    fulfillment: true,
    cps: true,
    source: false,
    rights: false,
  });
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    productTypes: true,
    formats: true,
    channels: true,
    categories: false,
    positioning: false,
    scenarios: false,
  });

  useEffect(() => {
    if (isOpen) {
      setFilters({ ...currentFilters, authStatus: [] });
    }
  }, [isOpen, currentFilters]);

  // 产品类型
  const productTypes = [
    { id: "all", name: "全部类型" },
    { id: "physical", name: "普通实物" },
    { id: "cross_border", name: "跨境" },
    { id: "medicine", name: "药品保健" },
    { id: "virtual", name: "虚拟权益/码卡" },
    { id: "local_service", name: "本地生活" },
    { id: "knowledge", name: "知识付费" },
    { id: "enterprise", name: "企业服务" },
    { id: "cps", name: "CPS佣金" },
  ];

  // 商品类目
  const categories = [
    { id: "all", name: "全部类目" },
    { id: "food", name: "食品饮品" },
    { id: "daily", name: "日用品" },
    { id: "home", name: "家居家纺" },
    { id: "beauty", name: "美妆个护" },
    { id: "health", name: "健康营养" },
    { id: "baby_pet", name: "母婴宠物" },
    { id: "fashion", name: "服饰鞋包" },
    { id: "digital", name: "数码电子" },
    { id: "stationery", name: "文具办公" },
    { id: "education", name: "教育培训" },
    { id: "enterprise_service", name: "企业服务" },
    { id: "local_life", name: "本地生活" },
    { id: "medical", name: "医疗健康" },
    { id: "entertainment", name: "文娱内容" },
    { id: "virtual_rights", name: "虚拟权益" },
    { id: "travel", name: "酒旅票券" },
  ];

  // 商品定位
  const positioning = [
    { id: "all", name: "全部定位" },
    { id: "threshold", name: "门槛品" },
    { id: "traffic", name: "引流品" },
    { id: "profit", name: "利润品" },
    { id: "hot", name: "爆款品" },
    { id: "repurchase", name: "复购品" },
    { id: "image", name: "形象品" },
    { id: "activity", name: "活动品" },
    { id: "seasonal", name: "季节品" },
    { id: "gift", name: "赠品" },
    { id: "member", name: "会员专享" },
  ];

  // 商品形态
  const formats = [
    { id: "all", name: "全部形态" },
    { id: "single", name: "单品" },
    { id: "combo", name: "组合套餐" },
    { id: "threshold_pack", name: "门槛礼包" },
    { id: "gift_pack", name: "赠品包" },
    { id: "member_pack", name: "会员专享包" },
    { id: "activity_pack", name: "活动套装" },
    { id: "virtual_combo", name: "虚拟组合包" },
  ];

  // 运营场景
  const scenarios = [
    { id: "all", name: "全部场景" },
    { id: "flash_sale", name: "今日秒杀" },
    { id: "group_buy", name: "每日团购" },
    { id: "newcomer", name: "新人专区" },
    { id: "limited_time", name: "限时抢购" },
    { id: "member_only", name: "会员专享" },
    { id: "agent_threshold", name: "渠道门槛专区" },
    { id: "hot_products", name: "爆款推荐" },
    { id: "profit_zone", name: "利润专区" },
    { id: "repurchase_zone", name: "复购专区" },
    { id: "community", name: "社群团购" },
    { id: "livestream", name: "直播带货" },
    { id: "festival", name: "节日活动" },
    { id: "homepage", name: "首页推荐" },
  ];

  // 供货/合作：按平台选货动作分组，但仍统一落到 supplyMethods 字段
  const supplyMethodGroups = [
    {
      id: "fulfillment",
      title: "基础履约",
      options: [
        { id: "all", name: "全部" },
        { id: "wholesale", name: "批采" },
        { id: "dropship", name: "一件代发" },
        { id: "wholesale_collect", name: "批采+代收" },
        { id: "dropship_collect", name: "代发+代收" },
      ],
    },
    {
      id: "cps",
      title: "平台CPS",
      options: [
        { id: "cps_all", name: "全平台" },
        { id: "cps_wechat", name: "微信" },
        { id: "cps_taobao", name: "淘宝" },
        { id: "cps_jd", name: "京东" },
        { id: "cps_pdd", name: "拼多多" },
        { id: "cps_douyin", name: "抖音" },
        { id: "cps_kuaishou", name: "快手" },
        { id: "cps_xiaohongshu", name: "小红书" },
        { id: "cps_meituan", name: "美团" },
        { id: "cps_dewu", name: "得物" },
      ],
    },
    {
      id: "source",
      title: "特殊货源",
      options: [
        { id: "overseas", name: "直邮" },
        { id: "bonded", name: "保税仓" },
        { id: "domestic_spot", name: "国内现货" },
        { id: "brand_direct", name: "品牌直供" },
        { id: "virtual_code", name: "虚拟码" },
      ],
    },
    {
      id: "rights",
      title: "合作权益",
      options: [
        { id: "exclusive", name: "独家" },
        { id: "oem", name: "OEM" },
        { id: "brand_auth", name: "品牌授权" },
        { id: "co_brand", name: "联名定制" },
      ],
    },
  ];

  // 收单渠道（官方代销渠道）
  const channels = [
    { id: "all", name: "全部渠道" },
    { id: "wechat_video", name: "微信小店" },
    { id: "douyin", name: "抖音" },
    { id: "taobao", name: "淘宝" },
    { id: "pinduoduo", name: "拼多多" },
    { id: "xiaohongshu", name: "小红书" },
    { id: "kuaishou", name: "快手" },
    { id: "caiyun_miniapp", name: "财运便利店" },
    { id: "kaosheng_miniapp", name: "考生星球" },
    { id: "nutrition_miniapp", name: "营养补充剂" },
    { id: "jingyan_miniapp", name: "惊艳知识付费" },
    { id: "aisinger_miniapp", name: "AI歌手" },
    { id: "aiad_miniapp", name: "AI超级广告" },
    { id: "aimedia_miniapp", name: "AI自媒体" },
    { id: "aiip_miniapp", name: "AI创始人IP" },
    { id: "zhishixingqiu", name: "知识星球" },
    { id: "private_domain", name: "私域成交" },
  ];

  const toggleFilter = (section: keyof FilterState, id: string) => {
    setFilters(prev => {
      const current = prev[section];

      // 如果选中"全部"，清空其他选项
      if (id === "all") {
        return { ...prev, [section]: [] };
      }

      // 如果已选中，取消选中
      if (current.includes(id)) {
        return { ...prev, [section]: current.filter(item => item !== id) };
      }

      // 添加选中
      return { ...prev, [section]: [...current, id] };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      productTypes: [],
      categories: [],
      positioning: [],
      formats: [],
      scenarios: [],
      supplyMethods: [],
      channels: [],
      authStatus: [],
      stockStatus: [],
    });
  };

  const applyFilters = () => {
    onApplyFilters({ ...filters, authStatus: [] });
    onClose();
  };

  const getActiveFilterCount = () => {
    return Object.entries(filters).reduce((sum, [key, arr]) => key === "authStatus" ? sum : sum + arr.length, 0);
  };

  const compactNameMap: Record<string, string> = {
    "虚拟权益/码卡": "虚拟权益",
    "批发+官方代收": "批采+代收",
    "一件代发+官方代收": "代发+代收",
    "拼多多CPS": "拼多多",
    "小红书CPS": "小红书",
    "支持代发": "可代发",
    "渠道门槛专区": "门槛专区",
    "惊艳知识付费": "惊艳知识",
    "AI超级广告": "AI广告",
    "AI创始人IP": "创始人IP",
  };

  const getCompactName = (name: string) => compactNameMap[name] || name;

  const renderSupplyGroupOptions = (options: Array<{ id: string; name: string }>) => (
    <div className="flex flex-wrap gap-1 p-1.5 pt-1">
      {options.map(option => {
        const isSelected = filters.supplyMethods.includes(option.id);
        const isAll = option.id === "all";
        const noneSelected = filters.supplyMethods.length === 0;

        return (
          <button
            key={option.id}
            onClick={() => toggleFilter("supplyMethods", option.id)}
            className={`h-6 min-w-0 px-1.5 rounded-md text-[8px] font-bold transition-all ${
              isSelected || (isAll && noneSelected)
                ? "bg-black text-[#CCFF00] border border-black shadow-sm"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400"
            }`}
            title={option.name}
          >
            <div className="w-full flex items-center justify-center gap-1 min-w-0">
              {(isSelected || (isAll && noneSelected)) && (
                <Check className="w-2.5 h-2.5 shrink-0" />
              )}
              <span className="whitespace-nowrap leading-none">{option.name}</span>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderSupplyMethodSection = () => {
    const selectedCount = filters.supplyMethods.length;
    return (
      <div className="rounded-lg border border-gray-100 bg-white overflow-hidden">
        <div className="h-6 flex items-center gap-2 px-2 bg-gray-50 border-b border-gray-100">
          <span className="text-[11px] font-black text-gray-900">供货/合作</span>
          {selectedCount > 0 && (
            <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded-full leading-none">
              {selectedCount}
            </span>
          )}
        </div>

        <div className="divide-y divide-gray-100">
          {supplyMethodGroups.map(group => {
            const groupSelectedCount = group.options.filter(option => filters.supplyMethods.includes(option.id)).length;
            const isExpanded = expandedSupplyGroups[group.id];

            return (
              <div key={group.id}>
                <button
                  onClick={() => setExpandedSupplyGroups(prev => ({ ...prev, [group.id]: !prev[group.id] }))}
                  className="w-full h-7 px-2 flex items-center justify-between text-left"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black text-gray-800">{group.title}</span>
                    {groupSelectedCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-gray-900 text-[#CCFF00] text-[8px] font-black leading-none">
                        {groupSelectedCount}
                      </span>
                    )}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>
                {isExpanded && renderSupplyGroupOptions(group.options)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderFilterSection = (
    title: string,
    section: keyof FilterState,
    options: Array<{ id: string; name: string }>
  ) => {
    const selectedCount = filters[section].length;
    const isChannelSection = section === "channels";
    const isExpanded = expandedSections[section] ?? true;

    const renderChannelIcon = (id: string) => {
      if (id === "all") return null;
      const logoStyle = getPlatformLogoStyle(id);
      const spriteStyle = getScaledSpriteLogoStyle(id, 30, 14);
      const isLight = !logoStyle.useLogo && logoStyle.backgroundColor === "#CCFF00";

      return (
        <span
          className={`relative rounded-[4px] overflow-hidden border border-gray-200 shrink-0 ${isLight ? "text-black" : "text-white"}`}
          style={{ width: 16, height: 16, backgroundColor: spriteStyle ? "#fff" : logoStyle.backgroundColor }}
          title={logoStyle.platformName}
        >
          {spriteStyle ? (
            <span
              className="absolute left-1/2 top-1/2 h-[14px] w-[30px] -translate-x-1/2 -translate-y-1/2"
              style={{ ...spriteStyle, backgroundRepeat: "no-repeat" }}
            />
          ) : (
            <span className="w-full h-full flex items-center justify-center text-[7px] font-black leading-none">
              {logoStyle.shortName}
            </span>
          )}
        </span>
      );
    };

    return (
      <div className="rounded-lg border border-gray-100 bg-white overflow-hidden">
        <button
          onClick={() => setExpandedSections(prev => ({ ...prev, [section]: !isExpanded }))}
          className="w-full h-6 flex items-center justify-between gap-2 px-2 bg-gray-50 border-b border-gray-100"
        >
          <span className="flex items-center gap-1.5">
            <span className="text-[11px] font-black text-gray-900">{title}</span>
            {selectedCount > 0 && (
              <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded-full leading-none">
                {selectedCount}
              </span>
            )}
          </span>
          <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
        </button>

        {isExpanded && <div className="flex flex-wrap gap-1 p-1.5">
          {options.map(option => {
            const isSelected = filters[section].includes(option.id);
            const isAll = option.id === "all";
            const noneSelected = filters[section].length === 0;
            const compactName = getCompactName(option.name);

            return (
              <button
                key={option.id}
                onClick={() => toggleFilter(section, option.id)}
                className={`h-6 min-w-0 px-1.5 rounded-md text-[8px] font-bold transition-all ${
                  isSelected || (isAll && noneSelected)
                    ? "bg-black text-[#CCFF00] border border-black shadow-sm"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400"
                }`}
                title={option.name}
              >
                <div className="w-full flex items-center justify-center gap-1 min-w-0">
                  {(isSelected || (isAll && noneSelected)) && (
                    <Check className="w-2.5 h-2.5 shrink-0" />
                  )}
                  {isChannelSection && renderChannelIcon(option.id)}
                  <span className="whitespace-nowrap leading-none">{compactName}</span>
                </div>
              </button>
            );
          })}
        </div>}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={onClose}
          />

          {/* 下拉窗口 */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-2 mx-auto w-[calc(100vw-24px)] max-w-[390px] bg-white z-[9999] flex flex-col shadow-2xl rounded-[16px] overflow-hidden"
            style={{ maxHeight: "84vh" }}
          >
            {/* 头部 */}
            <div className="px-3 py-1.5 border-b border-gray-100 bg-white">
              <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-gray-200" />
                <h3 className="text-[13px] font-black text-black">筛选商品</h3>
                {getActiveFilterCount() > 0 && (
                  <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[9px] font-black rounded-full">
                    已选 {getActiveFilterCount()}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              </div>
            </div>

            {/* 滚动内容 */}
            <div className="flex-1 overflow-y-auto px-2 py-1.5 space-y-1.5 bg-gray-50/70">
              {renderFilterSection("产品类型", "productTypes", productTypes)}
              {renderFilterSection("商品形态", "formats", formats)}
              {renderSupplyMethodSection()}
              {renderFilterSection("收单渠道", "channels", channels)}
              {renderFilterSection("商品类目", "categories", categories)}
              {renderFilterSection("商品定位", "positioning", positioning)}
              {renderFilterSection("运营场景", "scenarios", scenarios)}
            </div>

            {/* 底部按钮 */}
            <div className="px-2.5 pt-2 pb-2.5 border-t border-gray-100 bg-white">
              <div className="flex gap-2">
                <button
                  onClick={clearAllFilters}
                  className="flex-1 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-black text-[10px] hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重置
                </button>
                <button
                  onClick={applyFilters}
                  className="flex-[2] h-8 rounded-lg bg-black text-[#CCFF00] font-black text-[10px] hover:bg-gray-800 transition-colors"
                >
                  查看结果 {getActiveFilterCount() > 0 ? `(${getActiveFilterCount()})` : ""}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
