import {
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Download,
  Grid3x3,
  List,
  BarChart3,
  X,
  MoreVertical,
  Edit,
  Trash2,
  Copy,
  Building2,
  DollarSign,
  Users,
  CheckCircle,
  XCircle,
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

interface GridViewProps {
  systems: SystemNode[];
  connections: Connection[];
  onEdit: (system: SystemNode) => void;
  onDelete: (systemId: string) => void;
  onDuplicate: (system: SystemNode) => void;
  onToggleStatus: (systemId: string) => void;
  onSelectSystem: (system: SystemNode | null) => void;
  getSystemTypeColor: (type: string) => string;
  getSystemTypeLabel: (type: string) => string;
}

export function GridView({
  systems,
  connections,
  onEdit,
  onDelete,
  onDuplicate,
  onToggleStatus,
  onSelectSystem,
  getSystemTypeColor,
  getSystemTypeLabel,
}: GridViewProps) {
  const [gridViewType, setGridViewType] = useState<'cards' | 'table' | 'compact'>('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'platform' | 'saas' | 'terminal'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'gmv' | 'users' | 'type'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showNodeMenu, setShowNodeMenu] = useState<string | null>(null);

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

  return (
    <div className="flex-1 overflow-auto bg-white">
      {/* 工具栏 */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="✨ AI智能搜索系统名称、公司或ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">全部类型</option>
                <option value="platform">母平台</option>
                <option value="saas">SAAS层</option>
                <option value="terminal">终端层</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">全部状态</option>
                <option value="active">运行中</option>
                <option value="inactive">已停用</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="name">按名称</option>
                <option value="gmv">按GMV</option>
                <option value="users">按用户数</option>
                <option value="type">按类型</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title={sortOrder === 'asc' ? '升序' : '降序'}
              >
                {sortOrder === 'asc' ? <SortAsc className="w-5 h-5" /> : <SortDesc className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              显示 {filteredSystems.length} / {systems.length} 个系统
            </span>
            <div className="flex gap-1 border border-gray-300 rounded-lg p-1">
              <button
                onClick={() => setGridViewType('cards')}
                className={`p-2 rounded ${
                  gridViewType === 'cards' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="卡片视图"
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridViewType('table')}
                className={`p-2 rounded ${
                  gridViewType === 'table' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="表格视图"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridViewType('compact')}
                className={`p-2 rounded ${
                  gridViewType === 'compact' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="紧凑视图"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              onClick={() => alert('导出功能开发中...')}
            >
              <Download className="w-4 h-4" />
              导出
            </button>
          </div>
        </div>

        {/* 筛选标签 */}
        {(searchTerm || filterType !== 'all' || filterStatus !== 'all') && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-600">已应用筛选：</span>
            {searchTerm && (
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm flex items-center gap-2">
                搜索: {searchTerm}
                <button onClick={() => setSearchTerm('')} className="hover:bg-indigo-200 rounded-full p-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filterType !== 'all' && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2">
                类型: {getSystemTypeLabel(filterType)}
                <button onClick={() => setFilterType('all')} className="hover:bg-blue-200 rounded-full p-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filterStatus !== 'all' && (
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2">
                状态: {filterStatus === 'active' ? '运行中' : '已停用'}
                <button onClick={() => setFilterStatus('all')} className="hover:bg-green-200 rounded-full p-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
                setFilterStatus('all');
              }}
              className="text-sm text-gray-600 hover:text-gray-900 underline"
            >
              清除全部筛选
            </button>
          </div>
        )}
      </div>

      {/* 内容区 */}
      <div className="p-6">
        {filteredSystems.length === 0 ? (
          <div className="text-center py-16">
            <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl text-gray-600 mb-2">没有找到匹配的系统</h3>
            <p className="text-gray-500">尝试调整筛选条件或搜索关键词</p>
          </div>
        ) : gridViewType === 'cards' ? (
          /* 卡片视图 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSystems.map((system) => {
              const parentSystem = system.parentId ? systems.find((s) => s.id === system.parentId) : null;
              const childSystems = systems.filter((s) => s.parentId === system.id);
              const systemConnections = connections.filter((c) => c.from === system.id || c.to === system.id);

              return (
                <div
                  key={system.id}
                  className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => onSelectSystem(system)}
                >
                  <div className={`bg-gradient-to-r ${getSystemTypeColor(system.type)} p-4 text-white`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-xs opacity-90 mb-1">{getSystemTypeLabel(system.type)}</p>
                        <h3 className="font-medium">{system.name}</h3>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowNodeMenu(showNodeMenu === system.id ? null : system.id);
                        }}
                        className="p-1.5 hover:bg-white/20 rounded transition-colors relative"
                      >
                        <MoreVertical className="w-4 h-4" />

                        {showNodeMenu === system.id && (
                          <div
                            className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20 min-w-[140px]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => {
                                onEdit(system);
                                setShowNodeMenu(null);
                              }}
                              className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Edit className="w-4 h-4" />
                              编辑系统
                            </button>
                            <button
                              onClick={() => {
                                onDuplicate(system);
                                setShowNodeMenu(null);
                              }}
                              className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Copy className="w-4 h-4" />
                              复制系统
                            </button>
                            <button
                              onClick={() => {
                                onToggleStatus(system.id);
                                setShowNodeMenu(null);
                              }}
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
                            <div className="border-t border-gray-200 my-1" />
                            <button
                              onClick={() => {
                                onDelete(system.id);
                                setShowNodeMenu(null);
                              }}
                              className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              删除系统
                            </button>
                          </div>
                        )}
                      </button>
                    </div>
                    <p className="text-sm opacity-90 truncate">{system.data.company}</p>
                  </div>

                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-gray-600">GMV</span>
                        </div>
                        <p className="font-medium">{system.data.gmv}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="w-4 h-4 text-blue-600" />
                          <span className="text-xs text-gray-600">用户数</span>
                        </div>
                        <p className="font-medium">{system.data.userCount}</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs text-gray-600 mb-2">产品模式</p>
                      <div className="flex flex-wrap gap-1">
                        {system.data.productModes.map((mode, idx) => (
                          <span key={idx} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs">
                            {mode}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">状态</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${
                            system.data.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {system.data.status === 'active' ? '运行中' : '已停用'}
                        </span>
                      </div>
                      {parentSystem && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">上级</span>
                          <span className="text-indigo-600 truncate max-w-[120px]">{parentSystem.name}</span>
                        </div>
                      )}
                      {childSystems.length > 0 && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">下级</span>
                          <span className="text-gray-900">{childSystems.length} 个</span>
                        </div>
                      )}
                      {systemConnections.length > 0 && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">分润</span>
                          <span className="text-orange-600">
                            {systemConnections.map((c) => `${c.profitShare}%`).join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : gridViewType === 'table' ? (
          /* 表格视图 - 见文档说明 */
          <div className="text-center py-16">
            <p className="text-gray-600">表格视图开发中...</p>
          </div>
        ) : (
          /* 紧凑视图 - 见文档说明 */
          <div className="text-center py-16">
            <p className="text-gray-600">紧凑视图开发中...</p>
          </div>
        )}
      </div>
    </div>
  );
}

// 需要添加的导入
import { useState } from 'react';
