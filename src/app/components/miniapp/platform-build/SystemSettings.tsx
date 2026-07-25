import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, Check, Shield, CreditCard, Bell, Settings,
  X, Plus, Trash2, Eye, EyeOff, Lock,
  Smartphone, Mail, MessageSquare, AlertCircle, Globe,
  Phone, Building, Clock, FileText, ChevronDown
} from "lucide-react";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ─── Toggle Switch 组件 ──────────────────────────────────────────
function ToggleSwitch({ value, onChange, disabled = false }: { value: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      onClick={() => !disabled && onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-all flex-shrink-0 ${value ? "bg-black" : "bg-gray-200"} ${disabled ? "opacity-40" : ""}`}
    >
      <motion.div
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      />
      {value && <motion.div className="absolute inset-0 rounded-full flex items-center pl-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Check className="w-3 h-3 text-[#CCFF00]" />
      </motion.div>}
    </button>
  );
}

// ─── 设置行组件 ────────────────────────────────────────────────
function SettingRow({ label, sublabel, children, onClick }: { label: string; sublabel?: string; children?: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      className={`w-full flex items-center justify-between py-3.5 border-b border-gray-50 text-left ${onClick ? "active:bg-gray-50" : ""}`}
      onClick={onClick}
      disabled={!onClick && !children}
    >
      <div>
        <p className="text-[13px] font-bold text-black">{label}</p>
        {sublabel && <p className="text-[10px] text-gray-400 mt-0.5">{sublabel}</p>}
      </div>
      {children || (onClick && <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />)}
    </button>
  );
}

// ─── 基础设置面板 ──────────────────────────────────────────────
function BasicSettingsPanel() {
  const [form, setForm] = useState({
    platformName: "鑫亿招商平台",
    domain: "xinyi.platform.com",
    contactPhone: "400-888-8888",
    contactEmail: "support@xinyi.com",
    timezone: "Asia/Shanghai (GMT+8)",
    language: "简体中文",
    currency: "人民币 (CNY)",
    intro: "鑫亿招商平台，专注多级招商分润体系，一站式服务平台。",
    icp: "粤ICP备20241234号",
    copyright: "© 2026 鑫亿招商平台",
  });
  const [saved, setSaved] = useState(false);

  const fields: Array<{ key: keyof typeof form; label: string; sublabel?: string; type?: "textarea" }> = [
    { key: "platformName", label: "平台名称" },
    { key: "domain", label: "平台域名", sublabel: "小程序内链接域名" },
    { key: "contactPhone", label: "客服电话" },
    { key: "contactEmail", label: "客服邮箱" },
    { key: "timezone", label: "时区设置" },
    { key: "language", label: "默认语言" },
    { key: "currency", label: "结算货币" },
    { key: "intro", label: "平台简介", type: "textarea" },
    { key: "icp", label: "ICP备案号" },
    { key: "copyright", label: "版权信息" },
  ];

  return (
    <div className="space-y-4 pb-20">
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3 flex items-center gap-2"><Globe className="w-4 h-4" /> 平台基础配置</h3>
        {fields.map(f => (
          <div key={f.key} className="mb-4">
            <label className="text-[11px] font-bold text-gray-500 mb-1 block">{f.label}{f.sublabel && <span className="text-[10px] text-gray-300 ml-1">（{f.sublabel}）</span>}</label>
            {f.type === "textarea" ? (
              <textarea value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black resize-none" rows={2} />
            ) : (
              <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" />
            )}
          </div>
        ))}
      </div>

      <button onClick={() => { setSaved(true); toast.success("基础设置已保存"); setTimeout(() => setSaved(false), 2000); }}
        className={`w-full py-3.5 rounded-xl font-black text-[13px] active:scale-95 transition-all flex items-center justify-center gap-2 ${saved ? "bg-green-500 text-white" : "bg-black text-[#CCFF00]"}`}>
        {saved ? <><Check className="w-4 h-4" />已保存</> : "保存基础设置"}
      </button>
    </div>
  );
}

// ─── 支付设置面板 ──────────────────────────────────────────────
function PaymentSettingsPanel() {
  const [payments, setPayments] = useState([
    { id: "wechat", name: "微信支付", icon: "💬", enabled: true, appId: "wx1234567890abcdef", mchId: "1234567890", secretKey: "••••••••••••••••" },
    { id: "alipay", name: "支付宝", icon: "🅰️", enabled: true, appId: "2021000000000000", publicKey: "••••••••", privateKey: "••••••••" },
    { id: "bank", name: "银行卡", icon: "🏦", enabled: false, appId: "", mchId: "", secretKey: "" },
  ]);
  const [refund, setRefund] = useState({ autoRefund: true, refundDays: 7, requireReason: true });
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});
  const [expandedId, setExpandedId] = useState<string | null>("wechat");

  return (
    <div className="space-y-3 pb-4">
      <h3 className="text-[12px] font-black text-black px-1">支付方式</h3>
      {payments.map((p, i) => (
        <motion.div key={p.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <button className="w-full flex items-center gap-3 p-4" onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}>
            <span className="text-2xl">{p.icon}</span>
            <div className="flex-1 text-left">
              <p className="text-[13px] font-black text-black">{p.name}</p>
              <p className="text-[10px] text-gray-400">{p.enabled ? "已启用" : "已禁用"}</p>
            </div>
            <ToggleSwitch value={p.enabled} onChange={v => setPayments(payments.map(pm => pm.id === p.id ? { ...pm, enabled: v } : pm))} />
            <ChevronRight className={`w-4 h-4 text-gray-300 transition-transform ${expandedId === p.id ? "rotate-90" : ""}`} />
          </button>
          <AnimatePresence>
            {expandedId === p.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="px-4 pb-4 border-t border-gray-50 space-y-3 pt-3">
                  {[
                    { label: "AppID", value: p.appId, key: "appId" },
                    p.mchId ? { label: "商户号", value: p.mchId, key: "mchId" } : null,
                    { label: "密钥", value: p.secretKey, key: "secretKey", secret: true },
                  ].filter(Boolean).map((field: any) => (
                    <div key={field.key}>
                      <label className="text-[10px] font-bold text-gray-400 mb-1 block">{field.label}</label>
                      <div className="relative">
                        <input
                          type={field.secret && !showKey[`${p.id}_${field.key}`] ? "password" : "text"}
                          defaultValue={field.value}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[12px] focus:outline-none focus:border-black pr-10"
                          placeholder={`输入${field.label}`}
                        />
                        {field.secret && (
                          <button onClick={() => setShowKey({ ...showKey, [`${p.id}_${field.key}`]: !showKey[`${p.id}_${field.key}`] })}
                            className="absolute right-3 top-1/2 -translate-y-1/2">
                            {showKey[`${p.id}_${field.key}`] ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button onClick={() => toast.success(`${p.name}配置已保存`)} className="w-full py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black active:scale-95">
                    保存配置
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {/* 退款策略 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3">退款策略</h3>
        <SettingRow label="自动退款" sublabel="订单达到条件自动处理退款">
          <ToggleSwitch value={refund.autoRefund} onChange={v => setRefund({ ...refund, autoRefund: v })} />
        </SettingRow>
        <SettingRow label="退款原因必填" sublabel="用户申请退款时需填写原因">
          <ToggleSwitch value={refund.requireReason} onChange={v => setRefund({ ...refund, requireReason: v })} />
        </SettingRow>
        <div className="py-3.5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-[13px] font-bold text-black">退款期限</p>
              <p className="text-[10px] text-gray-400">交易完成后允许退款的天数</p>
            </div>
            <span className="text-[13px] font-black text-black">{refund.refundDays} 天</span>
          </div>
          <input type="range" min={1} max={30} value={refund.refundDays} onChange={e => setRefund({ ...refund, refundDays: +e.target.value })} className="w-full accent-black" />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1"><span>1天</span><span>30天</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── 通知设置面板 ──────────────────────────────────────────────
function NotificationSettingsPanel() {
  const [channels, setChannels] = useState({
    sms: { enabled: true, provider: "阿里云短信", apiKey: "••••••••" },
    wechat: { enabled: true, templateId: "wx_msg_001" },
    email: { enabled: false, smtp: "smtp.example.com", port: 465, username: "notify@xinyi.com", password: "••••••" },
    push: { enabled: true },
  });

  const events = [
    { id: "order_created", label: "订单创建", sms: true, wechat: true, email: false },
    { id: "order_shipped", label: "订单发货", sms: true, wechat: true, email: false },
    { id: "order_refund", label: "退款申请", sms: true, wechat: true, email: true },
    { id: "level_upgrade", label: "等级晋升", sms: false, wechat: true, email: false },
    { id: "profit_arrive", label: "分润到账", sms: true, wechat: true, email: false },
    { id: "new_member", label: "新成员加入", sms: false, wechat: true, email: false },
  ];

  const [evtConfig, setEvtConfig] = useState(events);

  return (
    <div className="space-y-3 pb-4">
      {/* 通知渠道 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3">通知渠道</h3>
        {[
          { key: "sms", icon: Smartphone, label: "短信通知", sublabel: channels.sms.provider },
          { key: "wechat", icon: MessageSquare, label: "微信推送", sublabel: "微信服务通知" },
          { key: "email", icon: Mail, label: "邮件通知", sublabel: channels.email.smtp },
          { key: "push", icon: Bell, label: "APP推送", sublabel: "小程序消息推送" },
        ].map(c => (
          <SettingRow key={c.key} label={c.label} sublabel={c.sublabel}>
            <ToggleSwitch
              value={(channels as any)[c.key].enabled}
              onChange={v => setChannels({ ...channels, [c.key]: { ...(channels as any)[c.key], enabled: v } })}
            />
          </SettingRow>
        ))}
      </div>

      {/* 邮件配置 */}
      {channels.email.enabled && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm overflow-hidden">
          <h3 className="text-[12px] font-black text-black mb-3">SMTP配置</h3>
          <div className="space-y-3">
            {[
              { label: "SMTP服务器", value: channels.email.smtp, key: "smtp" },
              { label: "端口", value: String(channels.email.port), key: "port" },
              { label: "用户名", value: channels.email.username, key: "username" },
              { label: "密码", value: channels.email.password, key: "password", secret: true },
            ].map(f => (
              <div key={f.key}>
                <label className="text-[10px] font-bold text-gray-400 mb-1 block">{f.label}</label>
                <input type={f.secret ? "password" : "text"} defaultValue={f.value} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[12px] focus:outline-none focus:border-black" />
              </div>
            ))}
            <button onClick={() => toast.success("邮件配置已保存")} className="w-full py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black active:scale-95">测试并保存</button>
          </div>
        </motion.div>
      )}

      {/* 事件订阅 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3">事件通知订阅</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="text-gray-400">
                <th className="text-left py-2 font-bold">事件</th>
                <th className="text-center py-2 font-bold">短信</th>
                <th className="text-center py-2 font-bold">微信</th>
                <th className="text-center py-2 font-bold">邮件</th>
              </tr>
            </thead>
            <tbody>
              {evtConfig.map((e) => (
                <tr key={e.id} className="border-t border-gray-50">
                  <td className="py-2.5 font-bold text-black">{e.label}</td>
                  {(["sms", "wechat", "email"] as const).map(ch => (
                    <td key={ch} className="text-center py-2.5">
                      <button onClick={() => setEvtConfig(evtConfig.map(ev => ev.id === e.id ? { ...ev, [ch]: !ev[ch] } : ev))}
                        className={`w-5 h-5 rounded-md mx-auto flex items-center justify-center transition-all ${e[ch] ? "bg-black" : "bg-gray-100 border border-gray-200"}`}>
                        {e[ch] && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button onClick={() => toast.success("通知配置已保存")} className="w-full mt-3 py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black active:scale-95">保存通知配置</button>
      </div>
    </div>
  );
}

// ─── 安全设置面板 ──────────────────────────────────────────────
function SecuritySettingsPanel() {
  const [security, setSecurity] = useState({
    loginTimeout: 30,
    twoFactorAuth: true,
    sessionLimit: 3,
    passwordMinLen: 8,
    requireNumber: true,
    requireSpecial: false,
    requireUppercase: true,
  });
  const [ipWhitelist, setIpWhitelist] = useState(["192.168.1.0/24", "10.0.0.1"]);
  const [newIp, setNewIp] = useState("");

  return (
    <div className="space-y-3 pb-4">
      {/* 登录安全 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3 flex items-center gap-2"><Shield className="w-4 h-4" />登录安全</h3>
        <SettingRow label="双因素认证" sublabel="登录时需验证手机验证码">
          <ToggleSwitch value={security.twoFactorAuth} onChange={v => setSecurity({ ...security, twoFactorAuth: v })} />
        </SettingRow>
        <div className="py-3.5 border-b border-gray-50">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-[13px] font-bold text-black">登录超时</p>
              <p className="text-[10px] text-gray-400">闲置超时自动退出</p>
            </div>
            <span className="text-[13px] font-black text-black">{security.loginTimeout} 分钟</span>
          </div>
          <input type="range" min={5} max={120} step={5} value={security.loginTimeout} onChange={e => setSecurity({ ...security, loginTimeout: +e.target.value })} className="w-full accent-black" />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1"><span>5分钟</span><span>120分钟</span></div>
        </div>
        <div className="py-3.5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-[13px] font-bold text-black">同时在线会话数</p>
              <p className="text-[10px] text-gray-400">超出自动踢出最早会话</p>
            </div>
            <span className="text-[13px] font-black text-black">{security.sessionLimit} 个</span>
          </div>
          <input type="range" min={1} max={10} value={security.sessionLimit} onChange={e => setSecurity({ ...security, sessionLimit: +e.target.value })} className="w-full accent-black" />
        </div>
      </div>

      {/* 密码策略 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3 flex items-center gap-2"><Lock className="w-4 h-4" />密码策略</h3>
        <div className="py-3.5 border-b border-gray-50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[13px] font-bold text-black">最小密码长度</p>
            <span className="text-[13px] font-black text-black">{security.passwordMinLen} 位</span>
          </div>
          <input type="range" min={6} max={20} value={security.passwordMinLen} onChange={e => setSecurity({ ...security, passwordMinLen: +e.target.value })} className="w-full accent-black" />
        </div>
        <SettingRow label="必须包含数字" sublabel="密码中需包含至少一个数字">
          <ToggleSwitch value={security.requireNumber} onChange={v => setSecurity({ ...security, requireNumber: v })} />
        </SettingRow>
        <SettingRow label="必须包含大写字母">
          <ToggleSwitch value={security.requireUppercase} onChange={v => setSecurity({ ...security, requireUppercase: v })} />
        </SettingRow>
        <SettingRow label="必须包含特殊字符" sublabel="如 @#$% 等">
          <ToggleSwitch value={security.requireSpecial} onChange={v => setSecurity({ ...security, requireSpecial: v })} />
        </SettingRow>

        {/* 密码强度预览 */}
        <div className="mt-3 bg-gray-50 rounded-xl p-3">
          <p className="text-[10px] text-gray-500 mb-2">密码强度示意</p>
          <div className="flex gap-1.5">
            {["弱", "中", "强", "极强"].map((l, i) => {
              const score = (security.passwordMinLen >= 8 ? 1 : 0) + (security.requireNumber ? 1 : 0) + (security.requireUppercase ? 1 : 0) + (security.requireSpecial ? 1 : 0);
              const active = i < score;
              const colors = ["bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-[#CCFF00]"];
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className={`h-1.5 w-full rounded-full ${active ? colors[i] : "bg-gray-200"}`} />
                  <span className={`text-[9px] font-bold ${active ? "text-black" : "text-gray-300"}`}>{l}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* IP白名单 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3 flex items-center gap-2">
          <Globe className="w-4 h-4" />IP白名单
          <span className="text-[10px] text-gray-400 font-normal ml-1">（留空则不限制IP）</span>
        </h3>
        <div className="space-y-2 mb-3">
          {ipWhitelist.map((ip, i) => (
            <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
              <span className="text-[12px] font-bold text-black flex-1 font-mono">{ip}</span>
              <button onClick={() => setIpWhitelist(ipWhitelist.filter((_, idx) => idx !== i))} className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center active:scale-90">
                <X className="w-3 h-3 text-gray-500" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={newIp} onChange={e => setNewIp(e.target.value)} placeholder="输入IP或CIDR，如 192.168.1.1" className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-mono focus:outline-none focus:border-black" />
          <button onClick={() => { if (newIp) { setIpWhitelist([...ipWhitelist, newIp]); setNewIp(""); toast.success("IP已添加"); } }}
            className="px-4 py-2 bg-black text-[#CCFF00] rounded-xl text-[11px] font-black active:scale-95 flex-shrink-0">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button onClick={() => toast.success("安全配置已保存")} className="w-full py-3.5 bg-black text-[#CCFF00] rounded-xl font-black text-[13px] active:scale-95 transition-all">
        保存安全配置
      </button>

      {/* 危险区域 */}
      <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
        <h3 className="text-[12px] font-black text-red-700 mb-3 flex items-center gap-2"><AlertCircle className="w-4 h-4" />危险操作区域</h3>
        <button onClick={() => toast.error("此操作不可撤销，请联系技术支持")} className="w-full py-3 border border-red-200 rounded-xl text-[12px] font-black text-red-600 active:scale-95">
          重置全平台数据（不可撤销）
        </button>
      </div>
    </div>
  );
}

// ─── 主组件 ──────────────────────────────────────────────────────
export function SystemSettings({ onBack }: { onBack: () => void }) {
  const [subTab, setSubTab] = useState<"basic" | "payment" | "notify" | "security">("basic");

  const subTabs = [
    { id: "basic", label: "基础", icon: Settings },
    { id: "payment", label: "支付", icon: CreditCard },
    { id: "notify", label: "通知", icon: Bell },
    { id: "security", label: "安全", icon: Shield },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-5 flex-shrink-0 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center active:scale-90">
              <ChevronRight className="w-4 h-4 rotate-180 text-black" />
            </button>
            <div>
              <h1 className="text-[16px] font-black text-black">系统设置</h1>
              <p className="text-[10px] text-black/60">平台基础参数与安全策略配置</p>
            </div>
          </div>
          <div className="flex gap-2">
            {subTabs.map(t => (
              <button key={t.id} onClick={() => setSubTab(t.id as any)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-black transition-all ${subTab === t.id ? "bg-black text-[#CCFF00]" : "bg-black/10 text-black/70"}`}>
                <t.icon className="w-3 h-3" />{t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div key={subTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {subTab === "basic" && <BasicSettingsPanel />}
            {subTab === "payment" && <PaymentSettingsPanel />}
            {subTab === "notify" && <NotificationSettingsPanel />}
            {subTab === "security" && <SecuritySettingsPanel />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}