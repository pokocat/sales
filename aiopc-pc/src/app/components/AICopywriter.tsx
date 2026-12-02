import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { ArrowLeft, Sparkles, Copy, Download, RefreshCw } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface AICopywriterProps {
  onBack: () => void;
}

export function AICopywriter({ onBack }: AICopywriterProps) {
  const [generating, setGenerating] = useState(false);
  const [productName, setProductName] = useState('');
  const [productFeatures, setProductFeatures] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');

  const copyTypes = [
    { value: 'product', label: '产品描述文案' },
    { value: 'seeding', label: '种草推荐文案' },
    { value: 'recruitment', label: '渠道招募文案' },
    { value: 'promotion', label: '促销活动文案' },
    { value: 'email', label: '营销邮件文案' },
  ];

  const tones = [
    { value: 'professional', label: '专业严谨' },
    { value: 'friendly', label: '亲切友好' },
    { value: 'enthusiastic', label: '热情洋溢' },
    { value: 'luxurious', label: '高端奢华' },
  ];

  const examples = {
    product: `产品名称：高端商务笔记本电脑

【产品亮点】
✨ 极致轻薄，仅1.2kg，商务出行无负担
🚀 第12代英特尔酷睿处理器，性能提升40%
💎 2.8K OLED屏幕，色彩精准度达100% DCI-P3
🔋 长达18小时续航，全天候陪伴您的工作
🔒 企业级安全芯片，数据安全有保障

【适用场景】
适合商务人士、创意工作者、企业高管等需要移动办公的专业用户。

【推荐理由】
这不仅是一台电脑，更是您事业成功的得力助手。轻盈便携的机身下，蕴含着强大的性能，让您在任何场合都能高效完成工作。`,
    
    seeding: `姐妹们！今天必须安利这款让我用了就回不去的神器！💕

作为一个经常出差的打工人，之前背着厚重的电脑真的太痛苦了😭 直到遇到了这款超轻薄笔记本，真的改变了我的生活！

【真实体验分享】
1️⃣ 轻到什么程度？单手拿着逛街都不累！
2️⃣ 性能强到什么程度？开20个网页+PS+剪视频完全不卡！
3️⃣ 续航长到什么程度？早上出门到晚上回家都不用充电！
4️⃣ 颜值高到什么程度？拿出来同事都要问链接！

而且！这个屏幕真的绝了，色彩超级真实，修图完全不用担心色差问题💯

姐妹们冲冲冲！这个价位真的找不到第二款了！🔥`,
    
    recruitment: `🎯 寻找志同道合的创业伙伴！

您是否：
✅ 想要开启自己的事业，实现财务自由？
✅ 有一定的人脉资源和销售经验？
✅ 认可品牌价值，愿意长期发展？

我们能为您提供：
💰 行业领先的利润空间（毛利率35%+）
📦 完善的产品供应链和物流体系
🎓 系统的培训支持和营销指导
🛡️ 区域保护政策，确保您的市场权益
📱 专属的渠道管理系统和数据支持

【成功案例】
王总（华东区）：3个月回本，月收入稳定在8万+
李总（华北区）：从0开始，1年发展下级渠道商15家

【合作门槛】
首批进货：5万元起
保证金：1万元（可退）

机会不等人！前50名加入还有额外政策扶持！
立即联系我们，开启创业新篇章！📞`,
  };

  const handleGenerate = () => {
    setGenerating(true);
    // 模拟AI生成过程
    setTimeout(() => {
      setGeneratedContent(examples.product);
      setGenerating(false);
    }, 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    alert('已复制到剪贴板！');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>
        <div>
          <h2>AI文案生成器</h2>
          <p className="text-gray-600 mt-1">智能生成各类营销文案</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>文案配置</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="copyType">文案类型</Label>
              <Select defaultValue="product">
                <SelectTrigger>
                  <SelectValue placeholder="选择文案类型" />
                </SelectTrigger>
                <SelectContent>
                  {copyTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tone">文案风格</Label>
              <Select defaultValue="professional">
                <SelectTrigger>
                  <SelectValue placeholder="选择文案风格" />
                </SelectTrigger>
                <SelectContent>
                  {tones.map((tone) => (
                    <SelectItem key={tone.value} value={tone.value}>
                      {tone.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="productName">产品名称</Label>
              <Input
                id="productName"
                placeholder="请输入产品名称"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="features">产品特点/卖点</Label>
              <Textarea
                id="features"
                placeholder="请输入产品的主要特点和卖点，每行一个&#10;例如：&#10;- 超长续航18小时&#10;- 超轻薄设计1.2kg&#10;- 2.8K OLED屏幕"
                rows={6}
                value={productFeatures}
                onChange={(e) => setProductFeatures(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="length">文案长度</Label>
              <Select defaultValue="medium">
                <SelectTrigger>
                  <SelectValue placeholder="选择文案长度" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">简短（100字左右）</SelectItem>
                  <SelectItem value="medium">适中（200-300字）</SelectItem>
                  <SelectItem value="long">详细（500字以上）</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full"
            >
              {generating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  AI生成中...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  生成文案
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>生成结果</CardTitle>
            {generatedContent && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-1" />
                  复制
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-1" />
                  导出
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {generatedContent ? (
              <div className="space-y-4">
                <Textarea
                  value={generatedContent}
                  onChange={(e) => setGeneratedContent(e.target.value)}
                  rows={20}
                  className="font-mono text-sm"
                />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleGenerate}>
                    <RefreshCw className="w-4 h-4 mr-1" />
                    重新生成
                  </Button>
                  <Button variant="outline" size="sm">
                    优化文案
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>请填写左侧信息并点击生成按钮</p>
                <p className="text-sm mt-2">AI将为您创作专业的营销文案</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>文案示例参考</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="product">
            <TabsList>
              <TabsTrigger value="product">产品描述</TabsTrigger>
              <TabsTrigger value="seeding">种草文案</TabsTrigger>
              <TabsTrigger value="recruitment">招募文案</TabsTrigger>
            </TabsList>
            <TabsContent value="product" className="mt-4">
              <pre className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap">
                {examples.product}
              </pre>
            </TabsContent>
            <TabsContent value="seeding" className="mt-4">
              <pre className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap">
                {examples.seeding}
              </pre>
            </TabsContent>
            <TabsContent value="recruitment" className="mt-4">
              <pre className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap">
                {examples.recruitment}
              </pre>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
