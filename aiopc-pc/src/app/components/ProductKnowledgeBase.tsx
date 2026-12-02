import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { 
  Upload, 
  FileText, 
  Image as ImageIcon, 
  Video,
  File,
  Check,
  Sparkles,
  Search,
  Download
} from 'lucide-react';
import { Progress } from './ui/progress';

export function ProductKnowledgeBase() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setUploading(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  const knowledgeBases = [
    {
      id: 1,
      name: '高端商务笔记本电脑',
      files: 24,
      qas: 156,
      lastUpdate: '2025-11-12',
      status: 'active',
    },
    {
      id: 2,
      name: '无线蓝牙耳机系列',
      files: 18,
      qas: 98,
      lastUpdate: '2025-11-11',
      status: 'active',
    },
    {
      id: 3,
      name: '智能手表产品线',
      files: 15,
      qas: 76,
      lastUpdate: '2025-11-10',
      status: 'active',
    },
  ];

  const fileTypes = [
    { type: 'pdf', label: 'PDF文档', icon: FileText, count: 45, color: 'text-red-600' },
    { type: 'image', label: '产品图片', icon: ImageIcon, count: 128, color: 'text-blue-600' },
    { type: 'video', label: '视频素材', icon: Video, count: 23, color: 'text-purple-600' },
    { type: 'doc', label: '其他文档', icon: File, count: 32, color: 'text-green-600' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>上传产品资料包</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer">
            <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-gray-900 mb-2">拖拽文件到此处或点击上传</h3>
            <p className="text-sm text-gray-600 mb-4">
              支持产品说明书、参数表、图片、视频等各类文件
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">PDF</span>
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">Word</span>
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">Excel</span>
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">JPG/PNG</span>
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">MP4</span>
              <span className="text-xs px-2 py-1 bg-gray-100 rounded">TXT</span>
            </div>
            <Button>选择文件</Button>
          </div>

          {uploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>正在上传并建立知识库...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
              <p className="text-xs text-gray-600">
                AI正在分析文件内容，提取产品信息...
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {fileTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div key={type.type} className="p-4 bg-gray-50 rounded-lg text-center">
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${type.color}`} />
                  <p className="text-sm text-gray-900">{type.label}</p>
                  <p className="text-xs text-gray-600 mt-1">{type.count} 个文件</p>
                </div>
              );
            })}
          </div>

          <Button onClick={handleUpload} className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            开始AI分析并建立知识库
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI自动提取的产品信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="text-blue-900 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  基本信息
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">产品名称：</span>
                    <span>高端商务笔记本电脑</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">型号：</span>
                    <span>NB-PRO-2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">品牌：</span>
                    <span>TechPro</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">分类：</span>
                    <span>电子产品</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="text-green-900 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  核心卖点
                </h4>
                <ul className="space-y-1 text-sm text-green-800">
                  <li>• 超轻薄设计，仅1.2kg</li>
                  <li>• 18小时超长续航</li>
                  <li>• 2.8K OLED屏幕</li>
                  <li>• 第12代英特尔酷睿处理器</li>
                  <li>• 企业级安全芯片</li>
                </ul>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="text-purple-900 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  技术参数
                </h4>
                <div className="space-y-1 text-sm text-purple-800">
                  <div>• 处理器：Intel Core i7-12700H</div>
                  <div>• 内存：16GB LPDDR5</div>
                  <div>• 存储：512GB NVMe SSD</div>
                  <div>• 显卡：Intel Iris Xe</div>
                  <div>• 重量：1.2kg</div>
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="text-orange-900 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  适用场景
                </h4>
                <ul className="space-y-1 text-sm text-orange-800">
                  <li>• 商务办公</li>
                  <li>• 移动办公</li>
                  <li>• 内容创作</li>
                  <li>• 视频会议</li>
                  <li>• 数据分析</li>
                </ul>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="mb-3">AI生成的常见问答（共156条）</h4>
              <div className="space-y-3">
                {[
                  { q: '这款笔记本的续航时间是多久？', a: '在正常办公使用情况下，续航时间可达18小时。' },
                  { q: '支持扩展内存吗？', a: '内存为板载设计，不支持后期扩展，建议根据需求选择合适配置。' },
                  { q: '适合设计师使用吗？', a: '适合，2.8K OLED屏幕色彩准确度高，支持100% DCI-P3色域。' },
                ].map((qa, index) => (
                  <div key={index} className="p-3 bg-white rounded border">
                    <p className="text-sm mb-2">
                      <strong className="text-blue-600">Q: </strong>
                      {qa.q}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong className="text-green-600">A: </strong>
                      {qa.a}
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-3">
                查看全部 156 条问答
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>已建立的产品知识库</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="搜索知识库..." className="pl-9 w-64" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {knowledgeBases.map((kb) => (
              <div
                key={kb.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="mb-1">{kb.name}</h4>
                    <p className="text-sm text-gray-600">
                      {kb.files} 个文件 · {kb.qas} 条问答 · 更新于 {kb.lastUpdate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                    已激活
                  </span>
                  <Button size="sm" variant="outline">
                    查看详情
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="w-3 h-3 mr-1" />
                    导出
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
