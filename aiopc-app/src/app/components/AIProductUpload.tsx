import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AIImageProcessor } from './AIImageProcessor';
import { AIVideoGenerator } from './AIVideoGenerator';
import { ProductKnowledgeBase } from './ProductKnowledgeBase';
import { AISocialBot } from './AISocialBot';
import { 
  Image, 
  Video, 
  BookOpen, 
  Bot,
  Sparkles 
} from 'lucide-react';

interface AIProductUploadProps {
  onClose: () => void;
}

export function AIProductUpload({ onClose }: AIProductUploadProps) {
  const [activeTab, setActiveTab] = useState('image');

  const features = [
    {
      id: 'image',
      title: 'AI图片处理',
      icon: Image,
      description: '批量抠图、统一背景、规格标准化',
      color: 'text-blue-600',
    },
    {
      id: 'video',
      title: 'AI视频生成',
      icon: Video,
      description: '自动生成产品介绍短视频',
      color: 'text-purple-600',
    },
    {
      id: 'knowledge',
      title: '产品知识库',
      icon: BookOpen,
      description: '上传资料包建立智能知识库',
      color: 'text-green-600',
    },
    {
      id: 'bot',
      title: '社群种草机器人',
      icon: Bot,
      description: '基于知识库自动种草推广',
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-blue-900 mb-1">AI智能上货助手</h3>
            <p className="text-sm text-blue-700">
              从图片处理、视频生成到知识库建设和社群推广，AI全流程助力商品运营
            </p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <TabsTrigger key={feature.id} value={feature.id} className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${feature.color}`} />
                <span className="hidden sm:inline">{feature.title}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="image" className="mt-4">
          <AIImageProcessor />
        </TabsContent>

        <TabsContent value="video" className="mt-4">
          <AIVideoGenerator />
        </TabsContent>

        <TabsContent value="knowledge" className="mt-4">
          <ProductKnowledgeBase />
        </TabsContent>

        <TabsContent value="bot" className="mt-4">
          <AISocialBot />
        </TabsContent>
      </Tabs>
    </div>
  );
}
