import { motion } from 'motion/react';
import {
  Upload, Package, ShoppingCart, DollarSign,
  Users, FileText, Settings, Download, Share2, BarChart3,
  Bell, MessageSquare, HelpCircle, Star, LayoutList, Image as ImageIcon
} from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: JSX.Element;
  color: string;
  onClick: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
  title?: string;
  columns?: 3 | 4 | 5;
}

export function QuickActions({ actions, title = '快捷操作', columns = 4 }: QuickActionsProps) {
  const gridCols = {
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  }[columns];

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-[12px] font-bold text-black mb-3">{title}</h3>
      <div className={`grid ${gridCols} gap-3`}>
        {actions.map((action, index) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={action.onClick}
            className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 active:scale-95 transition-all"
          >
            <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center`}>
              {action.icon}
            </div>
            <span className="text-[9px] font-bold text-gray-700 text-center leading-tight">
              {action.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// 预设的快捷操作配置
export const supplierQuickActions = (onNavigate: (page: string) => void): QuickAction[] => [
  {
    id: 'upload',
    label: '上架商品',
    icon: <Upload className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-blue-500 to-blue-600',
    onClick: () => onNavigate('self_upload'),
  },
  {
    id: 'products',
    label: '商品管理',
    icon: <Package className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-green-500 to-green-600',
    onClick: () => onNavigate('supplier_products'),
  },
  {
    id: 'orders',
    label: '待发货',
    icon: <ShoppingCart className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-orange-500 to-orange-600',
    onClick: () => onNavigate('pending_orders'),
  },
  {
    id: 'analysis',
    label: '素材工场',
    icon: <ImageIcon className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-purple-500 to-purple-600',
    onClick: () => onNavigate('product_analysis'),
  },
  {
    id: 'finance',
    label: '财务结算',
    icon: <DollarSign className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    onClick: () => onNavigate('sales_data'),
  },
  {
    id: 'team',
    label: '团队管理',
    icon: <Users className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-pink-500 to-pink-600',
    onClick: () => onNavigate('sub_suppliers'),
  },
  {
    id: 'knowledge',
    label: '知识中心',
    icon: <FileText className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    onClick: () => onNavigate('knowledge_hub'),
  },
  {
    id: 'settings',
    label: '账户设置',
    icon: <Settings className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-gray-500 to-gray-600',
    onClick: () => onNavigate('profile'),
  },
];

export const platformQuickActions = (onNavigate: (page: string) => void): QuickAction[] => [
  {
    id: 'dashboard',
    label: '运营看板',
    icon: <BarChart3 className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-blue-500 to-blue-600',
    onClick: () => onNavigate('platform_dashboard'),
  },
  {
    id: 'products',
    label: '商品管理',
    icon: <Package className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-green-500 to-green-600',
    onClick: () => onNavigate('platform_product_center'),
  },
  {
    id: 'supply',
    label: '上架配置',
    icon: <LayoutList className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-purple-500 to-purple-600',
    onClick: () => onNavigate('platform_supply'),
  },
  {
    id: 'suppliers',
    label: '供应商',
    icon: <Users className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-orange-500 to-orange-600',
    onClick: () => onNavigate('supplier_list'),
  },
  {
    id: 'finance',
    label: '财务管理',
    icon: <DollarSign className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    onClick: () => onNavigate('financial_report'),
  },
  {
    id: 'notifications',
    label: '消息通知',
    icon: <Bell className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-red-500 to-red-600',
    onClick: () => onNavigate('chat_detail'),
  },
  {
    id: 'reports',
    label: '数据报表',
    icon: <Download className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    onClick: () => onNavigate('financial_report'),
  },
  {
    id: 'settings',
    label: '系统设置',
    icon: <Settings className="w-5 h-5 text-white" />,
    color: 'bg-gradient-to-br from-gray-500 to-gray-600',
    onClick: () => onNavigate('profile'),
  },
];

// 统计卡片组件
interface StatCardProps {
  label: string;
  value: string | number;
  icon: JSX.Element;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color?: string;
  onClick?: () => void;
}

export function StatCard({ label, value, icon, trend, color = 'bg-blue-500', onClick }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className={`bg-white rounded-xl p-4 shadow-sm ${onClick ? 'cursor-pointer hover:shadow-md' : ''} transition-all`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] text-gray-500 font-bold">{label}</span>
        <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <p className="text-[20px] font-black text-black font-mono mb-1">{value}</p>
      {trend && (
        <div className={`flex items-center gap-1 text-[9px] font-bold ${
          trend.isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {trend.isPositive ? '↑' : '↓'}
          <span>{trend.value}</span>
        </div>
      )}
    </motion.div>
  );
}

// 动作按钮组
interface ActionButtonGroupProps {
  buttons: {
    id: string;
    label: string;
    icon?: JSX.Element;
    variant?: 'primary' | 'secondary' | 'outline';
    onClick: () => void;
  }[];
}

export function ActionButtonGroup({ buttons }: ActionButtonGroupProps) {
  return (
    <div className="flex gap-2">
      {buttons.map((button) => (
        <button
          key={button.id}
          onClick={button.onClick}
          className={`flex-1 py-3 rounded-xl text-[12px] font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
            button.variant === 'primary'
              ? 'bg-black text-[#CCFF00] hover:bg-gray-900'
              : button.variant === 'secondary'
              ? 'bg-[#CCFF00] text-black hover:bg-[#CCFF00]/90'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {button.icon}
          {button.label}
        </button>
      ))}
    </div>
  );
}

// 空状态组件增强版
interface EnhancedEmptyStateProps {
  icon: JSX.Element;
  title: string;
  description: string;
  actions?: {
    id: string;
    label: string;
    icon?: JSX.Element;
    primary?: boolean;
    onClick: () => void;
  }[];
}

export function EnhancedEmptyState({ icon, title, description, actions }: EnhancedEmptyStateProps) {
  return (
    <div className="bg-white rounded-xl p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-[14px] font-bold text-black mb-2">{title}</h3>
      <p className="text-[11px] text-gray-500 mb-4 leading-relaxed">{description}</p>
      {actions && actions.length > 0 && (
        <div className="flex gap-2 justify-center">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={`px-4 py-2 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                action.primary
                  ? 'bg-black text-[#CCFF00] hover:bg-gray-900'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
