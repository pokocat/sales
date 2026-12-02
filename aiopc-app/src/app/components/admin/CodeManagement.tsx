import React, { useState } from 'react';
import {
  Package, Plus, Search, Filter, Download, Upload, QrCode, 
  Check, X, Eye, Trash2, Edit, ChevronRight, AlertCircle,
  Layers, Box, Shield, Key, BarChart3, RefreshCw, Link2
} from 'lucide-react';

// 码包数据类型
interface BigCode {
  id: string;
  code: string;
  productId: string;
  productName: string;
  middleCodes: string[];
  totalMiddleCodes: number;
  totalSmallCodes: number;
  status: 'available' | 'used' | 'locked' | 'expired';
  createdAt: string;
  usedAt?: string;
  usedBy?: string;
}

interface MiddleCode {
  id: string;
  code: string;
  bigCodeId: string;
  bigCode: string;
  productId: string;
  productName: string;
  smallCodes: string[];
  totalSmallCodes: number;
  status: 'available' | 'used' | 'locked' | 'expired';
  createdAt: string;
  usedAt?: string;
  usedBy?: string;
}

interface SmallCode {
  id: string;
  code: string;
  middleCodeId: string;
  middleCode: string;
  bigCodeId: string;
  bigCode: string;
  productId: string;
  productName: string;
  serialNumber: string;
  verifyCode: string;
  activationCode: string;
  status: 'available' | 'used' | 'activated' | 'expired';
  createdAt: string;
  activatedAt?: string;
  activatedBy?: string;
  expiresAt: string;
}

type CodeLevel = 'big' | 'middle' | 'small';

