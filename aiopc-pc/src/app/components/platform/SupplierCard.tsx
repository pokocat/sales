import React from 'react';
import { toast } from 'sonner';
import {
  Users, CheckCircle, Phone, Mail, MapPin, ChevronRight, DollarSign,
  ShoppingBag, MessageSquare, Building2, QrCode, RotateCcw, Star, Eye,
  AlertCircle
} from 'lucide-react';
import type { Supplier } from './UnifiedSupplierManagement';

// Helper functions
const getProductTypeStyle = (type: string) => {
    const typeMap: Record<string, { emoji: string; bgClass: string; textClass: string; shadowClass: string }> = {
      '跨境电商': { emoji: '🌏', bgClass: 'bg-blue-500', textClass: 'text-white', shadowClass: 'shadow-blue-200' },
      'CPS分销': { emoji: '💰', bgClass: 'bg-purple-500', textClass: 'text-white', shadowClass: 'shadow-purple-200' },
      '知识付费': { emoji: '📚', bgClass: 'bg-indigo-500', textClass: 'text-white', shadowClass: 'shadow-indigo-200' },
      '药品保健': { emoji: '💊', bgClass: 'bg-green-500', textClass: 'text-white', shadowClass: 'shadow-green-200' },
      '普通商品': { emoji: '📦', bgClass: 'bg-gray-600', textClass: 'text-white', shadowClass: 'shadow-gray-200' },
      '本地生活': { emoji: '🏪', bgClass: 'bg-orange-500', textClass: 'text-white', shadowClass: 'shadow-orange-200' },
      '企业服务': { emoji: '🏢', bgClass: 'bg-teal-500', textClass: 'text-white', shadowClass: 'shadow-teal-200' },
    };
    return typeMap[type] || { emoji: '📦', bgClass: 'bg-gray-600', textClass: 'text-white', shadowClass: 'shadow-gray-200' };
};

const getAuditStageText = (stage?: string) => {
    switch (stage) {
      case 'referrer': return '推荐人审核中';
      case 'superior': return '上级审核中';
      case 'company': return '公司审核中';
      default: return '待审核';
    }
};

