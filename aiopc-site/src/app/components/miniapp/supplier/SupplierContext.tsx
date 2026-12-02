// 供应商全局状态管理
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// 供应商基本信息
interface SupplierInfo {
  id: string;
  name: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  certificationStatus: "未认证" | "审核中" | "已认证";
  businessLicense: string;
  createdAt: string;
  avatar: string;
  level: "普通" | "优质" | "战略";
}

// 核心指标数据
interface DashboardData {
  // 商品数据
  totalProducts: number;        // 总商品数
  onSaleProducts: number;        // 在售商品
  pendingProducts: number;       // 待审核商品
  rejectedProducts: number;      // 已驳回商品
  
  // 订单数据
  totalOrders: number;           // 总订单数
  pendingOrders: number;         // 待发货订单
  shippedOrders: number;         // 已发货订单
  completedOrders: number;       // 已完成订单
  
  // 财务数据
  totalRevenue: number;          // 总营收
  pendingSettlement: number;     // 待结算金额
  settledAmount: number;         // 已结算金额
  availableBalance: number;      // 可提现金额
  withdrawingAmount: number;     // 提现中金额
  
  // 活动数据
  totalActivities: number;       // 总活动数
  activeActivities: number;      // 进行中活动
  pendingApplications: number;   // 待审核申报
  approvedApplications: number;  // 已通过申报
  
  // 今日数据
  todaySales: number;            // 今日销售额
  todayOrders: number;           // 今日订单数
  todayProfit: number;           // 今日利润
  
  // 本月数据
  monthSales: number;            // 本月销售额
  monthOrders: number;           // 本月订单数
  monthProfit: number;           // 本月利润
}

// 未读消息
interface UnreadMessages {
  orders: number;                // 订单消息
  products: number;              // 商品消息
  finance: number;               // 财务消息
  activities: number;            // 活动消息
  system: number;                // 系统消息
}

// Context 类型定义
interface SupplierContextType {
  // 供应商信息
  supplierInfo: SupplierInfo;
  setSupplierInfo: (info: SupplierInfo) => void;
  
  // 核心指标
  dashboardData: DashboardData;
  setDashboardData: (data: DashboardData) => void;
  
  // 未读消息
  unreadMessages: UnreadMessages;
  setUnreadMessages: (messages: UnreadMessages) => void;
  
  // 刷新方法
  refreshData: () => Promise<void>;
  
  // 加载状态
  isLoading: boolean;
}

const SupplierContext = createContext<SupplierContextType | undefined>(undefined);

// Provider 组件
export function SupplierProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  
  // 供应商信息
  const [supplierInfo, setSupplierInfo] = useState<SupplierInfo>({
    id: "SUP001",
    name: "张明",
    companyName: "深圳市优品供应链有限公司",
    contactPerson: "张明",
    phone: "138****8888",
    email: "zhangming@youpin.com",
    address: "广东省深圳市南山区科技园",
    certificationStatus: "已认证",
    businessLicense: "91440300MA5D****XX",
    createdAt: "2024-01-15",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    level: "优质",
  });

  // 核心指标数据
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    // 商品数据
    totalProducts: 45,
    onSaleProducts: 32,
    pendingProducts: 8,
    rejectedProducts: 5,
    
    // 订单数据
    totalOrders: 1256,
    pendingOrders: 23,
    shippedOrders: 45,
    completedOrders: 1188,
    
    // 财务数据
    totalRevenue: 458900,
    pendingSettlement: 45230,
    settledAmount: 328000,
    availableBalance: 12500,
    withdrawingAmount: 3200,
    
    // 活动数据
    totalActivities: 12,
    activeActivities: 3,
    pendingApplications: 2,
    approvedApplications: 8,
    
    // 今日数据
    todaySales: 8960,
    todayOrders: 15,
    todayProfit: 4230,
    
    // 本月数据
    monthSales: 128900,
    monthOrders: 456,
    monthProfit: 62340,
  });

  // 未读消息
  const [unreadMessages, setUnreadMessages] = useState<UnreadMessages>({
    orders: 5,
    products: 3,
    finance: 1,
    activities: 2,
    system: 1,
  });

  // 刷新数据方法
  const refreshData = async () => {
    setIsLoading(true);
    try {
      // TODO: 调用实际API
      // const [info, dashboard, messages] = await Promise.all([
      //   fetchSupplierInfo(),
      //   fetchDashboardData(),
      //   fetchUnreadMessages(),
      // ]);
      // setSupplierInfo(info);
      // setDashboardData(dashboard);
      // setUnreadMessages(messages);
      
      // 模拟API延迟
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error("刷新数据失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 初始化加载
  useEffect(() => {
    refreshData();
  }, []);

  const value: SupplierContextType = {
    supplierInfo,
    setSupplierInfo,
    dashboardData,
    setDashboardData,
    unreadMessages,
    setUnreadMessages,
    refreshData,
    isLoading,
  };

  return (
    <SupplierContext.Provider value={value}>
      {children}
    </SupplierContext.Provider>
  );
}

// Hook 使用 Context
export function useSupplier() {
  const context = useContext(SupplierContext);
  if (context === undefined) {
    throw new Error("useSupplier must be used within a SupplierProvider");
  }
  return context;
}
