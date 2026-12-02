import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { AIOptimizationTracker } from './AIOptimizationTracker';
import { RealTimeDataBoard } from './RealTimeDataBoard';
import { ProductAnalytics } from './ProductAnalytics';
import {
  BarChart3,
  TrendingUp,
  Activity,
  ShoppingBag,
  Users,
  Sparkles,
  Download,
  Settings,
  ArrowLeft
} from 'lucide-react';

interface DataAnalyticsHubProps {
  onBack?: () => void;
}

export function DataAnalyticsHub({ onBack }: DataAnalyticsHubProps) {
  const [activeTab, setActiveTab] = useState('ai-optimization');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* 头部 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button variant="outline" size="sm" onClick={onBack} className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                返回
              </Button>
            )}
            <div>
              <h1 className="text-3xl mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                数据分析中心
              </h1>
              <p className="text-gray-600">
                AI驱动的智能数据分析平台 · 实时洞察业务增长
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              配置
            </Button>
            <Button className="gap-2 bg-gradient-to-r from-purple-600 to-blue-600">
              <Download className="w-4 h-4" />
              导出报告
            </Button>
          </div>
        </div>

        {/* 快速统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="text-right">
                <div className="text-3xl mb-1">43</div>
                <div className="text-sm opacity-90">AI优化批次</div>
              </div>
            </div>
            <div className="text-sm opacity-90">本月完成 156 个产品优化</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-right">
                <div className="text-3xl mb-1">+28%</div>
                <div className="text-sm opacity-90">转化率提升</div>
              </div>
            </div>
            <div className="text-sm opacity-90">较上月提升 12 个百分点</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="text-right">
                <div className="text-3xl mb-1">¥840K</div>
                <div className="text-sm opacity-90">销售额增长</div>
              </div>
            </div>
            <div className="text-sm opacity-90">AI优化带来的直接收益</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="text-right">
                <div className="text-3xl mb-1">467x</div>
                <div className="text-sm opacity-90">投资回报率</div>
              </div>
            </div>
            <div className="text-sm opacity-90">AI成本 vs 收益对比</div>
          </Card>
        </div>

        {/* 主内容区 */}
        <Card className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="ai-optimization" className="gap-2">
                <Sparkles className="w-4 h-4" />
                AI优化追踪
              </TabsTrigger>
              <TabsTrigger value="real-time" className="gap-2">
                <Activity className="w-4 h-4" />
                实时数据大屏
              </TabsTrigger>
              <TabsTrigger value="product-analytics" className="gap-2">
                <ShoppingBag className="w-4 h-4" />
                产品分析
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ai-optimization">
              <AIOptimizationTracker />
            </TabsContent>

            <TabsContent value="real-time">
              <RealTimeDataBoard />
            </TabsContent>

            <TabsContent value="product-analytics">
              <ProductAnalytics />
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