export const CodeManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CodeLevel>('big');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [selectedCode, setSelectedCode] = useState<any>(null);

  // Mock数据
  const mockBigCodes: BigCode[] = [
    {
      id: '1',
      code: 'BC2024040701',
      productId: 'p1',
      productName: '爆款T恤·白色·XL',
      middleCodes: ['MC001', 'MC002', 'MC003', 'MC004', 'MC005'],
      totalMiddleCodes: 5,
      totalSmallCodes: 100,
      status: 'available',
      createdAt: '2024-04-01 10:30:00'
    },
    {
      id: '2',
      code: 'BC2024040702',
      productId: 'p2',
      productName: '智能手表·黑色·标准版',
      middleCodes: ['MC006', 'MC007', 'MC008', 'MC009', 'MC010'],
      totalMiddleCodes: 5,
      totalSmallCodes: 100,
      status: 'used',
      createdAt: '2024-04-02 14:20:00',
      usedAt: '2024-04-05 16:30:00',
      usedBy: '张伟（渠道商）'
    },
  ];

  const mockMiddleCodes: MiddleCode[] = [
    {
      id: 'm1',
      code: 'MC2024040701',
      bigCodeId: '1',
      bigCode: 'BC2024040701',
      productId: 'p1',
      productName: '爆款T恤·白色·XL',
      smallCodes: Array.from({length: 20}, (_, i) => `SC${String(i+1).padStart(3, '0')}`),
      totalSmallCodes: 20,
      status: 'available',
      createdAt: '2024-04-01 10:30:00'
    },
  ];

  const mockSmallCodes: SmallCode[] = [
    {
      id: 's1',
      code: 'SC2024040701',
      middleCodeId: 'm1',
      middleCode: 'MC2024040701',
      bigCodeId: '1',
      bigCode: 'BC2024040701',
      productId: 'p1',
      productName: '爆款T恤·白色·XL',
      serialNumber: 'SN20240407001',
      verifyCode: 'VF8A92BC3D',
      activationCode: 'ACT-X9Y2-K4M8-P3N7',
      status: 'available',
      createdAt: '2024-04-01 10:30:00',
      expiresAt: '2025-04-01 23:59:59'
    },
  ];

  // 状态配置
  const statusConfig = {
    available: { label: '可用', color: 'green', bgColor: 'bg-green-50', textColor: 'text-green-600', borderColor: 'border-green-200' },
    used: { label: '已使用', color: 'blue', bgColor: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-200' },
    activated: { label: '已激活', color: 'purple', bgColor: 'bg-purple-50', textColor: 'text-purple-600', borderColor: 'border-purple-200' },
    locked: { label: '已锁定', color: 'orange', bgColor: 'bg-orange-50', textColor: 'text-orange-600', borderColor: 'border-orange-200' },
    expired: { label: '已过期', color: 'gray', bgColor: 'bg-gray-50', textColor: 'text-gray-600', borderColor: 'border-gray-200' },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-black to-gray-800 rounded-xl flex items-center justify-center">
                <QrCode className="w-6 h-6 text-[#CCFF00]" />
              </div>
              <div>
                <h1 className="text-xl font-black text-gray-900">码包管理中心</h1>
                <p className="text-xs text-gray-500">Code Package Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowGenerateDialog(true)}
                className="px-4 py-2.5 bg-black text-[#CCFF00] rounded-xl text-sm font-bold hover:bg-gray-900 transition-all flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                生成码包
              </button>
              <button className="px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all flex items-center gap-2">
                <Upload className="w-4 h-4" />
                导入
              </button>
              <button className="px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                导出
              </button>
            </div>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-5 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold text-blue-900">大码包总数</span>
              </div>
              <div className="text-2xl font-black text-blue-900">1,234</div>
              <div className="text-xs text-blue-600 mt-1">可用: 856</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Box className="w-5 h-5 text-green-600" />
                <span className="text-xs font-bold text-green-900">中码包总数</span>
              </div>
              <div className="text-2xl font-black text-green-900">6,170</div>
              <div className="text-xs text-green-600 mt-1">可用: 4,280</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Key className="w-5 h-5 text-purple-600" />
                <span className="text-xs font-bold text-purple-900">小码总数</span>
              </div>
              <div className="text-2xl font-black text-purple-900">123,400</div>
              <div className="text-xs text-purple-600 mt-1">可用: 85,600</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-orange-600" />
                <span className="text-xs font-bold text-orange-900">今日激活</span>
              </div>
              <div className="text-2xl font-black text-orange-900">456</div>
              <div className="text-xs text-orange-600 mt-1">激活率: 23.5%</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-xs font-bold text-red-900">即将过期</span>
              </div>
              <div className="text-2xl font-black text-red-900">89</div>
              <div className="text-xs text-red-600 mt-1">30天内</div>
            </div>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Tab切换 */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="grid grid-cols-3 divide-x divide-gray-200">
            <button
              onClick={() => setActiveTab('big')}
              className={`py-4 text-sm font-bold transition-all ${
                activeTab === 'big'
                  ? 'bg-black text-[#CCFF00]'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <Layers className="w-5 h-5" />
                <span>大码包管理</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('middle')}
              className={`py-4 text-sm font-bold transition-all ${
                activeTab === 'middle'
                  ? 'bg-black text-[#CCFF00]'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <Box className="w-5 h-5" />
                <span>中码包管理</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('small')}
              className={`py-4 text-sm font-bold transition-all ${
                activeTab === 'small'
                  ? 'bg-black text-[#CCFF00]'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <Key className="w-5 h-5" />
                <span>小码管理</span>
              </div>
            </button>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={`搜索${activeTab === 'big' ? '大码包' : activeTab === 'middle' ? '中码包' : '小码'}编号...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm focus:border-[#CCFF00] focus:outline-none transition-colors"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-bold focus:border-[#CCFF00] focus:outline-none transition-colors"
              >
                <option value="all">全部状态</option>
                <option value="available">可用</option>
                <option value="used">已使用</option>
                <option value="activated">已激活</option>
                <option value="locked">已锁定</option>
                <option value="expired">已过期</option>
              </select>
            </div>
          </div>
        </div>

        {/* 码包列表 */}
        <div className="space-y-3">
          {activeTab === 'big' && mockBigCodes.map((code) => (
            <div key={code.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-black transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-black text-sm">
                    BC
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-black text-gray-900">{code.code}</h3>
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${statusConfig[code.status].bgColor} ${statusConfig[code.status].textColor}`}>
                        {statusConfig[code.status].label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-bold">商品:</span> {code.productName}
                    </p>
                    <p className="text-xs text-gray-500">
                      创建时间: {code.createdAt}
                      {code.usedAt && ` · 使用时间: ${code.usedAt}`}
                      {code.usedBy && ` · 使用者: ${code.usedBy}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setSelectedCode(code);
                      setShowDetailDialog(true);
                    }}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                    <QrCode className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 码包统计 */}
              <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">中码包数量</div>
                  <div className="text-lg font-black text-blue-600">{code.totalMiddleCodes}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">小码总数</div>
                  <div className="text-lg font-black text-purple-600">{code.totalSmallCodes}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">已使用</div>
                  <div className="text-lg font-black text-green-600">0</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">剩余可用</div>
                  <div className="text-lg font-black text-orange-600">{code.totalSmallCodes}</div>
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'middle' && mockMiddleCodes.map((code) => (
            <div key={code.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-black transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-black text-sm">
                    MC
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-black text-gray-900">{code.code}</h3>
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${statusConfig[code.status].bgColor} ${statusConfig[code.status].textColor}`}>
                        {statusConfig[code.status].label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-bold">所属大码:</span> {code.bigCode}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-bold">商品:</span> {code.productName}
                    </p>
                    <p className="text-xs text-gray-500">
                      创建时间: {code.createdAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setSelectedCode(code);
                      setShowDetailDialog(true);
                    }}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                    <QrCode className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 码包统计 */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">小码总数</div>
                  <div className="text-lg font-black text-purple-600">{code.totalSmallCodes}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">已使用</div>
                  <div className="text-lg font-black text-green-600">0</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">剩余可用</div>
                  <div className="text-lg font-black text-orange-600">{code.totalSmallCodes}</div>
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'small' && mockSmallCodes.map((code) => (
            <div key={code.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-black transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-sm">
                    SC
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-black text-gray-900">{code.code}</h3>
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${statusConfig[code.status].bgColor} ${statusConfig[code.status].textColor}`}>
                        {statusConfig[code.status].label}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">序列号</p>
                        <p className="text-sm font-bold text-gray-900 font-mono">{code.serialNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">防伪码</p>
                        <p className="text-sm font-bold text-gray-900 font-mono">{code.verifyCode}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">激活码</p>
                        <p className="text-sm font-bold text-purple-600 font-mono">{code.activationCode}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">有效期至</p>
                        <p className="text-sm font-bold text-orange-600">{code.expiresAt}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span><span className="font-bold">所属中码:</span> {code.middleCode}</span>
                      <span><span className="font-bold">所属大码:</span> {code.bigCode}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                    <QrCode className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                    <Shield className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 生成码包对话框 */}
      {showGenerateDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black">生成码包</h3>
              <button onClick={() => setShowGenerateDialog(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">选择商品</label>
                <select className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#CCFF00] focus:outline-none">
                  <option>爆款T恤·白色·XL</option>
                  <option>智能手表·黑色·标准版</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">码包层级</label>
                <div className="grid grid-cols-3 gap-2">
                  <button className="py-3 bg-black text-[#CCFF00] rounded-xl font-bold">大码包</button>
                  <button className="py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200">中码包</button>
                  <button className="py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200">小码</button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">大码包数量</label>
                  <input type="number" defaultValue={10} className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#CCFF00] focus:outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">每包中码数</label>
                  <input type="number" defaultValue={5} className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#CCFF00] focus:outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">每中码小码数</label>
                  <input type="number" defaultValue={20} className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#CCFF00] focus:outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">有效期（天）</label>
                  <input type="number" defaultValue={365} className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#CCFF00] focus:outline-none" />
                </div>
              </div>
              
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <h4 className="text-sm font-bold text-blue-900 mb-2">生成预览</h4>
                <div className="space-y-1 text-sm text-blue-800">
                  <p>• 大码包: <span className="font-bold">10</span> 个</p>
                  <p>• 中码包: <span className="font-bold">50</span> 个（每大码5个）</p>
                  <p>• 小码: <span className="font-bold">1,000</span> 个（每中码20个）</p>
                  <p>• 总计: <span className="font-bold">1,060</span> 个码</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowGenerateDialog(false)} className="flex-1 py-3 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">取消</button>
              <button className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl font-bold hover:bg-gray-900">确认生成</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
