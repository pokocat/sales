import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { 
  Database, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

export function DataSyncConfig() {
  const dataSyncSettings = [
    {
      id: 1,
      sourceSystem: '母平台',
      targetSystem: '华东区经销平台 (SAAS-001)',
      syncTypes: ['商品数据', '库存数据', '订单数据', '客户数据'],
      enabled: true,
      lastSync: '2025-11-12 15:30',
      status: 'success',
      frequency: '实时同步',
    },
    {
      id: 2,
      sourceSystem: '华东区经销平台 (SAAS-001)',
      targetSystem: '母平台',
      syncTypes: ['订单数据', '销售数据'],
      enabled: true,
      lastSync: '2025-11-12 15:28',
      status: 'success',
      frequency: '每5分钟',
    },
    {
      id: 3,
      sourceSystem: '华东区经销平台 (SAAS-001)',
      targetSystem: '上海B2C商城 (PLATFORM-001)',
      syncTypes: ['商品数据', '库存数据'],
      enabled: true,
      lastSync: '2025-11-12 15:25',
      status: 'success',
      frequency: '每10分钟',
    },
    {
      id: 4,
      sourceSystem: '华北区分销系统 (SAAS-002)',
      targetSystem: '母平台',
      syncTypes: ['订单数据', '销售数据', '客户数据'],
      enabled: false,
      lastSync: '2025-11-10 10:15',
      status: 'paused',
      frequency: '已暂停',
    },
  ];

  const syncLogs = [
    {
      time: '15:30:05',
      source: '母平台',
      target: 'SAAS-001',
      type: '商品数据',
      count: 15,
      status: 'success',
    },
    {
      time: '15:28:32',
      source: 'SAAS-001',
      target: '母平台',
      type: '订单数据',
      count: 3,
      status: 'success',
    },
    {
      time: '15:25:18',
      source: 'SAAS-001',
      target: 'PLATFORM-001',
      type: '库存数据',
      count: 45,
      status: 'success',
    },
    {
      time: '15:20:45',
      source: '母平台',
      target: 'SAAS-002',
      type: '商品数据',
      count: 8,
      status: 'failed',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Database className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="text-blue-900 mb-2">数据打通配置</h3>
              <p className="text-blue-700 text-sm mb-4">
                配置系统间的数据同步规则，实现商品、订单、库存、客户数据的实时共享
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-sm">
                    <strong>实时同步：</strong>
                    关键数据（订单、库存）立即同步
                  </p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-sm">
                    <strong>定时同步：</strong>
                    非关键数据按设定频率同步
                  </p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-sm">
                    <strong>双向同步：</strong>
                    上下级系统数据互相同步
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>同步配置列表</CardTitle>
            <Button>
              <Database className="w-4 h-4 mr-2" />
              新增同步
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dataSyncSettings.map((setting) => (
              <div
                key={setting.id}
                className="p-4 bg-gray-50 rounded-lg border"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4>{setting.sourceSystem}</h4>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                      <h4>{setting.targetSystem}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {setting.syncTypes.map((type, index) => (
                        <Badge key={index} variant="outline">
                          {type}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>频率: {setting.frequency}</span>
                      </div>
                      <span>•</span>
                      <span>最后同步: {setting.lastSync}</span>
                      <span>•</span>
                      {setting.status === 'success' ? (
                        <div className="flex items-center gap-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span>正常</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-gray-600">
                          <AlertCircle className="w-4 h-4" />
                          <span>已暂停</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={setting.enabled} />
                    <Button size="sm" variant="outline">
                      配置
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>同步日志</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {syncLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded text-sm"
                >
                  <div className="flex items-center gap-3">
                    {log.status === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                    )}
                    <div>
                      <p>
                        {log.source} → {log.target}
                      </p>
                      <p className="text-xs text-gray-600">
                        {log.type} · {log.count} 条数据
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{log.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>同步统计</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">今日同步次数</span>
                  <span className="text-2xl text-green-600">1,245</span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: '85%' }}
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">同步数据量</span>
                  <span className="text-2xl text-blue-600">45.6K</span>
                </div>
                <p className="text-xs text-gray-600">今日同步数据总条数</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <p className="text-sm text-gray-600">成功率</p>
                  <p className="text-xl text-green-600 mt-1">99.2%</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <p className="text-sm text-gray-600">平均延迟</p>
                  <p className="text-xl text-blue-600 mt-1">1.2s</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
