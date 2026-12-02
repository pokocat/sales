import { motion } from "motion/react";
import { ChevronRight, DollarSign, Users, TrendingUp, Gift } from "lucide-react";

interface LevelCardProps {
  level: any;
  index: number;
  isExpanded: boolean;
  onClick: () => void;
  onEdit?: (level: any) => void;
}

export function ProfitLevelCard({ level, index, isExpanded, onClick, onEdit }: LevelCardProps) {
  const getLevelColor = (levelId: string) => {
    const colors: Record<string, string> = {
      "G1": "#CCFF00",
      "G2": "#a855f7",
      "G3": "#3b82f6",
      "G4": "#f59e0b",
      "G5": "#10b981",
      "D1": "#CCFF00",
      "D2": "#a855f7",
      "D3": "#3b82f6",
      "D4": "#f59e0b",
      "D5": "#10b981",
    };
    return colors[levelId] || "#6b7280";
  };

  const levelColor = getLevelColor(level.id || level.code);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
    >
      {/* 等级头部 */}
      <div
        className="p-4 flex items-center justify-between cursor-pointer"
        style={{ background: `linear-gradient(135deg, ${levelColor}15, ${levelColor}05)` }}
        onClick={onClick}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
            style={{ backgroundColor: levelColor, color: "#000" }}
          >
            <span className="text-lg font-black">{level.id || level.code}</span>
          </div>
          <div>
            <h3 className="text-sm font-black text-gray-900">{level.name}</h3>
            <p className="text-xs text-gray-500">折扣: {level.discount}%</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </motion.div>
      </div>

      {/* 展开内容 */}
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-gray-100"
        >
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-bold text-gray-600">折扣率</span>
                </div>
                <div className="text-lg font-black text-gray-900">{level.discount}%</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-bold text-gray-600">团队规模</span>
                </div>
                <div className="text-lg font-black text-gray-900">{level.team}</div>
              </div>
            </div>

            {level.conditions && (
              <div className="bg-blue-50 rounded-xl p-3">
                <div className="text-xs font-bold text-blue-600 mb-1">晋升条件</div>
                <div className="text-xs text-gray-700">{level.conditions}</div>
              </div>
            )}

            {level.benefits && (
              <div className="bg-purple-50 rounded-xl p-3">
                <div className="text-xs font-bold text-purple-600 mb-1">权益说明</div>
                <div className="text-xs text-gray-700">{level.benefits}</div>
              </div>
            )}

            {onEdit && (
              <button
                onClick={() => onEdit(level)}
                className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg text-sm font-bold hover:shadow-lg transition-all"
              >
                编辑配置
              </button>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
