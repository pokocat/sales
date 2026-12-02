import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Upload, 
  Sparkles, 
  Download, 
  Image as ImageIcon,
  Check,
  X,
  RefreshCw
} from 'lucide-react';
import { Progress } from './ui/progress';

export function AIImageProcessor() {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleProcess = () => {
    setProcessing(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const sampleImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop',
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI图片智能处理</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label>处理模式</Label>
                <Select defaultValue="auto">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">智能模式（推荐）</SelectItem>
                    <SelectItem value="cutout">抠图模式</SelectItem>
                    <SelectItem value="background">背景替换</SelectItem>
                    <SelectItem value="enhance">图片增强</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>背景颜色</Label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {['#FFFFFF', '#F5F5F5', '#E8F4F8', '#FFF9E6', '#FFE8E8'].map((color) => (
                    <button
                      key={color}
                      className="w-12 h-12 rounded-lg border-2 border-gray-300 hover:border-blue-500 transition-colors"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex gap-2 mt-2">
                  <Input type="color" defaultValue="#FFFFFF" className="w-20" />
                  <Input placeholder="自定义颜色" defaultValue="#FFFFFF" />
                </div>
              </div>

              <div>
                <Label>图片尺寸</Label>
                <Select defaultValue="800x800">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="800x800">800×800 (正方形)</SelectItem>
                    <SelectItem value="1000x1000">1000×1000 (正方形)</SelectItem>
                    <SelectItem value="1200x1200">1200×1200 (正方形)</SelectItem>
                    <SelectItem value="800x1200">800×1200 (竖版)</SelectItem>
                    <SelectItem value="1200x800">1200×800 (横版)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>产品位置</Label>
                <Select defaultValue="center">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="center">居中</SelectItem>
                    <SelectItem value="top">靠上</SelectItem>
                    <SelectItem value="bottom">靠下</SelectItem>
                    <SelectItem value="left">靠左</SelectItem>
                    <SelectItem value="right">靠右</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>产品大小（占比）</Label>
                <div className="flex items-center gap-4 mt-2">
                  <input
                    type="range"
                    min="50"
                    max="95"
                    defaultValue="80"
                    className="flex-1"
                  />
                  <span className="text-sm text-gray-600">80%</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="add-shadow" defaultChecked />
                <Label htmlFor="add-shadow" className="cursor-pointer">
                  添加产品阴影
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="auto-enhance" defaultChecked />
                <Label htmlFor="auto-enhance" className="cursor-pointer">
                  自动增强画质
                </Label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-2">拖拽图片到此处或点击上传</p>
                <p className="text-sm text-gray-500">支持 JPG、PNG、WEBP 格式</p>
                <p className="text-sm text-gray-500">支持批量上传，最多100张</p>
                <Button className="mt-4" variant="outline">
                  选择文件
                </Button>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="text-blue-900 mb-2">💡 处理建议</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 建议上传高清原图，AI处理效果更好</li>
                  <li>• 产品主体清晰，避免过多背景干扰</li>
                  <li>• 批量处理时保持产品类型一致</li>
                  <li>• 处理完成后可手动微调不满意的图片</li>
                </ul>
              </div>
            </div>
          </div>

          {processing && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>AI处理中...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          <div className="flex gap-2">
            <Button 
              onClick={handleProcess} 
              disabled={processing}
              className="flex-1"
            >
              {processing ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  处理中...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  开始AI处理
                </>
              )}
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              批量下载
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>处理效果预览</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sampleImages.map((img, index) => (
              <div key={index} className="space-y-2">
                <div className="relative group">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600">
                      <Check className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">图片 {index + 1}</span>
                  <span className="text-green-600">✓ 已处理</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>批量处理记录</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2025-11-12 14:30', count: 24, status: 'completed' },
              { date: '2025-11-11 16:20', count: 18, status: 'completed' },
              { date: '2025-11-10 10:15', count: 32, status: 'completed' },
            ].map((record, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <ImageIcon className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm">{record.date}</p>
                    <p className="text-xs text-gray-600">处理 {record.count} 张图片</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                    已完成
                  </span>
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
    </div>
  );
}
