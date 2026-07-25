import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SystemManagement } from './SystemManagement';
import { SystemMarketplace } from './SystemMarketplace';
import { DataSyncConfig } from './DataSyncConfig';
import { HierarchyView } from './HierarchyView';
import { CrossSystemOrders } from './CrossSystemOrders';
import { ProfitSharing } from './ProfitSharing';
import { 
  Network, 
  TrendingUp, 
  Users, 
  DollarSign,
  Store,
  Layers,
  GitBranch,
  Database
} from 'lucide-react';

export function EcosystemOverview() {
  const [activeTab, setActiveTab] = useState('overview');

  const ecosystemStats = [
    {
      title: '已开通SAAS系统',
      value: '156',
      change: '+12 本月',
      icon: Store,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: '活跃平台系统',
      value: '428',
      change: '+38 本月',
      icon: Layers,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: '生态总订单',
      value: '12,458',
      change: '+15.2%',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: '生态总营收',
      value: '¥8.5M',
      change: '+22.3%',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const systemLayers = [
    {
      level: 1,
      name: '生态母平台',
      type: 'B2B系统',
      dealers: 248,
      systems: 156,
      description: '一级经销商可购买SAAS系统',
    },
    {
      level: 2,
      name: 'SAAS系统',
      type: 'B2B + 小程序',
      dealers: 1856,
      systems: 428,
      description: '经销商可销售SAAS和平台系统',
    },
    {
      level: 3,
      name: '平台系统',
      type: 'B2B + B2C',
      dealers: 5234,
      systems: 0,
      description: '面向终端消费者的收单系统',
    },
  ];

  const recentActivities = [
    {
      type: 'system_open',
      user: '华东区代理商A',
      action: '开通了SAAS系统',
      systemName: '华东区经销平台',
      time: '10分钟前',
    },
    {
      type: 'data_sync',
      user: 'SAAS-156',
      action: '同步了订单数据',
      count: 45,
      time: '25分钟前',
    },
    {
      type: 'profit_share',
      user: '华北区代理商B',
      action: '获得分润',
      amount: '¥2,580',
      time: '1小时前',
    },
    {
      type: 'system_purchase',
      user: '西南区代理商D',
      action: '购买了平台系统',
      systemName: 'B2C收单系统',
      time: '2小时前',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>生态系统管理</h2>
        <p className="text-gray-600 mt-1">多层级SAAS生态系统，数据互通，层级分润</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">生态概览</TabsTrigger>
          <TabsTrigger value="systems">系统管理</TabsTrigger>
          <TabsTrigger value="marketplace">系统商城</TabsTrigger>
          <TabsTrigger value="hierarchy">层级关系</TabsTrigger>
          <TabsTrigger value="orders">跨系统订单</TabsTrigger>
          <TabsTrigger value="datasync">数据打通</TabsTrigger>
          <TabsTrigger value="profit">分润中心</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemStats.map((stat, index) => {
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

          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Network className="w-8 h-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="text-blue-900 mb-2">多层级SAAS生态系统</h3>
                  <p className="text-blue-700 text-sm mb-4">
                    构建从母平台到SAAS系统再到终端平台的完整生态链，支持数据互通、层级管理和自动分润
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg">
                      <Database className="w-5 h-5 text-blue-600 mb-2" />
                      <p className="text-sm">
                        <strong>数据互通：</strong>
                        系统间实时同步订单、库存、客户数据
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <GitBranch className="w-5 h-5 text-purple-600 mb-2" />
                      <p className="text-sm">
                        <strong>层级管理：</strong>
                        清晰的上下级关系，权限自动继承
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <DollarSign className="w-5 h-5 text-green-600 mb-2" />
                      <p className="text-sm">
                        <strong>智能分润：</strong>
                        自动计算各层级分润，实时到账
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>系统层级架构</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemLayers.map((layer, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-gray-50 to-white rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                          <span className="text-xl">L{layer.level}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4>{layer.name}</h4>
                          <span className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                            {layer.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{layer.description}</p>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-gray-700">{layer.dealers} 个经销商</span>
                          </div>
                          {layer.systems > 0 && (
                            <div className="flex items-center gap-2">
                              <Store className="w-4 h-4 text-gray-500" />
                              <span className="text-gray-700">{layer.systems} 个子系统</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {index < systemLayers.length - 1 && (
                      <div className="flex justify-center my-2">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-purple-600" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>实时动态</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-shrink-0 mt-1">
                        {activity.type === 'system_open' && (
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <Store className="w-4 h-4 text-blue-600" />
                          </div>
                        )}
                        {activity.type === 'data_sync' && (
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <Database className="w-4 h-4 text-purple-600" />
                          </div>
                        )}
                        {activity.type === 'profit_share' && (
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-4 h-4 text-green-600" />
                          </div>
                        )}
                        {activity.type === 'system_purchase' && (
                          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                            <Layers className="w-4 h-4 text-orange-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <strong>{activity.user}</strong> {activity.action}
                        </p>
                        {activity.systemName && (
                          <p className="text-sm text-blue-600">{activity.systemName}</p>
                        )}
                        {activity.count && (
                          <p className="text-sm text-gray-600">{activity.count} 条数据</p>
                        )}
                        {activity.amount && (
                          <p className="text-sm text-green-600">{activity.amount}</p>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 flex-shrink-0">
                        {activity.time}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>系统分布统计</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>SAAS系统</span>
                      <span>156 个 (26.7%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '26.7%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>平台系统</span>
                      <span>428 个 (73.3%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '73.3%' }} />
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t">
                    <h4 className="mb-3">区域分布</h4>
                    <div className="space-y-2">
                      {[
                        { region: '华东', count: 156, color: 'bg-blue-500' },
                        { region: '华北', count: 128, color: 'bg-purple-500' },
                        { region: '华南', count: 98, color: 'bg-green-500' },
                        { region: '西南', count: 89, color: 'bg-orange-500' },
                        { region: '其他', count: 113, color: 'bg-gray-500' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 ${item.color} rounded-full`} />
                            <span className="text-sm">{item.region}</span>
                          </div>
                          <span className="text-sm text-gray-600">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="systems" className="mt-6">
          <SystemManagement />
        </TabsContent>

        <TabsContent value="marketplace" className="mt-6">
          <SystemMarketplace />
        </TabsContent>

        <TabsContent value="hierarchy" className="mt-6">
          <HierarchyView />
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <CrossSystemOrders />
        </TabsContent>

        <TabsContent value="datasync" className="mt-6">
          <DataSyncConfig />
        </TabsContent>

        <TabsContent value="profit" className="mt-6">
          <ProfitSharing />
        </TabsContent>
      </Tabs>
    </div>
  );
}
