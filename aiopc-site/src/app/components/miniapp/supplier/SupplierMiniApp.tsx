// 供应商主入口页面 - 赛博朋克黄绿黑风格
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { SupplierProvider } from "./SupplierContext";
import { SupplierHeader } from "./components/SupplierHeader";
import { SupplierBottomNav } from "./components/SupplierBottomNav";
import { SupplierHome } from "./SupplierHome";

// 已改造模块
import { SupplierDataCenter } from "./modules/dashboard/SupplierDataCenter";
import { SupplierProductHub } from "./modules/products/SupplierProductHub";
import { SupplierOrderManagement } from "./modules/orders/SupplierOrderManagement";
import { SupplierFinanceWithdraw } from "./modules/finance/SupplierFinanceWithdraw";
import { SupplierActivityCenter } from "./modules/activities/SupplierActivityCenter";
import { SupplierProfile } from "./components/SupplierProfile";

export function SupplierMiniApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [subPage, setSubPage] = useState<string | undefined>(undefined);

  // 导航处理
  const handleNavigate = (tab: string, sub?: string) => {
    setActiveTab(tab);
    setSubPage(sub);
  };

  // 获取Header标题
  const getHeaderTitle = () => {
    switch (activeTab) {
      case "home":
        return subPage === "dashboard" ? "数据看板" :
               subPage === "activities" ? "活动申报" :
               "供应商中心";
      case "products":
        return "商品管理";
      case "orders":
        return "订单处理";
      case "finance":
        return "收益财务";
      case "profile":
        return "个人中心";
      default:
        return "供应商中心";
    }
  };

  // 获取Header副标题
  const getHeaderSubtitle = () => {
    switch (activeTab) {
      case "home":
        return "供应链管理中心";
      case "products":
        return "商品上传、审核、素材管理";
      case "orders":
        return "订单发货、物流跟踪";
      case "finance":
        return "结算提现、收益统计";
      case "profile":
        return "账户设置、认证管理";
      default:
        return "";
    }
  };

  // 渲染���容
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        if (subPage === "dashboard") {
          return <SupplierDataCenter />;
        }
        if (subPage === "activities") {
          return <SupplierActivityCenter />;
        }
        return <SupplierHome onNavigate={handleNavigate} />;

      case "products":
        return <SupplierProductHub />;

      case "orders":
        return <SupplierOrderManagement />;

      case "finance":
        return <SupplierFinanceWithdraw />;

      case "profile":
        return <SupplierProfile />;

      default:
        return <SupplierHome onNavigate={handleNavigate} />;
    }
  };

  return (
    <SupplierProvider>
      <div className="h-full bg-[#F5F7F9] flex flex-col">
        {/* Header */}
        <SupplierHeader
          title={getHeaderTitle()}
          subtitle={getHeaderSubtitle()}
          showBack={subPage !== undefined}
          onBack={subPage ? () => setSubPage(undefined) : undefined}
        />

        {/* 内容区域 */}
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>

        {/* 底部导航 */}
        <SupplierBottomNav activeTab={activeTab} onChange={setActiveTab} />
      </div>
    </SupplierProvider>
  );
}