import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import {
  Search,
  Sparkles,
  Filter,
  BookOpen,
  Heart,
  Share2,
  Plus,
  TrendingUp,
} from 'lucide-react';

export function MiniProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAIUpload, setShowAIUpload] = useState(false);

  const categories = [
    { id: 'all', label: '全部', icon: '📦' },
    { id: 'knowledge', label: '知识付费', icon: '📚' },
    { id: 'health', label: '大健康', icon: '❤️' },
    { id: 'cps', label: 'CPS', icon: '💰' },
  ];

  const products = [
    {
      id: 1,
      name: '30天短视频运营实战课程',
      category: 'knowledge',
      price: '¥399',
      sales: 3240,
      stock: 9999,
      commission: '50%',
      tag: '热销',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200',
    },
    {
      id: 2,
      name: '深海鱼油软胶囊 Omega-3',
      category: 'health',
      price: '¥299',
      sales: 4560,
      stock: 1250,
      commission: '35%',
      tag: '推荐',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200',
    },
    {
      id: 3,
      name: '【淘宝联盟】居家收纳神器',
      category: 'cps',
      price: '¥39.9',
      sales: 12340,
      stock: 9999,
      commission: '40%',
      tag: '高佣',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200',
    },
    {
      id: 4,
      name: 'Python编程零基础入门课',
      category: 'knowledge',
      price: '¥299',
      sales: 1890,
      stock: 9999,
      commission: '50%',
      tag: '新品',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=200',
    },
    {
      id: 5,
      name: '进口维生素C咀嚼片',
      category: 'health',
      price: '¥199',
      sales: 2340,
      stock: 560,
      commission: '35%',
      tag: '热销',
      image: 'https://images.unsplash.com/photo-1550572017-4814c93e4045?w=200',
    },
    {
      id: 6,
      name: '【京东联盟】蓝牙耳机',
      category: 'cps',
      price: '¥89',
      sales: 8920,
      stock: 9999,
      commission: '30%',
      tag: '推荐',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      (activeCategory === 'all' || product.category === activeCategory) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部搜索栏 */}
      <div className="bg-white px-4 py-3 pt-safe sticky top-0 z-10 border-b">
        <div className="flex items-center gap-2 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="搜索商品..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-9 text-sm"
            />
          </div>
          <button className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* 分类标签 */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI上货横幅 */}
      <div className="px-4 py-3">
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4" />
                  <h3 className="text-sm">AI智能上货</h3>
                </div>
                <p className="text-xs opacity-90">10分钟完成专业上架</p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setShowAIUpload(true)}
              >
                立即使用
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 商品列表 */}
      <div className="px-4 pb-4 space-y-3">
        {filteredProducts.map((product) => (
          <Card key={product.id}>
            <CardContent className="p-3">
              <div className="flex gap-3">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                  {product.tag && (
                    <Badge className="absolute top-1 left-1 text-xs px-1.5 py-0 bg-red-500">
                      {product.tag}
                    </Badge>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm mb-1 line-clamp-2">{product.name}</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-red-600">{product.price}</span>
                    <Badge variant="outline" className="text-xs">
                      佣金{product.commission}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>已售{product.sales}</span>
                    <span>库存{product.stock}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 h-7 text-xs">
                      分享推广
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      编辑
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI上货弹窗 */}
      <Dialog open={showAIUpload} onOpenChange={setShowAIUpload}>
        <DialogContent className="max-w-[95vw] max-h-[85vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI智能上货
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <div className="grid grid-cols-3 gap-3">
              <button className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-xs text-blue-900 mb-1">知识付费</p>
                <p className="text-xs text-blue-600">佣金50%+</p>
              </button>
              <button className="p-4 bg-red-50 rounded-lg border border-red-200">
                <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-xs text-red-900 mb-1">大健康</p>
                <p className="text-xs text-red-600">高复购率</p>
              </button>
              <button className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <Share2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-xs text-purple-900 mb-1">CPS联盟</p>
                <p className="text-xs text-purple-600">零库存</p>
              </button>
            </div>

            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-4">
                <h4 className="text-sm mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  AI功能
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-white rounded">✓ 标题优化</div>
                  <div className="p-2 bg-white rounded">✓ 智能定价</div>
                  <div className="p-2 bg-white rounded">✓ 文案生成</div>
                  <div className="p-2 bg-white rounded">✓ 渠道匹配</div>
                </div>
              </CardContent>
            </Card>

            <Button className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              开始上货
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 悬浮按钮 */}
      <button
        onClick={() => setShowAIUpload(true)}
        className="fixed right-4 bottom-20 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg flex items-center justify-center text-white z-40"
      >
        <Sparkles className="w-6 h-6" />
      </button>
    </div>
  );
}
