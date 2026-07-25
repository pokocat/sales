import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { ArrowLeft, Sparkles, Download, Image as ImageIcon, Grid3x3 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface AIMaterialMakerProps {
  onBack: () => void;
}

export function AIMaterialMaker({ onBack }: AIMaterialMakerProps) {
  const [generating, setGenerating] = useState(false);

  const templates = [
    {
      id: 'product-poster',
      name: '产品推广海报',
      preview: 'https://via.placeholder.com/300x400/4F46E5/FFFFFF?text=Product+Poster',
      category: 'product',
    },
    {
      id: 'wechat-moment',
      name: '朋友圈配图',
      preview: 'https://via.placeholder.com/300x300/10B981/FFFFFF?text=WeChat+Moment',
      category: 'social',
    },
    {
      id: 'recruitment-poster',
      name: '代理招募海报',
      preview: 'https://via.placeholder.com/300x400/F59E0B/FFFFFF?text=Recruitment',
      category: 'recruitment',
    },
    {
      id: 'promotion-banner',
      name: '促销活动横幅',
      preview: 'https://via.placeholder.com/400x200/EF4444/FFFFFF?text=Promotion+Banner',
      category: 'promotion',
    },
    {
      id: 'product-detail',
      name: '产品详情图',
      preview: 'https://via.placeholder.com/300x500/8B5CF6/FFFFFF?text=Product+Detail',
      category: 'product',
    },
    {
      id: 'story-template',
      name: '故事模板',
      preview: 'https://via.placeholder.com/300x400/EC4899/FFFFFF?text=Story+Template',
      category: 'social',
    },
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>
        <div>
          <h2>AI素材制作器</h2>
          <p className="text-gray-600 mt-1">一键生成各类营销素材</p>
        </div>
      </div>

      <Tabs defaultValue="create">
        <TabsList>
          <TabsTrigger value="create">创建素材</TabsTrigger>
          <TabsTrigger value="templates">模板库</TabsTrigger>
          <TabsTrigger value="history">历史记录</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>素材配置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="materialType">素材类型</Label>
                  <Select defaultValue="product-poster">
                    <SelectTrigger>
                      <SelectValue placeholder="选择素材类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product-poster">产品海报</SelectItem>
                      <SelectItem value="wechat-moment">朋友圈配图</SelectItem>
                      <SelectItem value="recruitment">代理招募海报</SelectItem>
                      <SelectItem value="promotion">促销活动海报</SelectItem>
                      <SelectItem value="story">品牌故事图</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="style">设计风格</Label>
                  <Select defaultValue="modern">
                    <SelectTrigger>
                      <SelectValue placeholder="选择设计风格" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">现代简约</SelectItem>
                      <SelectItem value="business">商务专业</SelectItem>
                      <SelectItem value="fresh">清新自然</SelectItem>
                      <SelectItem value="luxury">高端奢华</SelectItem>
                      <SelectItem value="cute">可爱活泼</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mainColor">主色调</Label>
                  <div className="flex gap-2">
                    <Input type="color" defaultValue="#4F46E5" className="w-20" />
                    <Input placeholder="#4F46E5" defaultValue="#4F46E5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">主标题</Label>
                  <Input
                    id="title"
                    placeholder="例如：双11狂欢特惠"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subtitle">副标题</Label>
                  <Input
                    id="subtitle"
                    placeholder="例如：全场5折起"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">描述文字</Label>
                  <Input
                    id="description"
                    placeholder="例如：限时3天，抢完即止"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productImage">产品图片</Label>
                  <Button variant="outline" className="w-full">
                    <ImageIcon className="w-4 h-4 mr-2" />
                    上传图片
                  </Button>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="w-full"
                >
                  {generating ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      AI生成中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      生成素材
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>预览效果</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    下载
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 flex items-center justify-center min-h-[500px]">
                  <div className="text-center text-gray-500">
                    <Grid3x3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>填写左侧信息并点击生成</p>
                    <p className="text-sm mt-2">AI将为您设计专业的营销素材</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI生成的素材变体</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer hover:ring-2 ring-blue-500 transition-all"
                  >
                    <span className="text-gray-400">变体 {i}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>精选模板</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-2 relative">
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          使用模板
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-center">{template.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>最近生成</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="aspect-square bg-gray-100 rounded-lg mb-2 relative">
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                          <Button variant="secondary" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 text-center">
                      2025-11-{12 - i}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
