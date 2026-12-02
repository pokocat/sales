// 供应商个人中心 - 赛博朋克黄绿黑风格
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  User,
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  Shield,
  Settings,
  LogOut,
  ChevronRight,
  Award,
  HelpCircle,
  Bell,
  Lock,
  CreditCard,
  Star,
} from 'lucide-react';
import { useSupplier } from '../SupplierContext';

export function SupplierProfile() {
  const { supplierInfo } = useSupplier();
  const [showEditForm, setShowEditForm] = useState(false);

  const menuSections = [
    {
      title: '账户信息',
      items: [
        { id: 'info', name: '基本信息', icon: User, action: () => setShowEditForm(true) },
        { id: 'company', name: '企业认证', icon: Building2, badge: supplierInfo.certificationStatus },
        { id: 'level', name: '供应商等级', icon: Award, badge: supplierInfo.level },
      ],
    },
    {
      title: '账户管理',
      items: [
        { id: 'account', name: '收款账户', icon: CreditCard, action: () => toast.info('收款账户管理') },
        { id: 'security', name: '账号安全', icon: Lock, action: () => toast.info('账号安全设置') },
        { id: 'notification', name: '消息通知', icon: Bell, badge: '12' },
      ],
    },
    {
      title: '帮助与反馈',
      items: [
        { id: 'help', name: '帮助中心', icon: HelpCircle, action: () => toast.info('帮助中心') },
        { id: 'feedback', name: '意见反馈', icon: FileText, action: () => toast.info('意见反馈') },
        { id: 'settings', name: '设置', icon: Settings, action: () => toast.info('设置') },
      ],
    },
  ];

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* 个人信息卡片 */}
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={supplierInfo.avatar}
              alt={supplierInfo.name}
              className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-[14px] font-black text-black mb-0.5">{supplierInfo.name}</h3>
              <p className="text-[10px] text-gray-600 truncate">{supplierInfo.companyName}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-0.5 text-[8px] font-bold rounded ${
                  supplierInfo.certificationStatus === '已认证'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {supplierInfo.certificationStatus}
                </span>
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[8px] font-bold rounded">
                  {supplierInfo.level}供应商
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-purple-200">
            <div className="text-center">
              <p className="text-[16px] font-black text-purple-700">32</p>
              <p className="text-[9px] text-gray-600">在售商品</p>
            </div>
            <div className="text-center">
              <p className="text-[16px] font-black text-purple-700">1256</p>
              <p className="text-[9px] text-gray-600">累计订单</p>
            </div>
            <div className="text-center">
              <p className="text-[16px] font-black text-purple-700">4.9</p>
              <p className="text-[9px] text-gray-600 flex items-center justify-center gap-0.5">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                评分
              </p>
            </div>
          </div>
        </div>

        {/* 菜单列表 */}
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title} className="space-y-2">
            <h3 className="text-[11px] font-bold text-gray-500 px-2">{section.title}</h3>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (sectionIndex * 3 + itemIndex) * 0.05 }}
                    onClick={item.action || (() => toast.info(item.name))}
                    className={`w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-all ${
                      itemIndex < section.items.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-[12px] font-bold text-black">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className={`px-2 py-0.5 text-[8px] font-bold rounded ${
                          item.badge === '已认证' || item.badge === '优质' || item.badge === '战略'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}

        {/* 退出登录 */}
        <button
          onClick={() => toast.info('退出登录')}
          className="w-full py-3 bg-white text-red-600 rounded-xl text-[12px] font-bold hover:bg-red-50 transition-all shadow-sm flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>

        {/* 版本信息 */}
        <div className="text-center space-y-1 py-4">
          <p className="text-[10px] text-gray-400">供应商管理系统 v2.0</p>
          <p className="text-[9px] text-gray-300">© 2026 All Rights Reserved</p>
        </div>

        {/* 底部占位 */}
        <div className="h-4"></div>
      </div>

      {/* 编辑信息弹窗 */}
      {showEditForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={() => setShowEditForm(false)}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-[30px] p-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-4">
              {/* 标题 */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="text-[14px] font-black text-black">编辑基本信息</h3>
                <button
                  onClick={() => setShowEditForm(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                >
                  ✕
                </button>
              </div>

              {/* 头像 */}
              <div className="flex items-center gap-3">
                <img
                  src={supplierInfo.avatar}
                  alt={supplierInfo.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <button className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[10px] font-black hover:shadow-md transition-all">
                  更换头像
                </button>
              </div>

              {/* 表单 */}
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">联系人</label>
                  <input
                    type="text"
                    defaultValue={supplierInfo.name}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">公司名称</label>
                  <input
                    type="text"
                    defaultValue={supplierInfo.companyName}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">联系电话</label>
                  <input
                    type="tel"
                    defaultValue={supplierInfo.phone}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">邮箱</label>
                  <input
                    type="email"
                    defaultValue={supplierInfo.email}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">公司地址</label>
                  <textarea
                    rows={3}
                    defaultValue={supplierInfo.address}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all resize-none"
                  />
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowEditForm(false)}
                  className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    toast.success('保存成功');
                    setShowEditForm(false);
                  }}
                  className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all"
                >
                  保存
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
