import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Search, 
  Store, 
  Eye, 
  Settings, 
  Pause, 
  Play,
  ExternalLink,
  Users,
  ShoppingCart,
  TrendingUp
} from 'lucide-react';

export function SystemManagement() {
  const [searchTerm, setSearchTerm] = useState('');

  const systems = [
    {
      id: 'SAAS-001',
      name: '华东区经销平台',
      type: 'SAAS系统',
      owner: '华东区渠道商A',
      ownerId: 'D001',
      status: 'active',
      openDate: '2025-10-15',
      dealers: 45,
      orders: 1256,
      revenue: '¥285,000',
      miniProgram: true,
      dataSync: true,
    },
    {
      id: 'SAAS-002',
      name: '华北区分销系统',
      type: 'SAAS系统',
      owner: '华北区渠道商B',
      ownerId: 'D002',
      status: 'active',
      openDate: '2025-09-20',
      dealers: 38,
      orders: 892,
      revenue: '¥198,000',
      miniProgram: true,
      dataSync: true,
    },
    {
      id: 'PLATFORM-156',
      name: '西南区B2C商城',
      type: '平台系统',
      owner: 'SAAS-045经销商',
      ownerId: 'D156',
      status: 'active',
      openDate: '2025-11-01',
      dealers: 0,
      orders: 3456,
      revenue: '¥156,000',
      miniProgram: true,
      dataSync: true,
    },
    {
      id: 'SAAS-003',
      name: '华南区渠道商平台',
      type: 'SAAS系统',
      owner: '华南区渠道商C',
      ownerId: 'D003',
      status: 'paused',
      openDate: '2025-08-10',
      dealers: 28,
      orders: 456,
      revenue: '¥89,000',
      miniProgram: false,
      dataSync: false,
    },
  ];

  const filteredSystems = systems.filter(
    (system) =>
      system.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      system.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      system.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>已开通系统列表</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="搜索系统名称或ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSystems.map((system) => (
              <div
                key={system.id}
                className="p-6 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      <Store className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h4>{system.name}</h4>
                        <Badge
                          className={
                            system.type === 'SAAS系统'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-purple-100 text-purple-700'
                          }
                        >
                          {system.type}
                        </Badge>
                        <Badge
                          className={
                            system.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }
                        >
                          {system.status === 'active' ? '运行中' : '已暂停'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>系统ID: {system.id}</span>
                        <span>•</span>
                        <span>所属: {system.owner}</span>
                        <span>•</span>
                        <span>开通时间: {system.openDate}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        {system.miniProgram && (
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                            小程序已启用
                          </span>
                        )}
                        {system.dataSync && (
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                            数据已打通
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      查看
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="w-3 h-3 mr-1" />
                      配置
                    </Button>
                    {system.status === 'active' ? (
                      <Button size="sm" variant="outline">
                        <Pause className="w-3 h-3 mr-1" />
                        暂停
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline">
                        <Play className="w-3 h-3 mr-1" />
                        启动
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      进入
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">经销商数</p>
                      <p className="text-lg">{system.dealers}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">订单数</p>
                      <p className="text-lg">{system.orders}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">营收</p>
                      <p className="text-lg">{system.revenue}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSystems.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              未找到匹配的系统
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
