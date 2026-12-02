import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Sparkles, Brain } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { AIProductUpload } from './AIProductUpload';
import { AISmartProductUpload } from './AISmartProductUpload';
import { UnifiedAIProductUpload } from './UnifiedAIProductUpload';

interface Product {
  id: string;
  name: string;
  category: string;
  sku: string;
  price: string;
  stock: number;
  sold: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export function ProductList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAIUpload, setShowAIUpload] = useState(false);

  const products: Product[] = [
    {
      id: 'P001',
      name: '30天短视频运营实战课程',
      category: '知识付费',
      sku: 'SKU-KN-001',
      price: '¥399',
      stock: 9999,
      sold: 3240,
      status: 'in-stock',
    },
    {
      id: 'P002',
      name: '深海鱼油软胶囊 Omega-3',
      category: '大健康',
      sku: 'SKU-HE-002',
      price: '¥299',
      stock: 1250,
      sold: 4560,
      status: 'in-stock',
    },
    {
      id: 'P003',
      name: '【淘宝联盟】居家收纳神器',
      category: 'CPS产品',
      sku: 'SKU-CPS-003',
      price: '¥39.9',
      stock: 9999,
      sold: 12340,
      status: 'in-stock',
    },
    {
      id: 'P004',
      name: 'Python编程零基础入门课',
      category: '知识付费',
      sku: 'SKU-KN-004',
      price: '¥299',
      stock: 9999,
      sold: 1890,
      status: 'in-stock',
    },
    {
      id: 'P005',
      name: '进口维生素C咀嚼片',
      category: '大健康',
      sku: 'SKU-HE-005',
      price: '¥199',
      stock: 560,
      sold: 2340,
      status: 'in-stock',
    },
    {
      id: 'P006',
      name: '【京东联盟】蓝牙耳机',
      category: 'CPS产品',
      sku: 'SKU-CPS-006',
      price: '¥89',
      stock: 9999,
      sold: 8920,
      status: 'in-stock',
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'in-stock':
        return <Badge className="bg-green-100 text-green-700">充足</Badge>;
      case 'low-stock':
        return <Badge className="bg-yellow-100 text-yellow-700">偏低</Badge>;
      case 'out-of-stock':
        return <Badge className="bg-red-100 text-red-700">缺货</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>产品管理</h2>
          <p className="text-gray-600 mt-1">管理产品库存和价格</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={() => setShowAIUpload(true)}
          >
            <Sparkles className="w-4 h-4" />
            AI智能上货
          </Button>
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            添加产品
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">总产品数</p>
            <h3 className="mt-2">89</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">库存总值</p>
            <h3 className="mt-2">¥4.5M</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">低库存预警</p>
            <h3 className="mt-2 text-yellow-600">12</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">缺货产品</p>
            <h3 className="mt-2 text-red-600">3</h3>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="搜索产品名称、SKU或分类..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-gray-600">产品编号</th>
                  <th className="text-left py-3 px-4 text-gray-600">产品名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">分类</th>
                  <th className="text-left py-3 px-4 text-gray-600">SKU</th>
                  <th className="text-left py-3 px-4 text-gray-600">价格</th>
                  <th className="text-left py-3 px-4 text-gray-600">库存</th>
                  <th className="text-left py-3 px-4 text-gray-600">已售</th>
                  <th className="text-left py-3 px-4 text-gray-600">状态</th>
                  <th className="text-left py-3 px-4 text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{product.id}</td>
                    <td className="py-3 px-4">{product.name}</td>
                    <td className="py-3 px-4">{product.category}</td>
                    <td className="py-3 px-4 text-gray-600">{product.sku}</td>
                    <td className="py-3 px-4">{product.price}</td>
                    <td className="py-3 px-4">
                      <span
                        className={
                          product.stock === 0
                            ? 'text-red-600'
                            : product.stock < 30
                            ? 'text-yellow-600'
                            : ''
                        }
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{product.sold}</td>
                    <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              未找到匹配的产品
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAIUpload} onOpenChange={setShowAIUpload}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI智能上货系统 - 多模型融合
            </DialogTitle>
            <DialogDescription>
              整合GPT-4、Claude、通义千问等顶级AI模型，支持知识付费、大健康、CPS三大品类全流程智能优化
            </DialogDescription>
          </DialogHeader>
          <UnifiedAIProductUpload />
        </DialogContent>
      </Dialog>
    </div>
  );
}