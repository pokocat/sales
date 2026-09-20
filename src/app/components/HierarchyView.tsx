import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  ChevronDown, 
  ChevronRight, 
  Store, 
  Users, 
  Layers,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

interface SystemNode {
  id: string;
  name: string;
  type: 'mother' | 'saas' | 'platform';
  owner: string;
  level: number;
  dealers: number;
  orders: number;
  revenue: string;
  children?: SystemNode[];
}

export function HierarchyView() {
  const [expandedNodes, setExpandedNodes] = useState<string[]>(['root']);

  const hierarchyData: SystemNode = {
    id: 'root',
    name: '生态母平台',
    type: 'mother',
    owner: '平台运营方',
    level: 1,
    dealers: 248,
    orders: 12458,
    revenue: '¥8.5M',
    children: [
      {
        id: 'saas-001',
        name: '华东区经销平台',
        type: 'saas',
        owner: '华东区渠道商A',
        level: 2,
        dealers: 45,
        orders: 1256,
        revenue: '¥285K',
        children: [
          {
            id: 'platform-001',
            name: '上海B2C商城',
            type: 'platform',
            owner: '上海渠道商',
            level: 3,
            dealers: 0,
            orders: 456,
            revenue: '¥89K',
          },
          {
            id: 'platform-002',
            name: '杭州B2C商城',
            type: 'platform',
            owner: '杭州渠道商',
            level: 3,
            dealers: 0,
            orders: 342,
            revenue: '¥65K',
          },
        ],
      },
      {
        id: 'saas-002',
        name: '华北区分销系统',
        type: 'saas',
        owner: '华北区渠道商B',
        level: 2,
        dealers: 38,
        orders: 892,
        revenue: '¥198K',
        children: [
          {
            id: 'saas-003',
            name: '北京分站',
            type: 'saas',
            owner: '北京二级渠道',
            level: 3,
            dealers: 15,
            orders: 234,
            revenue: '¥45K',
          },
          {
            id: 'platform-003',
            name: '天津B2C商城',
            type: 'platform',
            owner: '天津渠道商',
            level: 3,
            dealers: 0,
            orders: 189,
            revenue: '¥38K',
          },
        ],
      },
      {
        id: 'saas-004',
        name: '华南区渠道商平台',
        type: 'saas',
        owner: '华南区渠道商C',
        level: 2,
        dealers: 28,
        orders: 456,
        revenue: '¥89K',
      },
    ],
  };

  const toggleNode = (nodeId: string) => {
    setExpandedNodes((prev) =>
      prev.includes(nodeId)
        ? prev.filter((id) => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'mother':
        return <Store className="w-5 h-5" />;
      case 'saas':
        return <Layers className="w-5 h-5" />;
      case 'platform':
        return <Users className="w-5 h-5" />;
    }
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'mother':
        return 'from-blue-500 to-blue-600';
      case 'saas':
        return 'from-purple-500 to-purple-600';
      case 'platform':
        return 'from-green-500 to-green-600';
    }
  };

  const getNodeTypeLabel = (type: string) => {
    switch (type) {
      case 'mother':
        return '母平台';
      case 'saas':
        return 'SAAS系统';
      case 'platform':
        return '平台系统';
    }
  };

  const renderNode = (node: SystemNode, depth: number = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.includes(node.id);
    const indent = depth * 40;

    return (
      <div key={node.id}>
        <div
          className="flex items-center gap-4 p-4 bg-white rounded-lg border hover:border-blue-300 transition-colors mb-2"
          style={{ marginLeft: `${indent}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleNode(node.id)}
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          ) : (
            <div className="w-6" />
          )}

          <div
            className={`w-12 h-12 bg-gradient-to-br ${getNodeColor(
              node.type
            )} rounded-lg flex items-center justify-center text-white flex-shrink-0`}
          >
            {getNodeIcon(node.type)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="truncate">{node.name}</h4>
              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                {getNodeTypeLabel(node.type)}
              </span>
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                L{node.level}
              </span>
            </div>
            <p className="text-sm text-gray-600">所属: {node.owner}</p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            {node.dealers > 0 && (
              <div className="text-center">
                <p className="text-gray-600 text-xs">经销商</p>
                <p className="font-medium">{node.dealers}</p>
              </div>
            )}
            <div className="text-center">
              <p className="text-gray-600 text-xs">订单</p>
              <p className="font-medium">{node.orders}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-xs">营收</p>
              <p className="font-medium">{node.revenue}</p>
            </div>
          </div>

          <Button size="sm" variant="outline">
            <ExternalLink className="w-3 h-3 mr-1" />
            查看
          </Button>
        </div>

        {hasChildren && isExpanded && (
          <div className="ml-4 border-l-2 border-gray-200 pl-2">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>系统层级关系</CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                可视化展示整个生态系统的层级结构和数据流向
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => setExpandedNodes(['root'])}>
                全部收起
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const allIds = ['root'];
                  const collectIds = (node: SystemNode) => {
                    allIds.push(node.id);
                    node.children?.forEach(collectIds);
                  };
                  hierarchyData.children?.forEach(collectIds);
                  setExpandedNodes(allIds);
                }}
              >
                全部展开
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">{renderNode(hierarchyData)}</div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
                <Store className="w-5 h-5" />
              </div>
              母平台
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">系统数量:</span>
                <span>1 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">一级经销商:</span>
                <span>248 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">总订单:</span>
                <span>12,458</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">总营收:</span>
                <span className="text-green-600">¥8.5M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                <Layers className="w-5 h-5" />
              </div>
              SAAS系统
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">系统数量:</span>
                <span>156 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">经销商:</span>
                <span>1,856 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">订单:</span>
                <span>8,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">营收:</span>
                <span className="text-green-600">¥5.2M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white">
                <Users className="w-5 h-5" />
              </div>
              平台系统
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">系统数量:</span>
                <span>428 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">终端客户:</span>
                <span>52,340 个</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">订单:</span>
                <span>45,678</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">营收:</span>
                <span className="text-green-600">¥3.3M</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
