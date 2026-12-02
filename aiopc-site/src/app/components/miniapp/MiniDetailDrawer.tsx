import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

// 详情抽屉组件
interface DetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  fullHeight?: boolean;
}

export function DetailDrawer({ isOpen, onClose, title, children, fullHeight = false }: DetailDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 z-50 flex items-end justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className={`bg-white rounded-t-3xl w-full overflow-y-auto ${
              fullHeight ? 'h-[95vh]' : 'max-h-[85vh]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between rounded-t-3xl z-10">
              <h3 className="text-[15px] font-bold text-black">{title}</h3>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Skeleton 加载组件
export function Skeleton({ className = '', variant = 'default' }: { className?: string; variant?: 'default' | 'circle' | 'text' }) {
  const baseClass = 'animate-pulse bg-gray-200';
  const variantClass = variant === 'circle' ? 'rounded-full' : variant === 'text' ? 'rounded h-4' : 'rounded-lg';

  return <div className={`${baseClass} ${variantClass} ${className}`} />;
}

// 卡片骨架屏
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex items-start gap-3 mb-3">
        <Skeleton variant="default" className="w-14 h-14 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" className="w-3/4" />
          <Skeleton variant="text" className="w-1/2" />
        </div>
      </div>
      <div className="flex gap-2">
        <Skeleton variant="default" className="flex-1 h-9" />
        <Skeleton variant="default" className="flex-1 h-9" />
      </div>
    </div>
  );
}

// 列表骨架屏
export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}

// 空状态组件
interface EmptyStateProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon, title = '暂无数据', description, action }: EmptyStateProps) {
  return (
    <div className="bg-white rounded-xl p-8 text-center">
      {icon && <div className="flex justify-center mb-3">{icon}</div>}
      <p className="text-[13px] font-bold text-gray-900 mb-1">{title}</p>
      {description && <p className="text-[11px] text-gray-400 mb-4">{description}</p>}
      {action && (
        <button
          onClick={action.onClick}
          className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold hover:bg-gray-900 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

// 状态徽章组件
interface StatusBadgeProps {
  status: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  showDot?: boolean;
}

export function StatusBadge({ status, variant = 'default', showDot = true }: StatusBadgeProps) {
  const colors = {
    success: 'bg-green-50 text-green-700 border-green-200',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    error: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    default: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  const dotColors = {
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    default: 'bg-gray-500',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold border ${colors[variant]}`}>
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {status}
    </span>
  );
}

// 信息行组件（用于详情页）
interface InfoRowProps {
  label: string;
  value: string | ReactNode;
  copyable?: boolean;
}

export function InfoRow({ label, value, copyable = false }: InfoRowProps) {
  const handleCopy = () => {
    if (typeof value === 'string') {
      navigator.clipboard.writeText(value);
    }
  };

  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-[10px] text-gray-500">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-bold text-gray-900">{value}</span>
        {copyable && (
          <button
            onClick={handleCopy}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

// 数据卡片组件（用于KPI展示）
interface DataCardProps {
  icon?: ReactNode;
  label: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: 'default' | 'gradient';
}

export function DataCard({ icon, label, value, trend, variant = 'default' }: DataCardProps) {
  return (
    <div className={`rounded-xl p-3 ${
      variant === 'gradient'
        ? 'bg-gradient-to-br from-black to-gray-800 text-white'
        : 'bg-white shadow-sm'
    }`}>
      <div className="flex items-center gap-1.5 mb-1">
        {icon && <div className={variant === 'gradient' ? 'text-[#CCFF00]' : 'text-gray-600'}>{icon}</div>}
        <span className={`text-[9px] ${variant === 'gradient' ? 'text-white/70' : 'text-gray-500'}`}>{label}</span>
      </div>
      <p className={`text-[18px] font-black font-mono tracking-tighter ${
        variant === 'gradient' ? 'text-white' : 'text-black'
      }`}>
        {value}
      </p>
      {trend && (
        <div className="flex items-center gap-1 mt-1">
          <span className={`text-[8px] font-bold ${
            trend.isPositive
              ? variant === 'gradient' ? 'text-green-300' : 'text-green-600'
              : variant === 'gradient' ? 'text-red-300' : 'text-red-600'
          }`}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </span>
        </div>
      )}
    </div>
  );
}

// 分割线组件
export function Divider({ label }: { label?: string }) {
  if (label) {
    return (
      <div className="flex items-center gap-3 my-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-[10px] text-gray-400 font-bold">{label}</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
    );
  }
  return <div className="h-px bg-gray-200 my-4" />;
}

// 确认对话框组件
interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'default';
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = '确认',
  cancelText = '取消',
  variant = 'default',
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-sm w-full p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[15px] font-bold text-black mb-2">{title}</h3>
            <p className="text-[11px] text-gray-600 mb-4">{message}</p>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-200 transition-colors"
              >
                {cancelText}
              </button>
              <button
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className={`flex-1 py-2.5 rounded-lg text-[11px] font-bold transition-colors ${
                  variant === 'danger'
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-black text-[#CCFF00] hover:bg-gray-900'
                }`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
