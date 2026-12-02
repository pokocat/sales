import { useState } from 'react';
import {
  Package,
  Clock,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  FileText,
  Sparkles,
  Search,
  Tag,
  TrendingUp,
  ShoppingBag,
  Layers,
  LayoutGrid,
  List,
  ShoppingCart,
  BarChart3,
  Share2,
  Download,
  X,
  Plus,
  Minus,
  Store,
  DollarSign,
  MessageSquare,
  Folder,
  FolderOpen,
  Edit2,
  Trash2,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface TierPrice {
  minQty: number;
  maxQty: number | null;
  price: number;
}

interface ComboProduct {
  id: string;
  name: string;
  quantity: number;
}

interface ProductScoreDetails {
  basicInfo: number;
  mainImages: number;
  detailImages: number;
  momentsMaterial: number;
  communityMaterial: number;
  pricingStrategy: number;
  productVideo: number;
  skuInfo: number;
}

interface SuppliedProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  approvedDate: string;
  aiScore: number;
  completeness: number;
  status: 'approved';
  productType: string;
  productMode: 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life';
  tags: string[];
  image?: string;
  isCombo?: boolean;
  comboProducts?: ComboProduct[];
  tierPrices?: TierPrice[];
  scoreDetails: ProductScoreDetails;
  sales: number;
  stock: number;
}

interface LibraryFolder {
  id: string;
  name: string;
  icon: string;
  children?: LibraryFolder[];
  isEditable: boolean; // 是否可编辑名称
  isDeletable: boolean; // 是否可删除
}

