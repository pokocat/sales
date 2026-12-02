import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  DollarSign, 
  TrendingUp, 
  Users,
  Download,
  Eye,
  CheckCircle
} from 'lucide-react';

export function ProfitSharing() {
  const profitStats = [
    {
      title: '本月总分润',
      value: '¥285,600',
      change: '+22.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: '待结算',
      value: '¥45,200',
      change: '156笔',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: '已结算',
      value: '¥240,400',
      change: '892笔',
      icon: CheckCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: '参与经销商',
      value: '248',
      change: '+12',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  const profitRecords = [
    {
      id: 'PROFIT-001',
      dealer: '华东区渠道商A',
      dealerId: 'D001',
      system: 'SAAS-001',
      orderCount: 45,
      totalRevenue: '¥285,000',
      profitRate: '15%',
      profitAmount: '¥42,750',
      status: 'settled',
      date: '2025-11-12',
    },
    {
      id: 'PROFIT-002',
      dealer: '华北区渠道商B',
      dealerId: 'D002',
      system: 'SAAS-002',
      orderCount: 38,
      totalRevenue: '¥198,000',
      profitRate: '12%',
      profitAmount: '¥23,760',
      status: 'pending',
      date: '2025-11-12',
    },
    {
      id: 'PROFIT-003',
      dealer: '上海渠道商',
      dealerId: 'D156',
      system: 'PLATFORM-001',
      orderCount: 156,
      totalRevenue: '¥89,000',
      profitRate: '8%',
      profitAmount: '¥7,120',
      status: 'settled',
      date: '2025-11-11',
    },
  ];

  const profitRules = [
    {
      level: 'L1 - 一级经销商',
      description: '直接从母平台开通SAAS系统的经销商',
      profitRate: '12-15%',
      conditions: ['月销售额 > ¥50,000', '开通SAAS系统'],
    },
    {
      level: 'L2 - 二级经销商',
      description: '从SAAS系统开通子系统的经销商',
      profitRate: '8-12%',
      conditions: ['月销售额 > ¥30,000', '开通平台系统或SAAS子系统'],
    },
    {
      level: 'L3 - 终端渠道商',
      description: '使用平台系统面向终端客户的渠道商',
      profitRate: '5-8%',
      conditions: ['无最低销售额要求', '使用B2C收单系统'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {profitStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{stat.title}</p>
                    <h3 className="mt-2">{stat.value}</h3>
                    <p className="text-sm text-green-600 mt-2">{stat.change}</p>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>分润记录</CardTitle>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Download className="w-3 h-3 mr-1" />
                导出报表
              </Button>
              <Button size="sm">批量结算</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {profitRecords.map((record) => (
              <div
                key={record.id}
                className="p-4 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h4>{record.dealer}</h4>
                      <Badge variant="outline">{record.system}</Badge>
                      <Badge
                        className={
                          record.status === 'settled'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }
                      >
                        {record.status === 'settled' ? '已结算' : '待结算'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {record.dealerId} · {record.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-green-600">{record.profitAmount}</p>
                    <p className="text-sm text-gray-600">分润金额</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-3 border-t">
                  <div>
                    <p className="text-xs text-gray-600">订单数</p>
                    <p className="text-sm mt-1">{record.orderCount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">总营收</p>
                    <p className="text-sm mt-1">{record.totalRevenue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">分润比例</p>
                    <p className="text-sm mt-1">{record.profitRate}</p>
                  </div>
                  <div className="flex items-center justify-end">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      详情
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>分润规则</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profitRules.map((rule, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="mb-1">{rule.level}</h4>
                    <p className="text-sm text-gray-600">{rule.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-blue-600">{rule.profitRate}</p>
                    <p className="text-xs text-gray-600">分润比例</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {rule.conditions.map((condition, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <DollarSign className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-gray-900 mb-2">分润说明</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <p className="mb-1">
                    <strong>结算周期：</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>每月1日自动结算上月分润</li>
                    <li>结算后3个工作日内到账</li>
                    <li>可申请提前结算（需审核）</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-1">
                    <strong>分润计算：</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>基于实际成交订单金额</li>
                    <li>扣除退款和售后订单</li>
                    <li>按层级和业绩自动计算比例</li>
                    <li>支持多级分润（最多3级）</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
