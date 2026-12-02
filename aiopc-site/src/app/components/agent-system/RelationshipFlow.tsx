import { useState } from 'react';
import {
  Building2,
  Plus,
  Trash2,
  Edit,
  X,
  Sparkles,
  TrendingUp,
  Users,
  DollarSign,
  Network,
  ArrowRight,
  Settings,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Copy,
  Link,
  CheckCircle,
  XCircle,
  MoreVertical,
  Grid3x3,
  List,
  Filter,
  Search,
  SortAsc,
  SortDesc,
  Download,
  BarChart3,
} from 'lucide-react';

interface SystemNode {
  id: string;
  name: string;
  type: 'platform' | 'saas' | 'terminal';
  parentId?: string;
  position: { x: number; y: number };
  data: {
    company: string;
    gmv: string;
    userCount: number;
    status: 'active' | 'inactive';
    productModes: string[];
  };
}

interface Connection {
  from: string;
  to: string;
  profitShare: number;
}

export function RelationshipFlow() {
  const [systems, setSystems] = useState<SystemNode[]>([
    {
      id: 'sys-root',
      name: '生态母平台',
      type: 'platform',
      position: { x: 600, y: 50 },
      data: {
        company: '总部平台',
        gmv: '¥2,580万',
        userCount: 128,
        status: 'active',
        productModes: ['全模式'],
      },
    },
    {
      id: 'sys-001',
      name: '上海优品科技',
      type: 'saas',
      parentId: 'sys-root',
      position: { x: 300, y: 250 },
      data: {
        company: '上海优品科技有限公司',
        gmv: '¥500万',
        userCount: 15,
        status: 'active',
        productModes: ['云仓囤货', '一件代发'],
      },
    },
    {
      id: 'sys-002',
      name: '深圳智联网络',
      type: 'saas',
      parentId: 'sys-root',
      position: { x: 900, y: 250 },
      data: {
        company: '深圳智联网络科技',
        gmv: '¥380万',
        userCount: 12,
        status: 'active',
        productModes: ['知识付费'],
      },
    },
    {
      id: 'sys-003',
      name: '北京创新电商',
      type: 'terminal',
      parentId: 'sys-001',
      position: { x: 150, y: 450 },
      data: {
        company: '北京创新电商',
        gmv: '¥120万',
        userCount: 5,
        status: 'active',
        productModes: ['CPS', '跨境'],
      },
    },
    {
      id: 'sys-004',
      name: '杭州跨境优选',
      type: 'terminal',
      parentId: 'sys-001',
      position: { x: 450, y: 450 },
      data: {
        company: '杭州跨境优选',
        gmv: '¥95万',
        userCount: 3,
        status: 'active',
        productModes: ['跨境', '一件代发'],
      },
    },
  ]);

  const [connections, setConnections] = useState<Connection[]>([
    { from: 'sys-root', to: 'sys-001', profitShare: 8 },
    { from: 'sys-root', to: 'sys-002', profitShare: 8 },
    { from: 'sys-001', to: 'sys-003', profitShare: 3 },
    { from: 'sys-001', to: 'sys-004', profitShare: 3 },
  ]);

  const [selectedSystem, setSelectedSystem] = useState<SystemNode | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [viewMode, setViewMode] = useState<'tree' | 'grid'>('tree');
  const [scale, setScale] = useState(1);
  const [showNodeMenu, setShowNodeMenu] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<SystemNode | null>(null);
  const [gridViewType, setGridViewType] = useState<'cards' | 'table' | 'compact'>('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'platform' | 'saas' | 'terminal'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'gmv' | 'users' | 'type'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const handleMouseDown = (e: React.MouseEvent, system: SystemNode) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    setIsDragging(true);
    setSelectedSystem(system);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && selectedSystem) {
      const container = e.currentTarget as HTMLElement;
      const rect = container.getBoundingClientRect();
      const newX = (e.clientX - rect.left) / scale - dragOffset.x;
      const newY = (e.clientY - rect.top) / scale - dragOffset.y;

      setSystems((prev) =>
        prev.map((sys) =>
          sys.id === selectedSystem.id
            ? { ...sys, position: { x: newX, y: newY } }
            : sys
        )
      );
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 2));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.3));
  };

  const handleResetZoom = () => {
    setScale(1);
  };

  const handleDeleteNode = (nodeId: string) => {
    if (confirm('确定要删除这个系统吗？这将同时删除相关的连接关系。')) {
      setSystems((prev) => prev.filter((sys) => sys.id !== nodeId));
      setConnections((prev) =>
        prev.filter((conn) => conn.from !== nodeId && conn.to !== nodeId)
      );
      setShowNodeMenu(null);
    }
  };

  const handleDuplicateNode = (node: SystemNode) => {
    const newNode: SystemNode = {
      ...node,
      id: `sys-${Date.now()}`,
      name: `${node.name} (副本)`,
      position: { x: node.position.x + 50, y: node.position.y + 50 },
    };
    setSystems((prev) => [...prev, newNode]);
    setShowNodeMenu(null);
  };

  const handleToggleStatus = (nodeId: string) => {
    setSystems((prev) =>
      prev.map((sys) =>
        sys.id === nodeId
          ? {
              ...sys,
              data: {
                ...sys.data,
                status: sys.data.status === 'active' ? 'inactive' : 'active',
              },
            }
          : sys
      )
    );
    setShowNodeMenu(null);
  };

  const getSystemTypeColor = (type: string) => {
    switch (type) {
      case 'platform':
        return 'from-purple-600 to-indigo-600';
      case 'saas':
        return 'from-blue-600 to-cyan-600';
      case 'terminal':
        return 'from-green-600 to-emerald-600';
      default:
        return 'from-gray-600 to-gray-700';
    }
  };

  const getSystemTypeLabel = (type: string) => {
    switch (type) {
      case 'platform':
        return '母平台';
      case 'saas':
        return 'SAAS层';
      case 'terminal':
        return '终端层';
      default:
        return '未知';
    }
  };

  // 筛选和排序逻辑
  const getFilteredAndSortedSystems = () => {
    let filtered = [...systems];

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(
        (sys) =>
          sys.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          sys.data.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          sys.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 类型过滤
    if (filterType !== 'all') {
      filtered = filtered.filter((sys) => sys.type === filterType);
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      filtered = filtered.filter((sys) => sys.data.status === filterStatus);
    }

    // 排序
    filtered.sort((a, b) => {
      let compareValue = 0;
      switch (sortBy) {
        case 'name':
          compareValue = a.name.localeCompare(b.name);
          break;
        case 'gmv':
          const gmvA = parseFloat(a.data.gmv.replace(/[^0-9.]/g, ''));
          const gmvB = parseFloat(b.data.gmv.replace(/[^0-9.]/g, ''));
          compareValue = gmvA - gmvB;
          break;
        case 'users':
          compareValue = a.data.userCount - b.data.userCount;
          break;
        case 'type':
          compareValue = a.type.localeCompare(b.type);
          break;
      }
      return sortOrder === 'asc' ? compareValue : -compareValue;
    });

    return filtered;
  };

  const filteredSystems = getFilteredAndSortedSystems();

  const renderConnections = () => {
    return connections.map((conn, index) => {
      const fromSystem = systems.find((s) => s.id === conn.from);
      const toSystem = systems.find((s) => s.id === conn.to);

      if (!fromSystem || !toSystem) return null;

      const fromX = fromSystem.position.x + 100;
      const fromY = fromSystem.position.y + 65;
      const toX = toSystem.position.x + 100;
      const toY = toSystem.position.y + 15;

      const midY = (fromY + toY) / 2;

      return (
        <g key={index}>
          <path
            d={`M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2"
            strokeDasharray="5,5"
            className="opacity-50"
          />
          <circle cx={fromX} cy={fromY} r="3" fill="#6366f1" />
          <circle cx={toX} cy={toY} r="3" fill="#6366f1" />

          <g transform={`translate(${(fromX + toX) / 2}, ${midY})`}>
            <rect x="-24" y="-10" width="48" height="20" rx="10" fill="#6366f1" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="white"
              fontSize="11"
              fontWeight="600"
            >
              {conn.profitShare}%
            </text>
          </g>
        </g>
      );
    });
  };

  const stats = {
    totalSystems: systems.length,
    totalGMV: '¥3,675万',
    totalUsers: systems.reduce((sum, sys) => sum + sys.data.userCount, 0),
    avgProfitShare: (
      connections.reduce((sum, conn) => sum + conn.profitShare, 0) / connections.length
    ).toFixed(1),
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 顶部工具栏 */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-1">系统关系可视化管理</h1>
            <p className="text-sm text-gray-600">拖拽式配置 · AI智能优化</p>
          </div>

          <div className="flex items-center gap-3">
            {/* 统计数据 */}
            <div className="flex items-center gap-6 px-6 py-3 bg-gray-50 rounded-lg">
              <div className="text-center">
                <p className="text-sm text-gray-600">系统数</p>
                <p className="text-xl">{stats.totalSystems}</p>
              </div>
              <div className="w-px h-8 bg-gray-300" />
              <div className="text-center">
                <p className="text-sm text-gray-600">总GMV</p>
                <p className="text-xl text-green-600">{stats.totalGMV}</p>
              </div>
              <div className="w-px h-8 bg-gray-300" />
              <div className="text-center">
                <p className="text-sm text-gray-600">用户数</p>
                <p className="text-xl text-blue-600">{stats.totalUsers}</p>
              </div>
            </div>

            {/* 缩放控制 */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
              <button
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                title="缩小"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-sm min-w-[60px] text-center font-medium">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                title="放大"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <div className="w-px h-6 bg-gray-300 mx-1" />
              <button
                onClick={handleResetZoom}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                title="重置"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* 操作按钮 */}
            <button
              onClick={() => setShowAIAssistant(!showAIAssistant)}
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              AI优化
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              添加系统
            </button>

            <div className="flex gap-2 border border-gray-300 rounded-lg p-1">
              <button
                onClick={() => setViewMode('tree')}
                className={`px-3 py-1.5 rounded text-sm ${
                  viewMode === 'tree' ? 'bg-indigo-600 text-white' : 'text-gray-600'
                }`}
              >
                树形图
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded text-sm ${
                  viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-gray-600'
                }`}
              >
                网格图
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* 画布区域 */}
        <div
          className="flex-1 relative overflow-auto bg-gradient-to-br from-gray-50 to-gray-100"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              width: '200%',
              height: '200%',
              minWidth: '2000px',
              minHeight: '1500px',
            }}
          >
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ minWidth: '2000px', minHeight: '1500px' }}
            >
              {renderConnections()}
            </svg>

            {systems.map((system) => (
              <div
                key={system.id}
                className={`absolute w-[200px] cursor-move transition-shadow ${
                  selectedSystem?.id === system.id ? 'shadow-2xl scale-105 z-10' : 'shadow-lg'
                }`}
                style={{
                  left: system.position.x,
                  top: system.position.y,
                  transition: isDragging && selectedSystem?.id === system.id ? 'none' : 'all 0.3s',
                }}
                onMouseDown={(e) => handleMouseDown(e, system)}
              >
                <div className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden hover:border-indigo-300 transition-colors">
                  {/* 系统头部 */}
                  <div className={`bg-gradient-to-r ${getSystemTypeColor(system.type)} p-3 text-white relative`}>
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 pr-2">
                        <p className="text-xs opacity-90 mb-0.5">{getSystemTypeLabel(system.type)}</p>
                        <h3 className="text-sm font-medium leading-tight">{system.name}</h3>
                      </div>
                      <div className="flex gap-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSystem(system);
                          }}
                          className="p-1 hover:bg-white/20 rounded transition-colors"
                          title="查看详情"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowNodeMenu(showNodeMenu === system.id ? null : system.id);
                          }}
                          className="p-1 hover:bg-white/20 rounded transition-colors"
                          title="更多操作"
                        >
                          <MoreVertical className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs opacity-90 truncate">{system.data.company}</p>

                    {/* 节点操作菜单 */}
                    {showNodeMenu === system.id && (
                      <div
                        className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20 min-w-[140px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => {
                            setEditingNode(system);
                            setShowNodeMenu(null);
                          }}
                          className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          编辑系统
                        </button>
                        <button
                          onClick={() => handleDuplicateNode(system)}
                          className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Copy className="w-4 h-4" />
                          复制系统
                        </button>
                        <button
                          onClick={() => handleToggleStatus(system.id)}
                          className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          {system.data.status === 'active' ? (
                            <>
                              <XCircle className="w-4 h-4" />
                              停用系统
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              启用系统
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => {
                            // 查看连接关系
                            const relatedConns = connections.filter(
                              (c) => c.from === system.id || c.to === system.id
                            );
                            alert(`相关连接：${relatedConns.length}个`);
                            setShowNodeMenu(null);
                          }}
                          className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Link className="w-4 h-4" />
                          查看关系
                        </button>
                        <div className="border-t border-gray-200 my-1" />
                        <button
                          onClick={() => handleDeleteNode(system.id)}
                          className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          删除系统
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 系统数据 */}
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-gray-600">GMV</p>
                          <p className="text-sm font-medium truncate">{system.data.gmv}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-gray-600">用户</p>
                          <p className="text-sm font-medium">{system.data.userCount}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-2">
                      <p className="text-xs text-gray-600 mb-1">产品模式</p>
                      <div className="flex flex-wrap gap-1">
                        {system.data.productModes.slice(0, 2).map((mode, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs truncate max-w-[85px]"
                            title={mode}
                          >
                            {mode}
                          </span>
                        ))}
                        {system.data.productModes.length > 2 && (
                          <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            +{system.data.productModes.length - 2}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${
                          system.data.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {system.data.status === 'active' ? '运行中' : '已停用'}
                      </span>
                      <span className="text-xs text-gray-500">ID: {system.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* 背景网格 */}
            <div
              className="absolute inset-0 pointer-events-none opacity-10"
              style={{
                backgroundImage:
                  'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)',
                backgroundSize: '50px 50px',
              }}
            />
          </div>
        </div>

        {/* 右侧AI助手面板 */}
        {showAIAssistant && (
          <div className="w-96 bg-white border-l border-gray-200 overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-xl">AI优化建议</h2>
                </div>
                <button
                  onClick={() => setShowAIAssistant(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* AI分析 */}
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium mb-2 text-green-900">增长机会</h3>
                      <p className="text-sm text-green-800 mb-2">
                        检测到上海优品科技表现优秀（月GMV ¥500万），建议：
                      </p>
                      <ul className="space-y-1 text-sm text-green-800">
                        <li>• 开通更多产品模式（CPS、跨境）</li>
                        <li>• 增加二级渠道配额</li>
                        <li>• 提供专属运营支持</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Network className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium mb-2 text-blue-900">关系优化</h3>
                      <p className="text-sm text-blue-800 mb-2">
                        系统层级分布合理，建议优化分润比例：
                      </p>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• 平均分润率 {stats.avgProfitShare}%</li>
                        <li>• 建议高绩效系统提高至10%</li>
                        <li>• 建议增加激励梯度</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Settings className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium mb-2 text-orange-900">配置建议</h3>
                      <p className="text-sm text-orange-800 mb-2">
                        基于当前系统生态，AI推荐：
                      </p>
                      <ul className="space-y-1 text-sm text-orange-800">
                        <li>• 增加华南地区SAAS系统</li>
                        <li>• 跨境模式需求增长，建议扩充</li>
                        <li>• 知识付费系统可独立发展</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium mb-2 text-indigo-900">扩张建议</h3>
                      <p className="text-sm text-indigo-800 mb-2">
                        待审核申请中的优质渠道商：
                      </p>
                      <ul className="space-y-1 text-sm text-indigo-800">
                        <li>• 广州健康医药（药品模式）- AI评分72</li>
                        <li>• 成都智慧供应链（云仓）- 待补充资料</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* 快捷操作 */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-medium mb-4">快捷操作</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-left text-sm">
                    <div className="flex items-center justify-between">
                      <span>一键优化分润比例</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      // 自动布局逻辑
                      const newSystems = systems.map((sys, index) => {
                        if (sys.type === 'platform') {
                          return { ...sys, position: { x: 600, y: 50 } };
                        } else if (sys.type === 'saas') {
                          const saasIndex = systems.filter((s) => s.type === 'saas').indexOf(sys);
                          return { ...sys, position: { x: 300 + saasIndex * 400, y: 250 } };
                        } else {
                          const terminalIndex = systems.filter((s) => s.type === 'terminal').indexOf(sys);
                          return { ...sys, position: { x: 200 + terminalIndex * 300, y: 450 } };
                        }
                      });
                      setSystems(newSystems);
                    }}
                    className="w-full px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-left text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span>自动布局系统关系图</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                  <button className="w-full px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-left text-sm">
                    <div className="flex items-center justify-between">
                      <span>生成数据分析报告</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 添加系统模态框 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl">添加新系统</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">从待审核申请中选择，或手动创建新系统</p>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg hover:border-indigo-400 transition-colors text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">从待审核申请选择</p>
                      <p className="text-sm text-gray-600">23个待审核申请</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-indigo-600" />
                  </div>
                </button>
                <button className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-400 transition-colors text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">手动创建系统</p>
                      <p className="text-sm text-gray-600">填写详细信息</p>
                    </div>
                    <Plus className="w-5 h-5 text-gray-600" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 编辑节点模态框 */}
      {editingNode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl">编辑系统信息</h2>
                <button
                  onClick={() => setEditingNode(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm mb-2">系统名称</label>
                <input
                  type="text"
                  defaultValue={editingNode.name}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">公司名称</label>
                <input
                  type="text"
                  defaultValue={editingNode.data.company}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2">GMV</label>
                  <input
                    type="text"
                    defaultValue={editingNode.data.gmv}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">用户数</label>
                  <input
                    type="number"
                    defaultValue={editingNode.data.userCount}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setEditingNode(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    // 保存编辑
                    setEditingNode(null);
                    alert('系统信息已更新');
                  }}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}