export function SupplyCenterCard() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filterMode, setFilterMode] = useState<'all' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  
  // 加入选品弹窗相关状态
  const [addToSelectionModal, setAddToSelectionModal] = useState(false);
  const [selectedProductForSelection, setSelectedProductForSelection] = useState<SuppliedProduct | null>(null);
  const [selectedLibrary, setSelectedLibrary] = useState('my-library');
  const [mySellingPrice, setMySellingPrice] = useState('');
  const [productNote, setProductNote] = useState('');
  const [autoPublish, setAutoPublish] = useState(false);
  
  // 文件夹管理相关状态
  const [libraryFolders, setLibraryFolders] = useState<LibraryFolder[]>([
    {
      id: 'my-library',
      name: '我的选品库',
      icon: '💼',
      isEditable: true,
      isDeletable: false,
      children: [
        {
          id: 'beauty',
          name: '美妆类',
          icon: '💄',
          isEditable: true,
          isDeletable: true,
          children: [
            { id: 'high-end-skincare', name: '高端护肤品', icon: '✨', isEditable: true, isDeletable: true },
            { id: 'budget-makeup', name: '平价彩妆', icon: '💅', isEditable: true, isDeletable: true },
          ],
        },
        {
          id: 'health',
          name: '保健品',
          icon: '💊',
          isEditable: true,
          isDeletable: true,
        },
      ],
    },
    {
      id: 'team-a',
      name: '团队A选品库',
      icon: '👥',
      isEditable: true,
      isDeletable: true,
    },
    {
      id: 'team-b',
      name: '团队B选品库',
      icon: '👥',
      isEditable: true,
      isDeletable: true,
    },
    {
      id: 'vip-library',
      name: 'VIP专属选品库',
      icon: '⭐',
      isEditable: true,
      isDeletable: false,
    },
    {
      id: 'hot-selling',
      name: '爆款选品库',
      icon: '🔥',
      isEditable: true,
      isDeletable: false,
    },
  ]);
  const [expandedFolders, setExpandedFolders] = useState<string[]>(['my-library']);
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [newFolderModal, setNewFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderIcon, setNewFolderIcon] = useState('📁');
  const [newFolderParentId, setNewFolderParentId] = useState<string | null>(null);

  const approvedProducts: SuppliedProduct[] = [
    {
      id: '1',
      name: '日本进口美白精华液 30ml 补水保湿淡斑',
      supplier: '深圳优品供应链',
      category: '美妆个护',
      price: 299,
      marketPrice: 399,
      costPrice: 120,
      images: 8,
      approvedDate: '2025-11-25',
      aiScore: 92,
      completeness: 95,
      status: 'approved',
      productType: '一件代发',
      productMode: 'cross-border',
      tags: ['热销', '进口', 'AI优化', '高利润'],
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2NDI3OTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 299 },
        { minQty: 10, maxQty: 49, price: 279 },
        { minQty: 50, maxQty: 99, price: 259 },
        { minQty: 100, maxQty: null, price: 239 },
      ],
      scoreDetails: {
        basicInfo: 95,
        mainImages: 100,
        detailImages: 90,
        momentsMaterial: 100,
        communityMaterial: 95,
        pricingStrategy: 100,
        productVideo: 85,
        skuInfo: 100,
      },
      sales: 12458,
      stock: 856,
    },
    {
      id: '2',
      name: 'NMN抗衰老胶囊 9000mg高纯度',
      supplier: '优品国际贸易',
      category: '保健品',
      price: 458,
      marketPrice: 599,
      costPrice: 180,
      images: 10,
      approvedDate: '2025-11-24',
      aiScore: 95,
      completeness: 98,
      status: 'approved',
      productType: '云仓批发',
      productMode: 'cross-border',
      tags: ['热销', '进口', 'AI优化'],
      image: 'https://images.unsplash.com/photo-1762328500413-1a4cb2023059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBzdXBwbGVtZW50JTIwcGlsbHN8ZW58MXx8fHwxNzY0MzA1MzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      scoreDetails: {
        basicInfo: 98,
        mainImages: 95,
        detailImages: 95,
        momentsMaterial: 90,
        communityMaterial: 98,
        pricingStrategy: 95,
        productVideo: 100,
        skuInfo: 95,
      },
      sales: 8965,
      stock: 1200,
    },
  ];

  const categories = ['全部', '美妆个护', '保健品', '在线课程', '药品', '本地生活'];
  const supplyMethods = ['一件代发', '云仓批发', '美体批发', '独家授权', 'OEM', '自营平台CPS', '微信小店CPS', '抖店CPS'];
  const allTags = ['热销', '进口', 'AI优化', '高利润', '组合装', '礼盒'];

  const filteredProducts = approvedProducts.filter(product => {
    if (filterMode !== 'all' && product.productMode !== filterMode) return false;
    if (filterCategory !== 'all' && product.category !== filterCategory) return false;
    if (filterSupplyMethods.length > 0 && !filterSupplyMethods.includes(product.productType)) return false;
    if (filterTags.length > 0 && !filterTags.some(tag => product.tags.includes(tag))) return false;
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const toggleProductSelection = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const renderScoreCell = (
    score: number,
    product: SuppliedProduct,
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo',
    label: string
  ) => {
    return (
      <button
        className="flex flex-col items-center gap-0.5 hover:bg-gray-100 rounded p-1 transition-colors cursor-pointer group"
      >
        <span className="text-[9px] text-black">{label}</span>
        <span className="text-xs font-semibold text-black group-hover:scale-110 transition-transform">
          {score}
        </span>
        <div className="w-10 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getScoreColor(score)} transition-all`}
            style={{ width: `${score}%` }}
          />
        </div>
      </button>
    );
  };

  const toggleTag = (tag: string) => {
    setFilterTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      '热销': 'bg-red-500 text-white',
      '进口': 'bg-blue-500 text-white',
      'AI优化': 'bg-purple-500 text-white',
      '高利润': 'bg-green-500 text-white',
      '组合装': 'bg-orange-500 text-white',
      '礼盒': 'bg-pink-500 text-white',
    };
    return colors[tag] || 'bg-gray-500 text-white';
  };
  
  // 文件夹管理辅助函数
  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev =>
      prev.includes(folderId) ? prev.filter(id => id !== folderId) : [...prev, folderId]
    );
  };

  const addFolder = (parentId: string | null) => {
    setNewFolderParentId(parentId);
    setNewFolderName('');
    setNewFolderIcon('📁');
    setNewFolderModal(true);
  };

  const createFolder = () => {
    if (!newFolderName.trim()) return;

    const newFolder: LibraryFolder = {
      id: `folder-${Date.now()}`,
      name: newFolderName,
      icon: newFolderIcon,
      isEditable: true,
      isDeletable: true,
    };

    if (newFolderParentId) {
      // 添加到指定父文件夹
      const addToParent = (folders: LibraryFolder[]): LibraryFolder[] => {
        return folders.map(folder => {
          if (folder.id === newFolderParentId) {
            return {
              ...folder,
              children: [...(folder.children || []), newFolder],
            };
          } else if (folder.children) {
            return {
              ...folder,
              children: addToParent(folder.children),
            };
          }
          return folder;
        });
      };
      setLibraryFolders(addToParent(libraryFolders));
      setExpandedFolders(prev => [...prev, newFolderParentId]); // 自动展开父文件夹
    } else {
      // 添加到根级别
      setLibraryFolders([...libraryFolders, newFolder]);
    }

    setNewFolderModal(false);
  };

  const startEditFolder = (folderId: string, currentName: string) => {
    setEditingFolderId(folderId);
    setEditingFolderName(currentName);
  };

  const saveEditFolder = () => {
    if (!editingFolderId || !editingFolderName.trim()) return;

    const updateName = (folders: LibraryFolder[]): LibraryFolder[] => {
      return folders.map(folder => {
        if (folder.id === editingFolderId) {
          return { ...folder, name: editingFolderName };
        } else if (folder.children) {
          return { ...folder, children: updateName(folder.children) };
        }
        return folder;
      });
    };

    setLibraryFolders(updateName(libraryFolders));
    setEditingFolderId(null);
    setEditingFolderName('');
  };

  const deleteFolder = (folderId: string) => {
    if (!confirm('确定要删除这个文件夹吗？')) return;

    const removeFolder = (folders: LibraryFolder[]): LibraryFolder[] => {
      return folders
        .filter(folder => folder.id !== folderId)
        .map(folder => {
          if (folder.children) {
            return { ...folder, children: removeFolder(folder.children) };
          }
          return folder;
        });
    };

    setLibraryFolders(removeFolder(libraryFolders));
  };

  // 递归渲染文件夹树
  const renderFolderTree = (folders: LibraryFolder[], depth: number = 0): JSX.Element[] => {
    return folders.map(folder => {
      const isExpanded = expandedFolders.includes(folder.id);
      const isSelected = selectedLibrary === folder.id;
      const hasChildren = folder.children && folder.children.length > 0;
      const isEditing = editingFolderId === folder.id;

      return (
        <div key={folder.id}>
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all cursor-pointer group ${
              isSelected
                ? 'bg-green-100 border border-green-300'
                : 'hover:bg-gray-100'
            }`}
            style={{ paddingLeft: `${depth * 20 + 12}px` }}
          >
            {/* 展开/收起图标 */}
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFolder(folder.id);
                }}
                className="p-0.5 hover:bg-gray-200 rounded transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
              </button>
            )}
            
            {!hasChildren && <div className="w-5" />}
            
            {/* 文件夹图标 */}
            <span className="text-lg">{folder.icon}</span>
            
            {/* 文件夹名称 */}
            {isEditing ? (
              <input
                type="text"
                value={editingFolderName}
                onChange={(e) => setEditingFolderName(e.target.value)}
                onBlur={saveEditFolder}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') saveEditFolder();
                  if (e.key === 'Escape') {
                    setEditingFolderId(null);
                    setEditingFolderName('');
                  }
                }}
                onClick={(e) => e.stopPropagation()}
                className="flex-1 px-2 py-1 border border-green-500 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                autoFocus
              />
            ) : (
              <button
                onClick={() => setSelectedLibrary(folder.id)}
                className="flex-1 text-left text-sm font-medium text-gray-900"
              >
                {folder.name}
              </button>
            )}
            
            {/* 操作按钮 */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {/* 添加子文件夹 */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addFolder(folder.id);
                }}
                className="p-1 hover:bg-green-100 rounded transition-colors"
                title="添加子文件夹"
              >
                <Plus className="w-3.5 h-3.5 text-green-600" />
              </button>
              
              {/* 编辑 */}
              {folder.isEditable && !isEditing && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startEditFolder(folder.id, folder.name);
                  }}
                  className="p-1 hover:bg-blue-100 rounded transition-colors"
                  title="编辑名称"
                >
                  <Edit2 className="w-3.5 h-3.5 text-blue-600" />
                </button>
              )}
              
              {/* 删除 */}
              {folder.isDeletable && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFolder(folder.id);
                  }}
                  className="p-1 hover:bg-red-100 rounded transition-colors"
                  title="删除文件夹"
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-600" />
                </button>
              )}
            </div>
          </div>
          
          {/* 子文件夹 */}
          {isExpanded && hasChildren && (
            <div className="mt-1">
              {renderFolderTree(folder.children!, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  };
  
  // 递归查找选中的文件夹名称
  const findFolderName = (folders: LibraryFolder[], folderId: string): string | null => {
    for (const folder of folders) {
      if (folder.id === folderId) {
        return `${folder.icon} ${folder.name}`;
      }
      if (folder.children) {
        const found = findFolderName(folder.children, folderId);
        if (found) return found;
      }
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-8 mb-6">
        <h1 className="text-3xl mb-2">供品中心</h1>
        <p className="text-white/90">已审核通过的优质产品，可供平台选品</p>
      </div>

      {/* 搜索和筛选区域 */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-5 space-y-4">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索产品名称、供应商..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          {/* 产品模式筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">产品模式:</span>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'all'
                  ? 'bg-gray-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => setFilterMode('cross-border')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'cross-border'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🌏 跨境电商
            </button>
            <button
              onClick={() => setFilterMode('cps')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'cps'
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💰 CPS分销
            </button>
            <button
              onClick={() => setFilterMode('knowledge')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'knowledge'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📚 知识付费
            </button>
            <button
              onClick={() => setFilterMode('medicine')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'medicine'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💊 药品保健
            </button>
            <button
              onClick={() => setFilterMode('normal')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'normal'
                  ? 'bg-gray-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📦 普通商品
            </button>
            <button
              onClick={() => setFilterMode('local-life')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'local-life'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🏪 本地生活
            </button>
          </div>

          {/* 进货形式筛选 - 多选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">进货形式:</span>
            <div className="flex flex-wrap gap-1">
              {supplyMethods.map(method => (
                <button
                  key={method}
                  onClick={() => toggleSupplyMethod(method)}
                  className={`px-2 py-1 text-[10px] rounded font-medium transition-colors ${
                    filterSupplyMethods.includes(method)
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            {filterSupplyMethods.length > 0 && (
              <button
                onClick={() => setFilterSupplyMethods([])}
                className="px-2 py-1 text-[10px] bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors font-medium"
              >
                清空
              </button>
            )}
          </div>

          {/* 标签筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">标签筛选:</span>
            <div className="flex flex-wrap gap-1">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-1 text-[10px] rounded font-medium transition-colors ${
                    filterTags.includes(tag)
                      ? getTagColor(tag)
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {filterTags.length > 0 && (
              <button
                onClick={() => setFilterTags([])}
                className="px-2 py-1 text-[10px] bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors font-medium"
              >
                清空
              </button>
            )}
          </div>

          {/* 分类筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">分类:</span>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category === '全部' ? 'all' : category)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  filterCategory === (category === '全部' ? 'all' : category)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* 视图切换 */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="text-sm text-gray-600">
              共 <span className="font-semibold text-green-600">{filteredProducts.length}</span> 个产品
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 批量操作栏 */}
      {selectedProducts.length > 0 && (
        <div className="px-6 mb-6">
          <div className="bg-green-50 border-2 border-green-200 rounded-lg px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">
                已选择 {selectedProducts.length} 个产
              </span>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                加入选品中心
              </button>
              <button
                onClick={() => setSelectedProducts([])}
                className="px-4 py-2 bg-white border border-green-300 text-green-700 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium"
              >
                取消选择
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 产品列表 */}
      <div className="px-6 pb-6">
        <div className="space-y-4">
          {filteredProducts.map((product, index) => {
            const isSelected = selectedProducts.includes(product.id);
            const isExpanded = expandedProducts.includes(product.id);

            return (
              <div
                key={product.id}
                className={`bg-white rounded-lg shadow-sm border-2 transition-all ${
                  isSelected ? 'border-green-500 shadow-md' : 'border-gray-200 hover:shadow-md'
                }`}
              >
                {/* 主要信息区域 */}
                <div className="p-4">
                  <div className="flex gap-4">
                    {/* 选择框和图片 */}
                    <div className="flex flex-col items-start gap-1.5 h-[140px]">
                      {/* 第一行：选择框和纯数字序列号 */}
                      <div className="flex items-center gap-2 w-full">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleProductSelection(product.id)}
                          className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500 flex-shrink-0"
                        />
                        <span className="text-[12px] text-gray-700 font-medium">
                          {index + 1}
                        </span>
                      </div>
                      {/* 第二行：订单编号 */}
                      <div className="text-left w-full">
                        <div className="text-[9px] text-gray-500 leading-tight">产品编号</div>
                        <div className="text-[11px] text-gray-900 leading-tight">SC{product.id.padStart(8, '0')}</div>
                      </div>
                      {/* 商品图片 */}
                      <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden group">
                        {product.image ? (
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="w-12 h-12 text-gray-400" />
                        )}
                        {product.isCombo && (
                          <div className="absolute top-1 right-1 bg-orange-500 text-white px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-0.5">
                            <Layers className="w-3 h-3" />
                            组合
                          </div>
                        )}
                        <div className="absolute bottom-1 left-1 bg-black/60 text-white px-1.5 py-0.5 rounded text-[10px]">
                          {product.images}张
                        </div>
                      </div>
                    </div>

                    {/* 产品信息 */}
                    <div className="flex-1 min-w-0">
                      {/* 标题行 */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          {/* 产品标题 */}
                          <h3 className="text-base font-medium text-gray-900 mb-2">{product.name}</h3>
                          
                          {/* 供应商和分类标签行 */}
                          <div className="flex items-center gap-2 mb-2.5 flex-wrap">
                            <div className="flex items-center gap-1 text-gray-500">
                              <Building2 className="w-3.5 h-3.5" />
                              <span className="text-xs">{product.supplier}</span>
                            </div>
                            {product.productMode === 'cross-border' && (
                              <span className="px-2.5 py-0.5 bg-blue-500 text-white text-xs rounded-full flex items-center gap-1">
                                🌐 跨境电商
                              </span>
                            )}
                            {product.productMode === 'cps' && (
                              <span className="px-2.5 py-0.5 bg-purple-500 text-white text-xs rounded-full flex items-center gap-1">
                                💰 CPS分销
                              </span>
                            )}
                            {product.productMode === 'knowledge' && (
                              <span className="px-2.5 py-0.5 bg-indigo-500 text-white text-xs rounded-full flex items-center gap-1">
                                📚 知识付费
                              </span>
                            )}
                            {product.productMode === 'medicine' && (
                              <span className="px-2.5 py-0.5 bg-green-500 text-white text-xs rounded-full flex items-center gap-1">
                                💊 药品保健
                              </span>
                            )}
                            {product.productMode === 'normal' && (
                              <span className="px-2.5 py-0.5 bg-gray-500 text-white text-xs rounded-full flex items-center gap-1">
                                📦 普通商品
                              </span>
                            )}
                            {product.productMode === 'local-life' && (
                              <span className="px-2.5 py-0.5 bg-orange-500 text-white text-xs rounded-full flex items-center gap-1">
                                🏪 本地生活
                              </span>
                            )}
                            <span className="px-2.5 py-1 bg-white text-[rgb(4,103,113)] text-xs rounded border border-gray-300 text-[13px]">
                              {product.category}
                            </span>
                          </div>

                          {/* 营销模式标签 */}
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              一件代发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              云仓批发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              美体批发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              独家授权
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              OEM
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              自营平台CPS
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              微信小店CPS
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              抖店CPS
                            </span>
                          </div>

                          {/* 展开/收起按钮 */}
                          <button
                            onClick={() => {
                              if (isExpanded) {
                                setExpandedProducts(expandedProducts.filter(id => id !== product.id));
                              } else {
                                setExpandedProducts([...expandedProducts, product.id]);
                              }
                            }}
                            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 mt-1"
                          >
                            {isExpanded ? (
                              <>
                                <span>收起详情</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                </svg>
                              </>
                            ) : (
                              <>
                                <span>展开详情</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </>
                            )}
                          </button>
                        </div>

                        {/* AI评分、完整度、价格和操作按钮 */}
                        <div className="flex flex-col items-end gap-2.5">
                          {/* AI评分和完整度 */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-purple-50 rounded-lg">
                              <Sparkles className="w-4 h-4 text-purple-500" />
                              <span className="text-xs text-gray-600">AI评分</span>
                              <span className="text-sm font-bold text-[rgb(0,121,126)]">{product.aiScore}</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-lg">
                              <FileText className="w-4 h-4 text-blue-500" />
                              <span className="text-xs text-gray-600">完整度</span>
                              <span className="text-sm font-bold text-[rgb(0,103,107)]">{product.completeness}%</span>
                            </div>
                          </div>
                          
                          {/* 关键价格信息 */}
                          <div className="flex gap-2 text-xs">
                            <div className="px-2.5 py-1.5 bg-blue-50 rounded-lg border border-blue-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">结算价</div>
                              <div className="font-bold text-[rgb(0,131,150)] text-sm text-[16px]">¥{(product.costPrice * 0.95).toFixed(2)}</div>
                            </div>
                            <div className="px-2.5 py-1.5 bg-purple-50 rounded-lg border border-purple-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">成交价</div>
                              <div className="font-bold text-[rgb(0,0,0)] text-sm">¥{product.price}</div>
                            </div>
                            <div className="px-2.5 py-1.5 bg-orange-50 rounded-lg border border-orange-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">市场价</div>
                              <div className="font-bold text-[rgb(112,110,110)] text-sm">¥{product.marketPrice}</div>
                            </div>
                          </div>

                          {/* 销售数据统计 */}
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-xs">
                            <div>
                              <span className="text-gray-500 text-[10px]">全网累计销量: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{product.sales.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 text-[10px]">最近月销量: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{Math.floor(product.sales / 10).toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 text-[10px]">库存: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{product.stock}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 text-[10px]">审核日期: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{product.approvedDate}</span>
                            </div>
                          </div>

                          {/* 操作按钮 */}
                          <div className="flex gap-2 w-full">
                            <button 
                              onClick={() => {
                                setSelectedProductForSelection(product);
                                setMySellingPrice(product.price.toString());
                                setProductNote('');
                                setSelectedLibrary('my-library');
                                setAutoPublish(false);
                                setAddToSelectionModal(true);
                              }}
                              className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]">
                              <ShoppingCart className="w-4 h-4" />
                              加入选品
                            </button>
                            <button className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]">
                              <Eye className="w-4 h-4" />
                              查看详情
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 价格信息 - 只在展开时显示 */}
                  {isExpanded && (
                    <>
                      {product.productMode === 'cps' ? (
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2.5 mb-2 mt-2">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm text-gray-600">CPS佣金:</span>
                              <span className="text-xl font-bold text-purple-600">15%</span>
                            </div>
                            <div className="text-sm text-gray-500">
                              按实际成交额结算
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded p-px mb-1 text-xs mt-2">
                          {/* 价格信息 */}
                          <div className="overflow-x-auto">
                            <table className="w-full leading-none border-collapse">
                              {/* 第一行：价格 */}
                              <thead>
                                <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none w-10"></th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[11px]">结算价</th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[10px]">供货价</th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[10px]">建议成交价</th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[12px]">市场价</th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none w-32 text-[11px]">建议营销价</th>
                                  <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[11px]">促销政策</th>
                                  <th className="px-1 py-px text-left font-semibold text-black leading-none text-[11px]">建议渠道分销模式参考</th>
                                </tr>
                              </thead>
                              <tbody>
                                {/* 价格行 */}
                                <tr className="bg-white border-b border-gray-100">
                                  <td className="px-1 py-px border-r border-gray-100 w-10 text-[14px]">
                                    <span className="font-semibold text-black leading-none block">价格</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-black leading-none block">¥{(product.costPrice * 0.95).toFixed(2)}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-black leading-none block">¥{product.costPrice}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-black leading-none block">¥{product.price}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-black leading-none">¥{product.marketPrice}</span>
                                    <span className="ml-0.5 text-black leading-none">省¥{(product.marketPrice - product.price).toFixed(2)}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 w-32 text-[14px]">
                                    <div className="flex flex-wrap gap-px text-[10px]">
                                      {product.tierPrices && product.tierPrices.length > 0 ? (
                                        product.tierPrices.map((tier, index) => (
                                          <span key={index} className="inline-block bg-pink-50 text-black px-0.5 rounded leading-none">
                                            {tier.minQty}-{tier.maxQty || '∞'}件: ¥{tier.price}
                                          </span>
                                        ))
                                      ) : (
                                        <span className="text-black font-bold leading-none block">¥{(product.price * 0.95).toFixed(2)}</span>
                                      )}
                                    </div>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[14px]">
                                    <div>
                                      <div className="text-black font-semibold leading-none text-[11px]">🎁 促销政策</div>
                                      <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">• 首单立减10元</div>
                                      <div className="text-black leading-none text-[9px] px-[0px] py-[2px]">• 满500送50</div>
                                      <div className="text-black leading-none text-[9px] px-[0px] py-[2px] mx-[0px] my-[2px]">• 会员专享9折</div>
                                    </div>
                                  </td>
                                  <td className="px-1 py-px text-[14px]">
                                    <div className="grid grid-cols-2 gap-px">
                                      {/* 线上渠道 */}
                                      <div>
                                        <div className="text-black font-semibold leading-none text-[11px]">📱 线上渠道</div>
                                        <div>
                                          <div className="text-black leading-none text-[8px] px-[0px] py-[2px] mx-[0px] my-[2px]">淘宝/京东: 15% 佣金</div>
                                          <div className="text-black leading-none px-[0px] py-[2px] text-[8px]">抖音/快手: 20% 佣金</div>
                                          <div className="text-black leading-none px-[0px] py-[2px] text-[9px]">小红书: 18% 佣金</div>
                                        </div>
                                      </div>
                                      {/* 线下渠道 */}
                                      <div>
                                        <div className="text-black font-semibold leading-none text-[12px]">🏪 线下渠道</div>
                                        <div>
                                          <div className="text-black leading-none text-[8px] mx-[0px] my-[2px] px-[0px] py-[2px]">一级渠道: 30% 利润</div>
                                          <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">二级渠道: 20% 利润</div>
                                          <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">终端零售: 40% 利润</div>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                                {/* 利润行 */}
                                <tr className="bg-gradient-to-r from-green-50 to-emerald-50">
                                  <td className="px-1 py-px border-r border-green-100 w-10 text-[14px]">
                                    <span className="text-black font-semibold leading-none block">利润</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-black font-semibold leading-none block text-[14px]">¥{(product.costPrice * 0.95 - product.costPrice).toFixed(2)}</span>
                                    <div className="text-black leading-none text-[14px]">(-5%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-black font-semibold leading-none block text-[14px]">¥0</span>
                                    <div className="text-black leading-none text-[14px]">(0%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-black font-semibold leading-none block text-[14px]">¥{(product.price - product.costPrice).toFixed(2)}</span>
                                    <div className="text-black leading-none text-[14px]">({((product.price - product.costPrice) / product.price * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-black font-semibold leading-none block text-[14px]">¥{(product.marketPrice - product.costPrice).toFixed(2)}</span>
                                    <div className="text-black leading-none text-[14px]">({(((product.marketPrice - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100 w-32">
                                    <span className="text-black font-semibold leading-none block text-[14px]">¥{(product.price * 0.95 - product.costPrice).toFixed(2)}</span>
                                    <div className="text-black leading-none text-[14px]">({(((product.price * 0.95 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <div className="text-black font-semibold leading-none text-[14px]">¥{(product.price * 0.9 - product.costPrice).toFixed(2)}</div>
                                  </td>
                                  <td className="px-1 py-px text-[14px]">
                                    <div className="grid grid-cols-2 gap-px">
                                      <div className="text-black font-semibold leading-none">{(((product.price * 0.17 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
                                      <div className="text-black font-semibold leading-none">{(((product.price * 0.30 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* 8个评分维度 */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {/* 基础商品信息模块 */}
                        <div className="bg-blue-50 rounded p-1 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
                          <p className="text-[10px] font-semibold text-black mb-0.5">📦 基础商品信息</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.basicInfo, product, 'basicInfo', '基础')}
                            {renderScoreCell(product.scoreDetails.mainImages, product, 'mainImages', '主图')}
                            {renderScoreCell(product.scoreDetails.detailImages, product, 'detailImages', '详情')}
                            {renderScoreCell(product.scoreDetails.skuInfo, product, 'skuInfo', 'SKU')}
                          </div>
                        </div>

                        {/* 商品营销策略及定价 */}
                        <div className="bg-green-50 rounded p-1 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors">
                          <p className="text-[10px] font-semibold text-black mb-0.5">💰 商品营销策略及定价</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.pricingStrategy, product, 'pricingStrategy', '定价策略')}
                          </div>
                        </div>

                        {/* 营销推广素材模块 */}
                        <div className="bg-purple-50 rounded p-1 border border-purple-200 cursor-pointer hover:bg-purple-100 transition-colors">
                          <p className="text-[10px] font-semibold text-black mb-0.5">🎨 营销推广素材</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.momentsMaterial, product, 'momentsMaterial', '朋友圈')}
                            {renderScoreCell(product.scoreDetails.communityMaterial, product, 'communityMaterial', '社群')}
                            {renderScoreCell(product.scoreDetails.productVideo, product, 'productVideo', '视频')}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 && (
        <div className="px-6 pb-6">
          <div className="bg-white rounded-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无符合条件的产品</p>
          </div>
        </div>
      )}

      {/* 加入选品弹窗 */}
      {addToSelectionModal && selectedProductForSelection && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* 弹窗标题 */}
            <div className="sticky top-0 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-6 h-6" />
                <h2 className="text-xl">加入选品库</h2>
              </div>
              <button
                onClick={() => setAddToSelectionModal(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 弹窗内容 */}
            <div className="p-6 space-y-6">
              {/* 产品信息摘要 */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  产品信息
                </h3>
                <div className="flex gap-4">
                  {/* 产品图片 */}
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {selectedProductForSelection.image ? (
                      <ImageWithFallback
                        src={selectedProductForSelection.image}
                        alt={selectedProductForSelection.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-10 h-10 text-gray-400" />
                    )}
                  </div>
                  {/* 产品信息 */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 mb-2">{selectedProductForSelection.name}</h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">供应商: </span>
                        <span className="text-gray-900 font-medium">{selectedProductForSelection.supplier}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">分类: </span>
                        <span className="text-gray-900 font-medium">{selectedProductForSelection.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">成本价: </span>
                        <span className="text-blue-600 font-bold">¥{selectedProductForSelection.costPrice}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">建议售价: </span>
                        <span className="text-purple-600 font-bold">¥{selectedProductForSelection.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 选择选品库 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Store className="w-4 h-4" />
                    选择选品库
                  </label>
                  <button
                    onClick={() => addFolder(null)}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                    新建文件夹
                  </button>
                </div>
                
                {/* 文件夹树状选择器 */}
                <div className="border border-gray-300 rounded-lg p-3 max-h-[300px] overflow-y-auto bg-white">
                  <div className="space-y-1">
                    {renderFolderTree(libraryFolders)}
                  </div>
                </div>
                
                <p className="mt-1.5 text-xs text-gray-500">
                  选中的文件夹: <span className="font-medium text-green-600">
                    {findFolderName(libraryFolders, selectedLibrary) || '未选择'}
                  </span>
                </p>
              </div>

              {/* 设置我的售价 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  设置我的售价
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={mySellingPrice}
                    onChange={(e) => setMySellingPrice(e.target.value)}
                    placeholder="请输入您的售价"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pl-8"
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
                </div>
                {mySellingPrice && selectedProductForSelection && (
                  <div className="mt-2 flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">成本价:</span>
                      <span className="text-blue-600 font-bold">¥{selectedProductForSelection.costPrice}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">我的售价:</span>
                      <span className="text-purple-600 font-bold">¥{mySellingPrice}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">预计利润:</span>
                      <span className={`font-bold ${
                        parseFloat(mySellingPrice) > selectedProductForSelection.costPrice
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        ¥{(parseFloat(mySellingPrice) - selectedProductForSelection.costPrice).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">利润率:</span>
                      <span className={`font-bold ${
                        parseFloat(mySellingPrice) > selectedProductForSelection.costPrice
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        {(((parseFloat(mySellingPrice) - selectedProductForSelection.costPrice) / selectedProductForSelection.costPrice) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                )}
                <p className="mt-1.5 text-xs text-gray-500">建议售价: ¥{selectedProductForSelection.price} | 市场价: ¥{selectedProductForSelection.marketPrice}</p>
              </div>

              {/* 添加备注 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  添加备注（选填）
                </label>
                <textarea
                  value={productNote}
                  onChange={(e) => setProductNote(e.target.value)}
                  placeholder="添加关于这个产品的备注信息..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
                <p className="mt-1.5 text-xs text-gray-500">可以添加产品特点、营销建议等备注信息</p>
              </div>

              {/* 是否立即上架 */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoPublish}
                    onChange={(e) => setAutoPublish(e.target.checked)}
                    className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Store className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-gray-900">立即上架到我的店铺</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">勾选后，产品将自动发布到您的店铺并对外展示</p>
                  </div>
                </label>
              </div>
            </div>

            {/* 弹窗底部操作按钮 */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between rounded-b-2xl">
              <button
                onClick={() => setAddToSelectionModal(false)}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                取消
              </button>
              <button
                onClick={() => {
                  // 这里添加提交逻辑
                  console.log('加入选品库', {
                    product: selectedProductForSelection,
                    library: selectedLibrary,
                    sellingPrice: mySellingPrice,
                    note: productNote,
                    autoPublish,
                  });
                  setAddToSelectionModal(false);
                  // 显示成功提示
                  alert('已成功加入选品库！');
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all font-medium shadow-lg shadow-green-500/30 flex items-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                确认加入
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 新建文件夹弹窗 */}
      {newFolderModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            {/* 弹窗标题 */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-3">
                <FolderOpen className="w-6 h-6" />
                <h2 className="text-xl">新建文件夹</h2>
              </div>
              <button
                onClick={() => setNewFolderModal(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 弹窗内容 */}
            <div className="p-6 space-y-4">
              {/* 文件夹图标选择 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  选择图标
                </label>
                <div className="grid grid-cols-8 gap-2">
                  {['📁', '📂', '💼', '👥', '⭐', '🔥', '💄', '💊', '✨', '💅', '🎯', '🎁', '🏆', '💎', '🌟', '⚡'].map(icon => (
                    <button
                      key={icon}
                      onClick={() => setNewFolderIcon(icon)}
                      className={`text-2xl p-2 rounded-lg border-2 transition-all hover:scale-110 ${
                        newFolderIcon === icon
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* 文件夹名称输入 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  文件夹名称
                </label>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="请输入文件夹名称"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') createFolder();
                  }}
                />
              </div>

              {/* 父文件夹提示 */}
              {newFolderParentId && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-700">
                    将创建在: <span className="font-semibold">
                      {libraryFolders.find(f => f.id === newFolderParentId)?.name || '根目录'}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* 弹窗底部操作按钮 */}
            <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-2 rounded-b-2xl">
              <button
                onClick={() => setNewFolderModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={createFolder}
                disabled={!newFolderName.trim()}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                创建
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}