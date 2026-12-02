import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Video, 
  Sparkles, 
  Download, 
  Play,
  Upload,
  Music,
  MessageSquare
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function AIVideoGenerator() {
  const [generating, setGenerating] = useState(false);

  const videoTemplates = [
    {
      id: 'product-intro',
      name: '产品介绍',
      duration: '15秒',
      style: '专业商务',
      preview: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop',
    },
    {
      id: 'unboxing',
      name: '开箱展示',
      duration: '30秒',
      style: '活力时尚',
      preview: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400&h=300&fit=crop',
    },
    {
      id: 'feature-highlight',
      name: '功能亮点',
      duration: '20秒',
      style: '科技感',
      preview: 'https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=400&h=300&fit=crop',
    },
    {
      id: 'comparison',
      name: '对比评测',
      duration: '25秒',
      style: '专业严谨',
      preview: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop',
    },
    {
      id: 'lifestyle',
      name: '生活场景',
      duration: '30秒',
      style: '温馨自然',
      preview: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop',
    },
    {
      id: 'promotion',
      name: '促销活动',
      duration: '15秒',
      style: '热情洋溢',
      preview: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
    },
  ];

  const voiceOptions = [
    { value: 'female-1', label: '女声 - 甜美温柔' },
    { value: 'female-2', label: '女声 - 专业大气' },
    { value: 'male-1', label: '男声 - 磁性沉稳' },
    { value: 'male-2', label: '男声 - 活力青春' },
  ];

  const musicOptions = [
    { value: 'upbeat', label: '轻快愉悦' },
    { value: 'corporate', label: '商务专业' },
    { value: 'tech', label: '科技未来' },
    { value: 'calm', label: '平静舒缓' },
    { value: 'energetic', label: '动感活力' },
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="create">
        <TabsList>
          <TabsTrigger value="create">创建视频</TabsTrigger>
          <TabsTrigger value="templates">模板库</TabsTrigger>
          <TabsTrigger value="history">历史记录</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>视频配置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>视频模板</Label>
                  <Select defaultValue="product-intro">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {videoTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name} ({template.duration})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>视频时长</Label>
                  <Select defaultValue="15">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15秒（抖音/快手）</SelectItem>
                      <SelectItem value="30">30秒（视频号）</SelectItem>
                      <SelectItem value="60">60秒（小红书）</SelectItem>
                      <SelectItem value="custom">自定义时长</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>视频比例</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <button className="px-3 py-2 border rounded hover:border-blue-500 bg-blue-50 border-blue-500">
                      9:16
                      <div className="text-xs text-gray-600">竖版</div>
                    </button>
                    <button className="px-3 py-2 border rounded hover:border-blue-500">
                      1:1
                      <div className="text-xs text-gray-600">方形</div>
                    </button>
                    <button className="px-3 py-2 border rounded hover:border-blue-500">
                      16:9
                      <div className="text-xs text-gray-600">横版</div>
                    </button>
                  </div>
                </div>

                <div>
                  <Label>产品图片/视频</Label>
                  <div className="mt-2 border-2 border-dashed rounded-lg p-4 text-center hover:border-blue-500 cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">上传产品素材</p>
                    <p className="text-xs text-gray-500 mt-1">支持图片/视频</p>
                  </div>
                </div>

                <div>
                  <Label>视频文案</Label>
                  <Textarea
                    className="mt-2"
                    rows={4}
                    placeholder="输入产品介绍文案，AI将自动配音&#10;例如：这款高端商务笔记本，超轻薄设计，仅1.2kg，搭载最新处理器，性能强劲..."
                  />
                  <Button variant="outline" size="sm" className="mt-2 w-full">
                    <Sparkles className="w-4 h-4 mr-2" />
                    AI生成文案
                  </Button>
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    AI配音
                  </Label>
                  <Select defaultValue="female-1">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {voiceOptions.map((voice) => (
                        <SelectItem key={voice.value} value={voice.value}>
                          {voice.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <Music className="w-4 h-4" />
                    背景音乐
                  </Label>
                  <Select defaultValue="upbeat">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {musicOptions.map((music) => (
                        <SelectItem key={music.value} value={music.value}>
                          {music.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="add-subtitle" defaultChecked />
                  <Label htmlFor="add-subtitle" className="cursor-pointer">
                    自动添加字幕
                  </Label>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="add-watermark" />
                  <Label htmlFor="add-watermark" className="cursor-pointer">
                    添加品牌水印
                  </Label>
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
                      生成视频
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>视频预览</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[9/16] max-w-sm mx-auto bg-gray-900 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Video className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                      <p className="text-gray-400">配置参数后生成预览</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 justify-center">
                  <Button variant="outline">
                    <Play className="w-4 h-4 mr-2" />
                    预览
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    下载
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI生成的视频变体</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="aspect-[9/16] bg-gray-900 rounded-lg relative group cursor-pointer overflow-hidden">
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <p className="text-sm text-center text-gray-600">变体 {i}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>视频模板库</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {videoTemplates.map((template) => (
                  <div key={template.id} className="group cursor-pointer">
                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative mb-2">
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <Button
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          使用模板
                        </Button>
                      </div>
                      <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                        {template.duration}
                      </div>
                    </div>
                    <h4 className="text-sm">{template.name}</h4>
                    <p className="text-xs text-gray-600">{template.style}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>生成历史</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: '高端笔记本产品介绍', date: '2025-11-12 14:30', duration: '15秒' },
                  { name: '无线耳机功能展示', date: '2025-11-11 16:20', duration: '30秒' },
                  { name: '智能手表开箱视频', date: '2025-11-10 10:15', duration: '20秒' },
                ].map((video, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-16 bg-gray-900 rounded overflow-hidden flex-shrink-0">
                        <div className="w-full h-full flex items-center justify-center">
                          <Video className="w-6 h-6 text-gray-600" />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm">{video.name}</p>
                        <p className="text-xs text-gray-600">
                          {video.date} · {video.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Play className="w-3 h-3 mr-1" />
                        播放
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-3 h-3 mr-1" />
                        下载
                      </Button>
                    </div>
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
