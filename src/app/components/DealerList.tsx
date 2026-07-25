import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface Dealer {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  region: string;
  level: string;
  totalOrders: number;
  totalSales: string;
  status: 'active' | 'inactive';
}

export function DealerList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDealer, setEditingDealer] = useState<Dealer | null>(null);

  const [dealers, setDealers] = useState<Dealer[]>([
    {
      id: 'D001',
      name: '华东区代理商A',
      contact: '张经理',
      phone: '138-0000-1111',
      email: 'zhang@dealer-a.com',
      region: '华东',
      level: '金牌',
      totalOrders: 145,
      totalSales: '¥1,285,000',
      status: 'active',
    },
    {
      id: 'D002',
      name: '华北区代理商B',
      contact: '李经理',
      phone: '138-0000-2222',
      email: 'li@dealer-b.com',
      region: '华北',
      level: '金牌',
      totalOrders: 132,
      totalSales: '¥1,156,000',
      status: 'active',
    },
    {
      id: 'D003',
      name: '华南区代理商C',
      contact: '王经理',
      phone: '138-0000-3333',
      email: 'wang@dealer-c.com',
      region: '华南',
      level: '银牌',
      totalOrders: 98,
      totalSales: '¥856,000',
      status: 'active',
    },
    {
      id: 'D004',
      name: '西南区代理商D',
      contact: '赵经理',
      phone: '138-0000-4444',
      email: 'zhao@dealer-d.com',
      region: '西南',
      level: '银牌',
      totalOrders: 76,
      totalSales: '¥625,000',
      status: 'active',
    },
    {
      id: 'D005',
      name: '东北区代理商E',
      contact: '刘经理',
      phone: '138-0000-5555',
      email: 'liu@dealer-e.com',
      region: '东北',
      level: '铜牌',
      totalOrders: 45,
      totalSales: '¥385,000',
      status: 'inactive',
    },
  ]);

  const filteredDealers = dealers.filter(
    (dealer) =>
      dealer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dealer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dealer.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDealer = () => {
    setEditingDealer(null);
    setIsDialogOpen(true);
  };

  const handleEditDealer = (dealer: Dealer) => {
    setEditingDealer(dealer);
    setIsDialogOpen(true);
  };

  const handleDeleteDealer = (id: string) => {
    if (confirm('确定要删除该经销商吗？')) {
      setDealers(dealers.filter((d) => d.id !== id));
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case '金牌':
        return 'bg-yellow-100 text-yellow-700';
      case '银牌':
        return 'bg-gray-100 text-gray-700';
      case '铜牌':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>经销商管理</h2>
          <p className="text-gray-600 mt-1">管理所有经销商信息</p>
        </div>
        <Button onClick={handleAddDealer} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          添加经销商
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="搜索经销商名称、联系人或编号..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-gray-600">编号</th>
                  <th className="text-left py-3 px-4 text-gray-600">经销商名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">联系人</th>
                  <th className="text-left py-3 px-4 text-gray-600">联系方式</th>
                  <th className="text-left py-3 px-4 text-gray-600">区域</th>
                  <th className="text-left py-3 px-4 text-gray-600">等级</th>
                  <th className="text-left py-3 px-4 text-gray-600">订单数</th>
                  <th className="text-left py-3 px-4 text-gray-600">总销售额</th>
                  <th className="text-left py-3 px-4 text-gray-600">状态</th>
                  <th className="text-left py-3 px-4 text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredDealers.map((dealer) => (
                  <tr key={dealer.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{dealer.id}</td>
                    <td className="py-3 px-4">{dealer.name}</td>
                    <td className="py-3 px-4">{dealer.contact}</td>
                    <td className="py-3 px-4">
                      <div className="text-sm">
                        <div>{dealer.phone}</div>
                        <div className="text-gray-500">{dealer.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">{dealer.region}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs rounded ${getLevelColor(dealer.level)}`}>
                        {dealer.level}
                      </span>
                    </td>
                    <td className="py-3 px-4">{dealer.totalOrders}</td>
                    <td className="py-3 px-4">{dealer.totalSales}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          dealer.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {dealer.status === 'active' ? '活跃' : '停用'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditDealer(dealer)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteDealer(dealer.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDealers.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              未找到匹配的经销商
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingDealer ? '编辑经销商' : '添加经销商'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">经销商名称</Label>
              <Input id="name" placeholder="请输入经销商名称" defaultValue={editingDealer?.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact">联系人</Label>
              <Input id="contact" placeholder="请输入联系人姓名" defaultValue={editingDealer?.contact} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">联系电话</Label>
              <Input id="phone" placeholder="请输入联系电话" defaultValue={editingDealer?.phone} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">邮箱</Label>
              <Input id="email" type="email" placeholder="请输入邮箱地址" defaultValue={editingDealer?.email} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="region">区域</Label>
              <Select defaultValue={editingDealer?.region}>
                <SelectTrigger>
                  <SelectValue placeholder="选择区域" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="华东">华东</SelectItem>
                  <SelectItem value="华北">华北</SelectItem>
                  <SelectItem value="华南">华南</SelectItem>
                  <SelectItem value="西南">西南</SelectItem>
                  <SelectItem value="东北">东北</SelectItem>
                  <SelectItem value="西北">西北</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="level">等级</Label>
              <Select defaultValue={editingDealer?.level}>
                <SelectTrigger>
                  <SelectValue placeholder="选择等级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="金牌">金牌</SelectItem>
                  <SelectItem value="银牌">银牌</SelectItem>
                  <SelectItem value="铜牌">铜牌</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setIsDialogOpen(false)}>
              {editingDealer ? '保存' : '添加'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
