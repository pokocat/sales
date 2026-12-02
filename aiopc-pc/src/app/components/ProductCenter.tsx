import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Search, 
  Package, 
  Truck,
  DollarSign,
  Globe,
  BookOpen,
  Plus,
  Check
} from 'lucide-react';

export function ProductCenter() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const productTypes = [
    {
      id: 'cloud-warehouse',
      name: '云仓囤货',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: '平台统一采购，云仓统一发货',
      count: 1256,
    },
    {
      id: 'dropship',
      name: '一件代发',
      icon: Truck,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: '无需囤货，厂家直接发货',
      count: 2834,
    },
    {
      id: 'cps',
      name: 'CPS联盟',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: '推广佣金，成交分成',
      count: 5678,
    },
    {
      id: 'cross-border',
      name: '跨境产品',
      icon: Globe,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      description: '海外直邮，进口商品',
      count: 892,
    },
    {
      id: 'knowledge',
      name: '知识付费',
      icon: BookOpen,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
      description: '课程、资料、服务',
      count: 456,
    },
    {
      id: 'medicine',
      name: '医药产品',
      icon: Plus,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      description: '需要资质认证',
      count: 234,
    },
  ];

  const products = [
    {
      id: 'P001',
      name: '高端商务笔记本电脑',
      category: '电子产品',
      type: 'cloud-warehouse',
      price: '¥8,999',
      commission: '15%',
      stock: 1250,
      sales: 4560,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200',
    },
    {
      id: 'P002',
      name: '无线蓝牙耳机',
      category: '配件',
      type: 'dropship',
      price: '¥299',
      commission: '20%',
      stock: 9999,
      sales: 12340,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
    },
    {
      id: 'P003',
      name: 'Python编程入门课程',
      category: '编程',
      type: 'knowledge',
      price: '¥199',
      commission: '50%',
      stock: 9999,
      sales: 2340,
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=200',
    },
    {
      id: 'P004',
      name: '日本进口维生素',
      category: '保健品',
      type: 'cross-border',
      price: '¥299',
      commission: '25%',
      stock: 560,
      sales: 890,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200',
    },
    {
      id: 'P005',
      name: '淘宝联盟精选商品',
      category: '生活用品',
      type: 'cps',
      price: '¥0',
      commission: '8%',
      stock: 9999,
      sales: 45670,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200',
    },
  ];

  const toggleProduct = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const getTypeInfo = (typeId: string) => {
    return productTypes.find((t) => t.id === typeId);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {productTypes.map((type) => {
          const Icon = type.icon;
          return (
            <Card key={type.id} className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4 text-center">
                <div className={`${type.bgColor} ${type.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-sm mb-1">{type.name}</h4>
                <p className="text-xs text-gray-600 mb-2">{type.description}</p>
                <p className="text-xs text-gray-500">{type.count} 个商品</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="all">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">全部商品</TabsTrigger>
            <TabsTrigger value="selected">已选商品 ({selectedProducts.length})</TabsTrigger>
            <TabsTrigger value="templates">选品模板</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="搜索商品..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-64"
              />
            </div>
          </div>
        </div>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => {
              const typeInfo = getTypeInfo(product.type);
              const isSelected = selectedProducts.includes(product.id);
              
              return (
                <Card
                  key={product.id}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-blue-500' : 'hover:shadow-lg'
                  }`}
                  onClick={() => toggleProduct(product.id)}
                >
                  <CardContent className="p-4">
                    <div className="relative mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}
                      {typeInfo && (
                        <div className={`absolute top-2 left-2 ${typeInfo.bgColor} ${typeInfo.color} px-2 py-1 rounded text-xs flex items-center gap-1`}>
                          {<typeInfo.icon className="w-3 h-3" />}
                          {typeInfo.name}
                        </div>
                      )}
                    </div>
                    <h4 className="mb-2 line-clamp-2">{product.name}</h4>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-lg text-red-600">{product.price}</span>
                      <Badge variant="outline">佣金 {product.commission}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>库存: {product.stock}</span>
                      <span>销量: {product.sales}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="selected">
          {selectedProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>还没有选择商品</p>
              <p className="text-sm mt-2">点击"全部商品"标签开始选品</p>
            </div>
          ) : (
            <div className="space-y-3">
              {products
                .filter((p) => selectedProducts.includes(p.id))
                .map((product) => {
                  const typeInfo = getTypeInfo(product.type);
                  return (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="mb-1">{product.name}</h4>
                        <div className="flex items-center gap-2 mb-1">
                          {typeInfo && (
                            <Badge className={`${typeInfo.bgColor} ${typeInfo.color}`}>
                              {typeInfo.name}
                            </Badge>
                          )}
                          <span className="text-sm text-gray-600">{product.category}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-red-600">{product.price}</span>
                          <span className="text-gray-600">佣金 {product.commission}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleProduct(product.id)}
                      >
                        移除
                      </Button>
                    </div>
                  );
                })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="templates">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: '电子产品精选',
                description: '笔记本、手机、配件等热销商品',
                count: 45,
                types: ['云仓囤货', '一件代发'],
              },
              {
                name: '知识付费套餐',
                description: '编程、设计、营销等课程',
                count: 28,
                types: ['知识付费'],
              },
              {
                name: '跨境爆款组合',
                description: '日韩美妆、保健品、母婴用品',
                count: 56,
                types: ['跨境产品'],
              },
              {
                name: 'CPS高佣金商品',
                description: '淘宝、京东、拼多多联盟精选',
                count: 128,
                types: ['CPS联盟'],
              },
            ].map((template, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h4 className="mb-2">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600">{template.count} 个商品</span>
                    <div className="flex gap-1">
                      {template.types.map((type, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full" size="sm">
                    使用模板
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
