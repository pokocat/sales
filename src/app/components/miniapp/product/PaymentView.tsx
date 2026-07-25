import React, { useState } from "react";
import { Check, Zap, Upload, Copy, QrCode, CreditCard, Smartphone, Wallet, DollarSign } from "lucide-react";

interface PaymentViewProps {
  orderId: string;
  product: any;
  quantity: number;
  totalAmount: number;
  onClose: () => void;
}

type PaymentMethodType = 'online' | 'balance' | 'wechat' | 'alipay' | 'aggregate' | 'bank';

export function PaymentView({ orderId, product, quantity, totalAmount, onClose }: PaymentViewProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethodType>('balance');
  const [paying, setPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  const paymentMethods = [
    { 
      id: 'online' as const, 
      name: '在线支付', 
      icon: <Zap className="w-4 h-4 text-[#CCFF00]" />, 
      desc: '立即到账，自动确认',
      needsScreenshot: false,
      autoConfirm: true
    },
    { 
      id: 'balance' as const, 
      name: '账户余额', 
      icon: <Wallet className="w-4 h-4 text-[#CCFF00]" />, 
      balance: '¥125,680.00', 
      desc: '可用余额充足',
      needsScreenshot: false,
      autoConfirm: true
    },
    { 
      id: 'wechat' as const, 
      name: '微信转账', 
      icon: <Smartphone className="w-4 h-4 text-[#CCFF00]" />, 
      desc: '需上传支付截图',
      needsScreenshot: true,
      autoConfirm: false
    },
    { 
      id: 'alipay' as const, 
      name: '支付宝转账', 
      icon: <DollarSign className="w-4 h-4 text-[#CCFF00]" />, 
      desc: '需上传支付截图',
      needsScreenshot: true,
      autoConfirm: false
    },
    { 
      id: 'aggregate' as const, 
      name: '聚合支付', 
      icon: <QrCode className="w-4 h-4 text-[#CCFF00]" />, 
      desc: '支持多种支付方式',
      needsScreenshot: true,
      autoConfirm: false
    },
    { 
      id: 'bank' as const, 
      name: '银行转账', 
      icon: <CreditCard className="w-4 h-4 text-[#CCFF00]" />, 
      desc: '需上传支付截图',
      needsScreenshot: true,
      autoConfirm: false
    },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePay = () => {
    const currentMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);
    
    // 检查是否需要上传截图
    if (currentMethod?.needsScreenshot && !uploadedImage) {
      alert('请先上传支付截图');
      return;
    }

    setPaying(true);
    setNeedsVerification(!currentMethod?.autoConfirm);
    
    // 模拟支付过程
    setTimeout(() => {
      setPaying(false);
      setPaymentSuccess(true);
      // 3秒后自动关闭
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板');
  };

  // 支付成功页面
  if (paymentSuccess) {
    return (
      <div className="flex-1 flex items-center justify-center bg-black p-5">
        <div className="text-center space-y-4 max-w-sm">
          <div className="w-20 h-20 mx-auto bg-[#CCFF00] rounded-full flex items-center justify-center animate-bounce">
            <Check className="w-10 h-10 text-black" />
          </div>
          <h3 className="text-[20px] font-black text-white">
            {needsVerification ? '提交成功！' : '支付成功！'}
          </h3>
          <p className="text-[14px] text-gray-400">
            {needsVerification 
              ? '支付凭证已提交，请等待上家核实到账...'
              : '订单已确认，正在为您处理...'}
          </p>
          {needsVerification && (
            <div className="bg-[#CCFF00]/10 border border-[#CCFF00]/30 rounded-xl p-3">
              <p className="text-[12px] text-[#CCFF00]">💡 上家核实后订单将自动转为已付款状态</p>
            </div>
          )}
          <div className="pt-4">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-[#CCFF00] text-black rounded-xl text-sm font-black hover:bg-[#B8E600] active:scale-95 transition-all"
            >
              完成
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);

  return (
    <div className="flex-1 overflow-y-auto bg-black">
      <div className="p-5 space-y-4">
        {/* 订单信息 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] text-gray-400">订单编号</span>
            <span className="text-[13px] text-white font-mono">{orderId}</span>
          </div>
          <div className="h-px bg-white/10 my-3"></div>
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-bold text-white">支付金额</span>
            <span className="text-[24px] font-black text-[#CCFF00]">¥{(totalAmount + 15).toLocaleString()}</span>
          </div>
        </div>

        {/* 支付方式选择 */}
        <div className="space-y-3">
          <h5 className="text-[14px] font-bold text-white px-1">选择支付方式</h5>
          <div className="grid grid-cols-3 gap-2">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                onClick={() => {
                  setSelectedPaymentMethod(method.id);
                  setUploadedImage(null);
                }}
                className={`bg-white/5 border rounded-xl p-2.5 cursor-pointer transition-all ${
                  selectedPaymentMethod === method.id
                    ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {method.icon}
                  <p className="text-[11px] font-bold text-white flex-1 truncate">{method.name}</p>
                  {selectedPaymentMethod === method.id && (
                    <div className="w-3 h-3 bg-[#CCFF00] rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 text-black" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 支付详情区域 */}
        {selectedPaymentMethod && selectedPaymentMethod !== 'online' && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h5 className="text-[14px] font-bold text-white">{currentMethod?.name}</h5>
              <span className="text-[11px] text-gray-400">{currentMethod?.desc}</span>
            </div>

            {/* 账户余额 */}
            {selectedPaymentMethod === 'balance' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-black/30 rounded-xl">
                  <span className="text-[13px] text-gray-400">可用余额</span>
                  <span className="text-[18px] font-bold text-[#CCFF00]">¥125,680.00</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-black/30 rounded-xl">
                  <span className="text-[13px] text-gray-400">支付后余额</span>
                  <span className="text-[16px] font-bold text-white">
                    ¥{(125680 - (totalAmount + 15)).toLocaleString()}.00
                  </span>
                </div>
              </div>
            )}

            {/* 微信转账 */}
            {selectedPaymentMethod === 'wechat' && (
              <div className="space-y-2">
                <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shrink-0">
                      <QrCode className="w-16 h-16 text-black" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">收款人</span>
                        <span className="text-[12px] text-white font-bold">张三</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">微信号</span>
                        <span className="text-[12px] text-green-300 font-mono">wxid_abc123</span>
                      </div>
                      <p className="text-[10px] text-green-300 text-right">上家微信收款码</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 支付宝转账 */}
            {selectedPaymentMethod === 'alipay' && (
              <div className="space-y-2">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shrink-0">
                      <QrCode className="w-16 h-16 text-black" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">收款人</span>
                        <span className="text-[12px] text-white font-bold">张三</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">支付宝账号</span>
                        <span className="text-[12px] text-blue-300 font-mono">138****5678</span>
                      </div>
                      <p className="text-[10px] text-blue-300 text-right">上家支付宝收款码</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 聚合支付 */}
            {selectedPaymentMethod === 'aggregate' && (
              <div className="space-y-2">
                <div className="bg-gradient-to-br from-[#CCFF00]/20 to-purple-500/20 border border-[#CCFF00]/30 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shrink-0">
                      <QrCode className="w-16 h-16 text-black" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">收款商户</span>
                        <span className="text-[12px] text-white font-bold">XXX科技有限公司</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">商户号</span>
                        <span className="text-[12px] text-[#CCFF00] font-mono">M123456789</span>
                      </div>
                      <p className="text-[10px] text-[#CCFF00] text-right">支持微信/支付宝/云闪付</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 银行转账 */}
            {selectedPaymentMethod === 'bank' && (
              <div className="space-y-2">
                <div className="bg-black/30 border border-white/20 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-400">开户银行</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-white font-bold">中国工商银行</span>
                      <button
                        onClick={() => copyToClipboard('中国工商银行')}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <Copy className="w-3 h-3 text-[#CCFF00]" />
                      </button>
                    </div>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-400">账户名称</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-white font-bold">张三</span>
                      <button
                        onClick={() => copyToClipboard('张三')}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <Copy className="w-3 h-3 text-[#CCFF00]" />
                      </button>
                    </div>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-400">银行账号</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-white font-mono">6222 **** **** 1234</span>
                      <button
                        onClick={() => copyToClipboard('6222123456781234')}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <Copy className="w-3 h-3 text-[#CCFF00]" />
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-yellow-400 px-2">⚠️ 请务必填写正确的转账备注：订单号 {orderId}</p>
              </div>
            )}

            {/* 上传支付截图 */}
            {currentMethod?.needsScreenshot && (
              <div className="space-y-2">
                <label className="text-[13px] text-gray-300 block">上传支付截图 *</label>
                {uploadedImage ? (
                  <div className="relative">
                    <img 
                      src={uploadedImage} 
                      alt="支付截图" 
                      className="w-full h-48 object-cover rounded-xl border border-[#CCFF00]/30"
                    />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-2 right-2 px-3 py-1 bg-red-500 text-white text-[11px] rounded-lg hover:bg-red-600 transition-colors"
                    >
                      重新上传
                    </button>
                  </div>
                ) : (
                  <label className="block cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-[#CCFF00]/50 transition-colors">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-[13px] text-gray-400">点击上传支付截图</p>
                      <p className="text-[11px] text-gray-500 mt-1">支持 JPG、PNG 格式</p>
                    </div>
                  </label>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 底部支付按钮 */}
      <div className="border-t border-white/10 px-5 py-4 bg-black">
        <button
          onClick={handlePay}
          disabled={paying}
          className="w-full py-3 bg-[#CCFF00] text-black rounded-xl text-sm font-black hover:bg-[#B8E600] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {paying ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              处理中...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              {currentMethod?.autoConfirm ? '确认支付' : '提交支付凭证'} ¥{(totalAmount + 15).toLocaleString()}
            </>
          )}
        </button>
      </div>
    </div>
  );
}