const getAuditStageColor = (stage?: string) => {
    switch (stage) {
      case 'referrer': return 'bg-blue-100 text-blue-700';
      case 'superior': return 'bg-purple-100 text-purple-700';
      case 'company': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
};

interface SupplierCardProps {
  supplier: Supplier;
  index: number;
  type: 'all' | 'pending' | 'approved' | 'rejected' | 'blacklist';
  onAudit?: (supplier: Supplier) => void;
  onView?: (supplier: Supplier) => void;
  onProduct?: (supplier: Supplier) => void;
}

export const SupplierCard: React.FC<SupplierCardProps> = ({ 
  supplier, 
  index, 
  type, 
  onAudit, 
  onView, 
  onProduct 
}) => {
  const isApproved = type === 'approved' || supplier.status === 'approved';
  const isRejected = type === 'rejected' || supplier.status === 'rejected';
  const isPending = type === 'pending' || supplier.status === 'pending';

  const dateLabel = isApproved ? '通过时间' : '提交时间';
  const dateValue = isApproved ? (supplier.approvedDate || supplier.submittedDate) : supplier.submittedDate;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="px-3 py-2">
        <div className="flex gap-2">
          {/* 左侧：序号、申请信息和微信 */}
          <div className="flex flex-col gap-1 w-32 flex-shrink-0">
            {/* 序号和时间 */}
            <div className="bg-gray-50 rounded p-1">
              <div className="flex items-center gap-1 mb-0.5">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${isApproved ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-blue-500 to-blue-600'}`}>
                  <span className="text-white font-bold text-[8px]">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[7px] text-gray-500 leading-none">{dateLabel}</span>
                    <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{dateValue}</span>
                  </div>
                </div>
              </div>
              <div className="pl-5">
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-[7px] text-gray-500 leading-none">编号</span>
                  <span className="text-[8px] font-mono font-bold text-gray-900 truncate leading-tight">{supplier.name}</span>
                </div>
                {supplier.shortName && (
                  <div className="text-[8px] text-gray-700 truncate leading-tight">{supplier.shortName}</div>
                )}
              </div>
            </div>

            {/* 微信信息和服务群整合卡片 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded p-1">
              {/* 第一行：微信头像信息 */}
              <div className="flex gap-1 mb-1">
                <img
                  src={supplier.wechatAvatar}
                  alt={supplier.wechatName}
                  className="w-8 h-8 rounded object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[8px] font-semibold text-gray-900 truncate leading-tight">
                    {supplier.wechatName}
                  </div>
                  <div className="text-[7px] text-green-600 truncate font-medium leading-tight">
                    {supplier.wechatId}
                  </div>
                  <div 
                    className="text-[7px] font-semibold text-blue-900 cursor-pointer hover:bg-green-100 rounded px-0.5 py-0.5 transition-colors leading-tight mt-0.5"
                    onClick={(e) => {
                      e.stopPropagation();
                      const remark = `${supplier.name}-${supplier.shortName || '供应商'}-${supplier.contactPerson}`;
                      const textArea = document.createElement('textarea');
                      textArea.value = remark;
                      textArea.style.position = 'fixed';
                      textArea.style.left = '-999999px';
                      document.body.appendChild(textArea);
                      textArea.select();
                      try {
                        document.execCommand('copy');
                        toast.success('已复制备注', { description: remark });
                      } catch (err) {
                        console.error('复制失败:', err);
                      }
                      document.body.removeChild(textArea);
                    }}
                    title="点击复制备注"
                  >
                    {supplier.name}-{supplier.shortName || '供应商'}-{supplier.contactPerson}
                  </div>
                </div>
              </div>

              {/* 第二行：添加好友按钮 */}
              <div className="flex gap-1 mb-1 pb-1 border-b border-green-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toast.info('正在使用微信添加好友...');
                  }}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                >
                  <MessageSquare className="w-2 h-2 inline mr-0.5" />
                  微信添加
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toast.info('正在使用企业微信添加好友...');
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                >
                  <Building2 className="w-2 h-2 inline mr-0.5" />
                  企微添加
                </button>
              </div>

              {/* 第三行：服务群二维码和群昵称 */}
              <div className="flex gap-1 items-center">
                <div className="w-8 h-8 bg-white rounded p-0.5 flex items-center justify-center relative flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 rounded flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-purple-600" />
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full flex items-center justify-center">
                      <RotateCcw className="w-1 h-1 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[7px] text-purple-700 flex items-center gap-0.5 leading-none">
                    <Users className="w-2 h-2" />
                    <span>服务群</span>
                  </div>
                  <div className="text-[7px] font-semibold text-purple-900 truncate leading-tight">
                    {supplier.name}-{supplier.shortName || '供应商'}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.info('正在打开服务群...');
                    }}
                    className="mt-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                  >
                    进群
                  </button>
                </div>
              </div>
            </div>

            {/* 申请版本 */}
            {supplier.version && supplier.version > 1 && (
              <div className="bg-orange-50 rounded px-1 py-0.5">
                <div className="text-[8px] text-orange-600 text-center font-semibold leading-tight">
                  第{supplier.version}次申请
                </div>
              </div>
            )}
          </div>

          {/* 中间：供应商基本信息 */}
          <div className="flex-1 min-w-0 space-y-1 mx-[30px] my-[0px]">
            {/* 公司名称和分类 */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-bold text-gray-900 text-sm">{supplier.companyName}</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900 text-sm">{supplier.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md border border-blue-200 px-2 py-0.5">
                  <span className="text-xs font-semibold text-blue-700">{supplier.category}</span>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="text-xs text-gray-600">{supplier.contactPerson}</span>
                </div>
                {supplier.productType && (() => {
                  const style = getProductTypeStyle(supplier.productType);
                  return (
                    <span className={`px-1.5 py-0.5 ${style.bgClass}/90 backdrop-blur-sm text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-md`}>
                      {style.emoji} {supplier.productType}
                    </span>
                  );
                })()}
                {supplier.purchaseType && supplier.purchaseType.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {supplier.purchaseType.map((type, idx) => (
                      <span key={idx} className="px-2.5 py-1 text-[11px] rounded-md font-medium bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200">
                        {type}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 联系信息 */}
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-gray-400" />
                {supplier.phone}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-gray-400" />
                {supplier.email}
              </span>
            </div>

            {/* 地址 */}
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{supplier.address}</span>
            </div>

            {/* 推荐关系链和操作区域 */}
            <div className="flex items-center gap-2">
              {/* 推荐关系链 */}
              <div className="flex-1 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-lg border border-green-200 p-2 m-[0px] px-[8px] py-[2px]">
                <div className="text-[9px] text-gray-500 mb-1">推荐关系链</div>
                <div className="flex items-center gap-2">
                  {/* 推荐人 */}
                  <div className="flex items-center gap-1.5">
                    <img
                      src={supplier.referrerWechatAvatar}
                      alt={supplier.referrerWechatName}
                      className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                      <div className="text-[9px] font-semibold text-gray-900">{supplier.referrerWechatName}</div>
                      <div className="text-[7px] text-green-600">{supplier.referrerWechatId}</div>
                    </div>
                  </div>

                  <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                  {/* 上级 */}
                  <div className="flex items-center gap-1.5">
                    <img
                      src={supplier.auditHistory?.superior?.auditorAvatar}
                      alt={supplier.auditHistory?.superior?.auditor}
                      className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                      <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.superior?.auditor}</div>
                      <div className="text-[7px] text-blue-600">上级</div>
                    </div>
                  </div>

                  <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                  {/* 公司 */}
                  <div className="flex items-center gap-1.5">
                    <img
                      src={supplier.auditHistory?.company?.auditorAvatar}
                      alt={supplier.auditHistory?.company?.auditor}
                      className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                      <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.company?.auditor}</div>
                      <div className="text-[7px] text-indigo-600">公司</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 交易额和操作按钮区域 */}
              <div className="flex flex-col gap-1.5 pt-[0px] pr-[0px] pb-[0px] pl-[-40px] px-[-40px] py-[0px]">
                {/* 交易额 */}
                <div className="flex items-center gap-1 text-xs">
                  <DollarSign className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-gray-500">交易额:</span>
                  <span className="font-semibold text-green-600">¥{(supplier.totalRevenue / 10000).toFixed(1)}万</span>
                </div>

                {/* 操作按钮 */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onProduct && onProduct(supplier);
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all text-xs font-medium group whitespace-nowrap"
                  title={`查看该供应商的${supplier.productCount}个在售商品`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span>查看商品</span>
                  <span className="ml-0.5 px-1.5 py-0.5 bg-white/20 rounded text-[10px] font-bold">
                    {supplier.productCount}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 右侧：审核流程状态 */}
          <div className="w-40 flex-shrink-0 flex flex-col">
            {isApproved && (
              <div className="text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center bg-green-100 text-green-700">
                ✓ 审核已通过
              </div>
            )}
            {isRejected && (
               <div className="text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center bg-red-100 text-red-700">
                ✕ 已拒绝
              </div>
            )}
            {isPending && (
              <div className={`text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center ${getAuditStageColor(supplier.auditStage)}`}>
                {getAuditStageText(supplier.auditStage)}
              </div>
            )}

            {isRejected ? (
              // 拒绝原因
              <div className="flex flex-col gap-1 flex-1 bg-red-50 rounded-lg p-2 border border-red-100">
                <div className="flex items-center gap-1 text-red-700 font-semibold text-[10px]">
                  <AlertCircle className="w-3 h-3" />
                  拒绝原因
                </div>
                <div className="text-[9px] text-gray-600 leading-relaxed">
                  {supplier.rejectionReason || '未填写拒绝原因'}
                </div>
                <div className="mt-auto pt-2 border-t border-red-100 flex justify-between items-center text-[8px] text-gray-500">
                  <span>{supplier.rejectedBy}</span>
                  <span>{supplier.rejectedAt}</span>
                </div>
                 <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onView && onView(supplier);
                    }}
                    className="mt-2 w-full bg-white border border-red-200 text-red-600 rounded px-1 py-1 text-[9px] hover:bg-red-50 transition-colors"
                  >
                    查看详情
                  </button>
              </div>
            ) : (
              // 审核流程
              <div className="flex flex-col gap-1 flex-1">
                {['referrer', 'superior', 'company'].map((stage) => {
                  // 判断每个阶段的状态
                  let status = 'pending'; // pending, approved, current
                  if (isApproved) {
                    status = 'approved';
                  } else {
                    const stages = ['referrer', 'superior', 'company'];
                    const currentIndex = stages.indexOf(supplier.auditStage || 'referrer');
                    const stageIndex = stages.indexOf(stage);
                    if (stageIndex < currentIndex) status = 'approved';
                    else if (stageIndex === currentIndex) status = 'current';
                    else status = 'pending';
                  }

                  let bgClass = 'bg-gray-50 border-gray-200';
                  let icon = <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />;
                  let textClass = 'text-gray-600';
                  let statusText = '等待中';

                  if (status === 'approved') {
                    bgClass = 'bg-green-50 border-green-300';
                    icon = <CheckCircle className="w-2.5 h-2.5 text-green-600" />;
                    textClass = 'text-green-600';
                    statusText = '✓ 已通过';
                  } else if (status === 'current') {
                    bgClass = 'bg-blue-50 border-blue-300';
                    icon = <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />;
                    textClass = 'text-blue-600';
                    statusText = '审核中...';
                  }

                  const auditor = supplier.auditHistory?.[stage as keyof typeof supplier.auditHistory]?.auditor;
                  const auditorAvatar = supplier.auditHistory?.[stage as keyof typeof supplier.auditHistory]?.auditorAvatar;

                  return (
                    <div key={stage} className={`rounded-lg p-1.5 border ${bgClass}`}>
                      <div className="flex items-center gap-1.5">
                        {auditorAvatar ? (
                           <img
                            src={auditorAvatar}
                            alt={auditor}
                            className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[8px]">
                             ?
                          </div>
                        )}
                       
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">
                               {stage === 'referrer' ? '推荐人审核' : stage === 'superior' ? '上级审核' : '公司审核'}
                            </span>
                            {icon}
                          </div>
                          <div className="text-[8px] text-gray-600">{auditor || '-'}</div>
                          <div className={`text-[7px] font-medium ${textClass}`}>{statusText}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* 待审核状态下的操作按钮 */}
                {isPending && (
                   <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAudit && onAudit(supplier);
                    }}
                    className="mt-1 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded px-2 py-1 text-[9px] font-medium hover:shadow-md transition-all"
                  >
                    立即审核
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
