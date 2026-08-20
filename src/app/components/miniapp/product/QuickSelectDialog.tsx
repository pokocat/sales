import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  MapPin,
  User,
  Check,
  Clock,
  Zap,
  Package,
  AlertCircle,
  Users,
  Warehouse,
  Calendar,
  Search,
  ChevronRight,
  ChevronDown,
  Home,
  TruckIcon,
  Building2,
  Sparkles,
  UserPlus,
  ClipboardList,
  List as ListIcon,
  Image as ImageIcon,
  HelpCircle,
} from "lucide-react";
import { AddAddressDialog } from "./AddAddressDialog";
import { ImageWithFallback } from "../../figma/ImageWithFallback";
import { OrderConfirmView } from "./OrderConfirmView";
import { PaymentView } from "./PaymentView";
import { OrderDetailDialog } from "./OrderDetailDialog";

interface QuickSelectDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    sourceOriginalPrice: number;
    type: 'physical' | 'virtual' | 'knowledge';
    sku?: string;
    supplierAvatar?: string;
    supplierWechat?: string;
    supplier?: string;
    sourceMode?: 'self' | 'dropship';
    productCategory?: string;
    productType?: string;
    category?: string;
    orderChannel?: string;
    tags?: string[];
    inStock?: number;
    outStock?: number;
    supplyMethods?: string[];
    cpsChannels?: string[];
    officialChannels?: string[];
    marketStock?: number;
    presaleCount?: number;
  };
}

export function QuickSelectDialog({ open, onClose, product }: QuickSelectDialogProps) {
  const [quantity, setQuantity] = useState(100);
  const [selectedSupplier, setSelectedSupplier] = useState("platform");
  const [addressMode, setAddressMode] = useState<"cloud" | "physical" | "agent" | "customer">("cloud");
  const [showAddressHelp, setShowAddressHelp] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState("guangzhou");
  const [selectedPhysicalWarehouse, setSelectedPhysicalWarehouse] = useState("wh1");
  const [selectedAgent, setSelectedAgent] = useState("");
  
  // 订单流程状态
  const [orderStep, setOrderStep] = useState<'select' | 'confirm' | 'payment'>('select');
  const [generatedOrderId, setGeneratedOrderId] = useState("");
  
  // 新增状态：代理相关
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedAgents, setExpandedAgents] = useState<string[]>([]);
  const [agentDeliveryType, setAgentDeliveryType] = useState<'agent' | 'agent-customer'>('agent');
  const [agentCustomerAddress, setAgentCustomerAddress] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    detail: ""
  });

  // 客户地址管理状态
  const [customerAddressSearch, setCustomerAddressSearch] = useState("");
  const [selectedCustomerAddress, setSelectedCustomerAddress] = useState("");
  const [showNewCustomerAddressForm, setShowNewCustomerAddressForm] = useState(false);
  const [shippingPaymentMethod, setShippingPaymentMethod] = useState<'account' | 'extra'>('account');
  
  // 明细对话框状态
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [editingCustomerId, setEditingCustomerId] = useState("");
  const [customerAddresses, setCustomerAddresses] = useState([
    {
      id: "cust1",
      name: "李明",
      phone: "139****5678",
      province: "广东省",
      city: "深圳市",
      detail: "南山区科技园南区深圳湾科技生态园5栋A座",
      fullAddress: "广东省深圳市南山区科技园南区深圳湾科技生态园5栋A座",
      usedCount: 12,
      lastUsed: "2024-04-08"
    },
    {
      id: "cust2",
      name: "王芳",
      phone: "136****9012",
      province: "广东省",
      city: "广州市",
      detail: "天河区珠江新城花城大道85号",
      fullAddress: "广东省广州市天河区珠江新城花城大道85号",
      usedCount: 8,
      lastUsed: "2024-04-05"
    },
    {
      id: "cust3",
      name: "刘洋",
      phone: "158****3456",
      province: "广东省",
      city: "东莞市",
      detail: "南城区鸿福路188号国际商会大厦",
      fullAddress: "广东省东莞市南城区鸿福路188号国际商会大厦",
      usedCount: 5,
      lastUsed: "2024-04-01"
    },
    {
      id: "cust4",
      name: "陈静",
      phone: "137****7890",
      province: "广东省",
      city: "佛山市",
      detail: "顺德区大良街道德胜广场北塔",
      fullAddress: "广东省佛山市顺德区大良街道德胜广场北塔",
      usedCount: 3,
      lastUsed: "2024-03-28"
    }
  ]);

  // 代理地址管理状态
  const [selectedAgentAddress, setSelectedAgentAddress] = useState("addr1");
  const [showAddAddressDialog, setShowAddAddressDialog] = useState(false);
  const [addAddressMode, setAddAddressMode] = useState<'agent' | 'physical'>('agent');
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    address: "",
    isDefault: false
  });
  const [warehouseMeta, setWarehouseMeta] = useState({
    code: "",
    fullCode: "",
    tag: "家",
    customTag: ""
  });
  const [pasteText, setPasteText] = useState("");

  // SKU视图模式和数量管理
  const [skuViewMode, setSkuViewMode] = useState<'list' | 'card' | 'matrix' | 'quick' | 'analytics'>('list');
  const [skuQuantities, setSkuQuantities] = useState<Record<string, number>>({});

  // 客户地址模块状态
  const [replenishAddress, setReplenishAddress] = useState('');
  const [showCustomerMatch, setShowCustomerMatch] = useState(false);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [parsedAddress, setParsedAddress] = useState<{
    name?: string;
    phone?: string;
    province?: string;
    city?: string;
    district?: string;
    detailAddress?: string;
    confidence: number;
  } | null>(null);

  // Mock 代理地址列表
  const agentAddresses = [
    {
      id: "addr1",
      name: "张伟",
      phone: "138****1234",
      address: "广东省广州市天河区珠江新城花城大道123号",
      isDefault: true,
      tag: "默认",
      stock: 156,
      inbound: 1280,
      outbound: 1124
    },
    {
      id: "addr2",
      name: "张伟",
      phone: "138****1234",
      address: "广东省深圳市南山区科技园南区深圳湾1号",
      isDefault: false,
      tag: "公司",
      stock: 89,
      inbound: 560,
      outbound: 471
    },
    {
      id: "addr3",
      name: "张伟",
      phone: "138****1234",
      address: "广东省东莞市南城区鸿福路188号",
      isDefault: false,
      tag: "仓库",
      stock: 234,
      inbound: 890,
      outbound: 656
    },
  ];

  // 搜索客户地址
  const searchCustomerAddresses = (query: string) => {
    if (!query.trim()) return customerAddresses;
    const lowerQuery = query.toLowerCase();
    return customerAddresses.filter(addr => 
      addr.name.toLowerCase().includes(lowerQuery) ||
      addr.phone.includes(query) ||
      addr.fullAddress.toLowerCase().includes(lowerQuery)
    );
  };

  const filteredCustomerAddresses = searchCustomerAddresses(customerAddressSearch);

  // 智能粘贴解析地址
  const parseAddress = (text: string) => {
    // 正则匹配常见地址格式
    const patterns = {
      // 匹配：姓名 手机号 地址
      pattern1: /^(.+?)\s+(\d{11})\s+(.+)$/,
      // 匹配：姓名，手机号，地址
      pattern2: /^(.+?)，(\d{11})，(.+)$/,
      // 匹配：收货人：XXX 联系电话：XXX 地址：XXX
      pattern3: /收货人[：:]\s*(.+?)\s+联系电话[：:]\s*(\d{11})\s+地址[：:]\s*(.+)/,
      // 匹配：XXX 收 手机号码 地址
      pattern4: /^(.+?)\s*收\s+(\d{11})\s+(.+)$/,
    };

    let name = "";
    let phone = "";
    let fullAddress = "";

    for (const [key, pattern] of Object.entries(patterns)) {
      const match = text.match(pattern);
      if (match) {
        name = match[1].trim();
        phone = match[2].trim();
        fullAddress = match[3].trim();
        break;
      }
    }

    // 如果没有匹配成功，尝试提取手机号
    if (!phone) {
      const phoneMatch = text.match(/(\d{11})/);
      if (phoneMatch) {
        phone = phoneMatch[1];
        const parts = text.split(phone);
        name = parts[0].trim();
        fullAddress = parts[1].trim();
      } else {
        // 无法解析，将全部内容作为地址
        fullAddress = text.trim();
      }
    }

    // 解析地址：提取省、市、详细地址
    let province = "";
    let city = "";
    let detail = "";

    if (fullAddress) {
      // 匹配省份
      const provinceMatch = fullAddress.match(/^(.+?省|.+?自治区|北京市|上海市|天津市|重庆市)/);
      if (provinceMatch) {
        province = provinceMatch[1];
        fullAddress = fullAddress.substring(province.length);
      }

      // 匹配城市
      const cityMatch = fullAddress.match(/^(.+?市|.+?地区|.+?州|.+?盟)/);
      if (cityMatch) {
        city = cityMatch[1];
        detail = fullAddress.substring(city.length).trim();
      } else {
        detail = fullAddress.trim();
      }
    }

    return {
      name,
      phone,
      province,
      city,
      detail,
      address: `${province}${city}${detail}` // 保留完整地址用于向后兼容
    };
  };

  // 应用智能粘贴
  const applySmartPaste = () => {
    const parsed = parseAddress(pasteText);
    setNewAddress(prev => ({
      ...prev,
      name: parsed.name || prev.name,
      phone: parsed.phone || prev.phone,
      address: parsed.address || prev.address
    }));
    setPasteText("");
  };

  // Mock suppliers
  const suppliers = [
    {
      id: "platform",
      name: "平台自营",
      tag: "自营",
      rating: 5.0,
      price: 65,
      deliveryTime: "24小时",
      description: "平台自有库存 · 品质保证",
    },
    {
      id: "supplier1",
      name: "深圳供应商",
      tag: "认证",
      rating: 4.8,
      price: 62,
      deliveryTime: "48小时",
      description: "大型供应商 · 库存充足",
    },
  ];

  // Mock warehouses
  const warehouses = [
    { id: "guangzhou", name: "广州天河仓库", address: "广州市天河区科技园1号", tag: "主仓" },
    { id: "shenzhen", name: "深圳南山仓库", address: "深圳市南山区高新园", tag: "" },
    { id: "beijing", name: "北京朝阳仓库", address: "北京市朝阳区CBD", tag: "" },
  ];

  // 我的实体仓：每个自己的收货地址默认都是一个实体仓
  const [physicalWarehouses, setPhysicalWarehouses] = useState([
    { id: "wh1", code: "OPC-A882***-W001", fullCode: "OPC-A882910-W001", tag: "门店", name: "广州番禺实体仓", address: "广州市番禺区大石街道工业园8号", contact: "李经理 138****6789" },
    { id: "wh2", code: "OPC-A882***-W002", fullCode: "OPC-A882910-W002", tag: "公司", name: "深圳宝安实体仓", address: "深圳市宝安区西乡街道物流园区A栋", contact: "王经理 139****4321" },
    { id: "wh3", code: "OPC-A882***-W003", fullCode: "OPC-A882910-W003", tag: "家", name: "东莞厚街实体仓", address: "东莞市厚街镇家具大道物流中心", contact: "陈经理 137****8765" },
  ]);

  const generateWarehouseCode = () => {
    const platformCode = "OPC";
    const agentCode = "A882910";
    const sequenceCode = `W${String(physicalWarehouses.length + 1).padStart(3, "0")}`;

    return {
      code: `${platformCode}-${agentCode.slice(0, 4)}***-${sequenceCode}`,
      fullCode: `${platformCode}-${agentCode}-${sequenceCode}`,
    };
  };

  // Mock 客户数据库
  const customerDatabase = [
    {
      id: "c1",
      wechatName: "阳光小姐姐",
      realName: "李明",
      phone: "13812345678",
      address: "广东省深圳市福田区华强北路1234号",
      tags: ["老客户", "高消费"],
      orderCount: 28,
      totalSpent: 156800, // 分
    },
    {
      id: "c2",
      wechatName: "Tony",
      realName: "王芳",
      phone: "13923456789",
      address: "广东省广州市天河区珠江新城花城大道88号",
      tags: ["VIP"],
      orderCount: 15,
      totalSpent: 89600,
    },
    {
      id: "c3",
      wechatName: "小红书达人",
      realName: "张丽",
      phone: "13734567890",
      address: "上海市浦东新区陆家嘴环路1000号",
      tags: ["网红", "月均10单"],
      orderCount: 42,
      totalSpent: 234500,
    },
    {
      id: "c4",
      wechatName: "追梦人",
      realName: "刘强",
      phone: "13645678901",
      address: "北京市朝阳区建国路99号",
      tags: ["新客户"],
      orderCount: 3,
      totalSpent: 12800,
    },
    {
      id: "c5",
      wechatName: "美妆控",
      realName: "陈娜",
      phone: "13556789012",
      address: "浙江省杭州市西湖区文三路188号",
      tags: ["老客户", "复购率高"],
      orderCount: 36,
      totalSpent: 178900,
    },
  ];

  // Mock agents - 树形结构的代理数据
  const agentsTree = [
    {
      id: "a1",
      name: "张伟 (金牌代理)",
      level: "Lv18 金牌代理",
      bossLevel: "D2",
      phone: "138****1234",
      address: "广东省广州市天河区珠江新城花城大道123号",
      province: "广东省",
      city: "广州市",
      district: "天河区",
      project: "智能家居项目",
      projectLevel: "D3",
      stock: 156,
      inbound: 1280,
      outbound: 1124,
      orders: 328,
      revenue: "¥128万",
      children: [
        {
          id: "a1-1",
          name: "王芳 (银牌代理)",
          level: "Lv12 银牌代理",
          bossLevel: "D3",
          phone: "139****5678",
          address: "广东省深圳市南山区科技园南区",
          province: "广东省",
          city: "深圳市",
          district: "南山区",
          project: "智能家居项目",
          projectLevel: "D4",
          stock: 89,
          inbound: 560,
          outbound: 471,
          orders: 156,
          revenue: "¥56万",
          children: [
            {
              id: "a1-1-1",
              name: "刘洋 (铜牌代理)",
              level: "Lv6 铜牌代理",
              bossLevel: "D5",
              phone: "137****9012",
              address: "广东省深圳市福田区华强北路",
              province: "广东省",
              city: "深圳市",
              district: "福田区",
              project: "智能家居项目",
              projectLevel: "D5",
              stock: 23,
              inbound: 180,
              outbound: 157,
              orders: 43,
              revenue: "¥12万",
              children: []
            }
          ]
        },
        {
          id: "a1-2",
          name: "李娜 (银牌代理)",
          level: "Lv10 银牌代理",
          bossLevel: "D4",
          phone: "136****3456",
          address: "广东省广州市海珠区琶洲电商园",
          province: "广东省",
          city: "广州市",
          district: "海珠区",
          project: "数码配件项目",
          projectLevel: "D4",
          stock: 67,
          inbound: 420,
          outbound: 353,
          orders: 98,
          revenue: "¥38万",
          children: []
        }
      ]
    },
    {
      id: "a2",
      name: "陈明 (银牌代理)",
      level: "Lv14 银牌代理",
      bossLevel: "D2",
      phone: "135****7890",
      address: "广东省东莞市南城区鸿福路",
      province: "广东省",
      city: "东莞市",
      district: "南城区",
      project: "智能家居项目",
      projectLevel: "D2",
      stock: 112,
      inbound: 890,
      outbound: 778,
      orders: 203,
      revenue: "¥76万",
      children: [
        {
          id: "a2-1",
          name: "赵丽 (铜牌代理)",
          level: "Lv8 铜牌代理",
          bossLevel: "D5",
          phone: "134****2345",
          address: "广东省佛山市顺德区大良街道",
          province: "广东省",
          city: "佛山市",
          district: "顺德区",
          project: "美妆个护项目",
          projectLevel: "D4",
          stock: 45,
          inbound: 320,
          outbound: 275,
          orders: 67,
          revenue: "¥21万",
          children: []
        }
      ]
    },
    {
      id: "a3",
      name: "周杰 (铜牌代理)",
      level: "Lv9 铜牌代理",
      bossLevel: "D4",
      phone: "133****6789",
      address: "广东省珠海市香洲区吉大街道",
      province: "广东省",
      city: "珠海市",
      district: "香洲区",
      project: "数码配件项目",
      projectLevel: "D5",
      stock: 78,
      inbound: 480,
      outbound: 402,
      orders: 89,
      revenue: "¥29万",
      children: []
    }
  ];

  // 扁平化代理树
  const flattenAgents = (agents: any[]): any[] => {
    const results: any[] = [];
    for (const agent of agents) {
      results.push(agent);
      if (agent.children && agent.children.length > 0) {
        results.push(...flattenAgents(agent.children));
      }
    }
    return results;
  };

  const mockAgents = flattenAgents(agentsTree);

  // 递归搜索代理
  const searchAgents = (agents: any[], query: string): any[] => {
    if (!query.trim()) return agents;
    
    const results: any[] = [];
    const lowerQuery = query.toLowerCase();
    
    for (const agent of agents) {
      const matchesName = agent.name.toLowerCase().includes(lowerQuery);
      const matchesPhone = agent.phone.includes(query);
      const matchesAddress = agent.address.toLowerCase().includes(lowerQuery);
      
      if (matchesName || matchesPhone || matchesAddress) {
        results.push(agent);
      }
      
      if (agent.children && agent.children.length > 0) {
        const childResults = searchAgents(agent.children, query);
        results.push(...childResults);
      }
    }
    
    return results;
  };

  // 递归查找代理
  const findAgentById = (agents: any[], agentId: string): any => {
    for (const agent of agents) {
      if (agent.id === agentId) {
        return agent;
      }
      if (agent.children && agent.children.length > 0) {
        const found = findAgentById(agent.children, agentId);
        if (found) return found;
      }
    }
    return null;
  };

  const getAgentDisplayName = (name: string) => name.replace(/\s*\(.+?\)\s*/g, "");

  const platformLevelMeta: Record<string, { name: string; role: string; badgeClass: string; dotClass: string }> = {
    D1: {
      name: "创始人",
      role: "平台层",
      badgeClass: "bg-black text-[#CCFF00] border-black",
      dotClass: "bg-[#CCFF00]"
    },
    D2: {
      name: "核心合伙人",
      role: "平台层",
      badgeClass: "bg-purple-50 text-purple-700 border-purple-100",
      dotClass: "bg-purple-500"
    },
    D3: {
      name: "事业合伙人",
      role: "平台层",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
      dotClass: "bg-blue-500"
    },
    D4: {
      name: "分公司负责人",
      role: "代理层",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
      dotClass: "bg-amber-500"
    },
    D5: {
      name: "分公司合伙人",
      role: "代理层",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
      dotClass: "bg-emerald-500"
    }
  };

  const getPlatformLevelMeta = (level: string) => platformLevelMeta[level] || platformLevelMeta.D5;

  // 渲染代理树节点
  const renderAgentNode = (agent: any, depth: number = 0) => {
    const isExpanded = expandedAgents.includes(agent.id);
    const isSelected = selectedAgent === agent.id;
    const hasChildren = agent.children && agent.children.length > 0;
    const displayName = getAgentDisplayName(agent.name);
    const bossLevel = agent.bossLevel || "D1";
    const projectLevel = agent.projectLevel || "D1";
    const bossMeta = getPlatformLevelMeta(bossLevel);
    const projectMeta = getPlatformLevelMeta(projectLevel);
    
    return (
      <div key={agent.id} className="space-y-1">
        <button
          onClick={() => {
            setSelectedAgent(agent.id);
            // 选中代理后重置发货类型
            setAgentDeliveryType('agent');
            setAgentCustomerAddress({ name: "", phone: "", address: "" });
          }}
          className={`w-full p-2 rounded-lg text-left transition-all ${
            isSelected
              ? "bg-[#F7FFE8] border border-[#A6D900] shadow-sm"
              : "bg-white hover:bg-gray-50 border border-gray-200"
          }`}
          style={{ marginLeft: `${depth * 10}px` }}
        >
          <div className="flex items-start gap-2">
            {/* 展开/收起按钮 */}
            {hasChildren && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedAgents(prev =>
                    prev.includes(agent.id)
                      ? prev.filter(id => id !== agent.id)
                      : [...prev, agent.id]
                  );
                }}
                className="mt-1.5 flex-shrink-0 cursor-pointer"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-[#8AA800]" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                )}
              </div>
            )}
            
            {!hasChildren && <div className="w-3.5" />}
            <div className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${
              isSelected ? "bg-black border-black" : "bg-gray-100 border-gray-200"
            }`}>
              <span className={`text-[11px] font-black ${isSelected ? "text-[#CCFF00]" : "text-gray-800"}`}>{displayName.slice(0, 1)}</span>
            </div>
            
            {/* 代理信息 */}
            <div className="flex-1 min-w-0">
              {/* 第一行：姓名 + Boss等级 + 项目等级 */}
              <div className="flex items-center gap-1 min-w-0 whitespace-nowrap overflow-hidden">
                  <span className={`text-[12px] font-black flex-shrink-0 ${isSelected ? 'text-gray-950' : 'text-gray-900'}`}>
                    {displayName}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-black border flex-shrink-0 ${bossMeta.badgeClass}`}>
                    <span className={`w-1 h-1 rounded-full ${bossMeta.dotClass}`} />
                    Boss {bossLevel}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-black border flex-shrink-0 ${projectMeta.badgeClass}`}>
                    <span className={`w-1 h-1 rounded-full ${projectMeta.dotClass}`} />
                    项目 {projectLevel}
                  </span>
              </div>
              
              {/* 第二行：等级名称 + 项目 + 手机号 + 城市 */}
              <div className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-500 min-w-0 whitespace-nowrap overflow-hidden">
                <span className="text-gray-600 font-bold flex-shrink-0">{bossMeta.name}</span>
                <span className="text-gray-300 flex-shrink-0">·</span>
                <span className="text-gray-600 font-bold flex-shrink-0">{projectMeta.name}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="truncate">{agent.project}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="flex-shrink-0">{agent.phone}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="flex-shrink-0">{agent.city.replace('市', '')}</span>
              </div>
              <div className="mt-1.5 text-[9px] text-gray-500 font-bold whitespace-nowrap overflow-hidden">
                <span className="block truncate">库存 {agent.stock} · 入库 {agent.inbound} · 出库 {agent.outbound}</span>
              </div>
            </div>
            
            {/* 选中标记 */}
            {isSelected && (
              <div className="w-[18px] h-[18px] rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-3 h-3 text-[#CCFF00]" />
              </div>
            )}
          </div>
        </button>
        
        {/* 选中后显示收货方式选择 - 紧跟在该代理卡片下方 */}
        {isSelected && (
          <div className="mt-1.5 ml-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
              <TruckIcon className="w-3.5 h-3.5 text-[#8AA800]" />
              <span className="text-[11px] font-black text-gray-900">收货方式</span>
              </div>
              <span className="text-[9px] text-gray-500">给 {displayName}</span>
            </div>
            
            {/* 两个收货方式卡片 - 横向布局 */}
            <div className="grid grid-cols-2 gap-1.5">
              {/* 发到代理地址（囤货价） */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAgentDeliveryType('agent');
                  setAgentCustomerAddress({ name: "", phone: "", address: "" });
                }}
                className={`p-2 rounded-lg border transition-all text-left ${
                  agentDeliveryType === 'agent'
                    ? "border-[#A6D900] bg-[#F7FFE8]"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-black text-gray-900 whitespace-nowrap">代理地址</span>
                      <span className="px-1.5 py-0.5 bg-lime-100 text-[#668000] rounded font-bold text-[9px] whitespace-nowrap">囤货价</span>
                    </div>
                  </div>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      agentDeliveryType === 'agent'
                        ? "border-black bg-black"
                        : "border-gray-300"
                    }`}
                  >
                    {agentDeliveryType === 'agent' && <Check className="w-2.5 h-2.5 text-[#CCFF00]" />}
                  </div>
                </div>
              </button>
              
              {/* 发到代理客户地址（代客下单/一件代发） */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAgentDeliveryType('agent-customer');
                }}
                className={`p-2 rounded-lg border transition-all text-left ${
                  agentDeliveryType === 'agent-customer'
                    ? "border-orange-400 bg-orange-50"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-black text-gray-900 whitespace-nowrap">客户地址</span>
                      <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded font-bold text-[9px] whitespace-nowrap">代客下单</span>
                    </div>
                  </div>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      agentDeliveryType === 'agent-customer'
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300"
                    }`}
                  >
                    {agentDeliveryType === 'agent-customer' && <Check className="w-2.5 h-2.5 text-white" />}
                  </div>
                </div>
              </button>
            </div>
            
            {/* 发到代理地址 - 显示代理的收货地址列表 */}
            {agentDeliveryType === 'agent' && (
              <div className="mt-2 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-black text-gray-900">代理常用地址</div>
                    <div className="text-[9px] text-gray-500">默认使用代理地址，按囤货价补货入库</div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setAddAddressMode('agent');
                      setShowAddAddressDialog(true);
                    }}
                    className="h-7 px-2.5 rounded-full bg-black text-[#CCFF00] text-[10px] font-black active:scale-95 transition-all flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    新增地址
                  </button>
                </div>

                {/* 代理地址列表 */}
                <div className="space-y-1.5">
                  {agentAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAgentAddress(addr.id);
                      }}
                      className={`w-full p-2.5 rounded-xl border transition-all text-left ${
                        selectedAgentAddress === addr.id
                          ? "border-[#A6D900] bg-[#F7FFE8] shadow-sm"
                          : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          selectedAgentAddress === addr.id ? 'bg-lime-100' : 'bg-gray-100'
                        }`}>
                          <MapPin className={`w-4 h-4 ${
                            selectedAgentAddress === addr.id ? 'text-[#8AA800]' : 'text-gray-500'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
	                          <div className="flex items-center gap-1.5 min-w-0 whitespace-nowrap overflow-hidden">
	                            <span className={`text-[11px] font-bold flex-shrink-0 ${
	                              selectedAgentAddress === addr.id ? 'text-gray-950' : 'text-gray-900'
	                            }`}>
	                              {addr.name}
	                            </span>
	                            <span className="text-[11px] text-gray-500 flex-shrink-0">{addr.phone}</span>
	                            {addr.isDefault && (
	                              <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded-full flex-shrink-0">
	                                默认
	                              </span>
	                            )}
	                            {addr.tag && !addr.isDefault && (
	                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] font-bold rounded-full flex-shrink-0">
	                                {addr.tag}
	                              </span>
	                            )}
	                            <span className="ml-auto px-1.5 py-0.5 bg-green-50 text-green-600 rounded-full text-[8px] font-black flex items-center gap-0.5 flex-shrink-0">
	                              <TruckIcon className="w-2.5 h-2.5" />
	                              包邮
	                            </span>
	                          </div>
	                          <div className="mt-1 text-[10px] text-gray-500 leading-relaxed line-clamp-1">
	                              {addr.address}
	                          </div>
	                          <div className="mt-1.5 text-[9px] text-gray-500 font-bold whitespace-nowrap overflow-hidden">
	                            <span className="block truncate">库存 {addr.stock} · 入库 {addr.inbound} · 出库 {addr.outbound}</span>
	                          </div>
                        </div>
                        {selectedAgentAddress === addr.id && (
                          <Check className="w-4 h-4 text-[#8AA800] flex-shrink-0 mt-0.5" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* 囤货价提示 */}
                <div className="rounded-xl bg-lime-50 border border-lime-100 px-3 py-2 text-[10px] text-gray-600 leading-relaxed">
                  <span className="font-black text-[#668000]">囤货价模式：</span>
                  货物发送至代理本人地址，计入代理库存与补货记录。
                </div>
              </div>
            )}
            
            {/* 代客下单模式：客户地址选择 */}
            {agentDeliveryType === 'agent-customer' && (
              <div className="mt-2 p-3 bg-white border border-orange-100 rounded-xl space-y-2.5 shadow-sm">
                {/* 警告提示 */}
                <div className="flex items-start gap-2 rounded-lg bg-orange-50 px-3 py-2 text-orange-700 text-[11px]">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>货物将直接发给代理的客户，请核实客户收货信息</p>
                </div>
                
                {/* 历史客户地址选择模式 */}
                {!showNewCustomerAddressForm && !editingCustomerId && (
                  <div className="space-y-2">
                    {/* 搜索历史地址 + 新增按钮 */}
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="搜索客户姓名、电话或地址..."
                          value={customerAddressSearch}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setCustomerAddressSearch(e.target.value)}
                          className="w-full h-[36px] pl-8 pr-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500"
                        />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowNewCustomerAddressForm(true);
                          setSelectedCustomerAddress("");
                          setEditingCustomerId("");
                          setAgentCustomerAddress({ name: "", phone: "", province: "", city: "", detail: "" });
                        }}
                        className="px-3 py-2 bg-black text-[#CCFF00] rounded-lg text-[12px] font-black active:scale-95 transition-all flex items-center gap-1.5 flex-shrink-0 shadow-sm"
                      >
                        <UserPlus className="w-4 h-4" />
                        新增
                      </button>
                    </div>
                    
                    <div className="max-h-[280px] overflow-y-auto space-y-1.5 custom-scrollbar">
                      {filteredCustomerAddresses.length > 0 ? (
                        filteredCustomerAddresses.map((addr) => {
                          const isSelected = selectedCustomerAddress === addr.id;
                          return (
                            <div
                              key={addr.id}
                              role="button"
                              tabIndex={0}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCustomerAddress(addr.id);
                                setAgentCustomerAddress({
                                  name: addr.name,
                                  phone: addr.phone.replace(/\*/g, ''),
                                  province: addr.province,
                                  city: addr.city,
                                  detail: addr.detail
                                });
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setSelectedCustomerAddress(addr.id);
                                  setAgentCustomerAddress({
                                    name: addr.name,
                                    phone: addr.phone.replace(/\*/g, ''),
                                    province: addr.province,
                                    city: addr.city,
                                    detail: addr.detail
                                  });
                                }
                              }}
                              className={`w-full p-2.5 rounded-xl transition-all text-left border ${
                                isSelected
                                  ? "bg-orange-50 border-orange-300"
                                  : "bg-white hover:bg-gray-50 border-gray-200"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  isSelected ? "bg-orange-100" : "bg-gray-100"
                                }`}>
                                  <MapPin className={`w-4 h-4 ${isSelected ? "text-orange-600" : "text-gray-500"}`} />
                                </div>
                                <div className="flex-1 min-w-0">
	                                  <div className="flex items-center gap-1.5 mb-1 min-w-0 whitespace-nowrap overflow-hidden">
	                                    <span className={`text-[12px] font-bold flex-shrink-0 ${isSelected ? 'text-orange-700' : 'text-gray-900'}`}>
	                                      {addr.name}
	                                    </span>
	                                    <span className="text-[10px] text-gray-500 flex-shrink-0">{addr.phone}</span>
	                                    <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black flex-shrink-0 ${
	                                      addr.province === '广东省' 
	                                        ? 'bg-green-50 text-green-600'
	                                        : 'bg-orange-50 text-orange-600'
	                                    }`}>
	                                      运费¥{addr.province === '广东省' ? '0' : '18'}
	                                    </span>
	                                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded-full text-[8px] font-bold flex-shrink-0">
	                                      {addr.usedCount}次
	                                    </span>
	                                  </div>
                                  <div className="text-[10px] text-gray-500 line-clamp-1">
                                    {addr.fullAddress}
                                  </div>
                                  <div className="text-[9px] text-gray-400 mt-0.5">
                                    上次使用: {addr.lastUsed}
                                  </div>
                                </div>
	                                <div className="flex flex-col items-end gap-1 flex-shrink-0">
	                                  {/* 编辑按钮 */}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingCustomerId(addr.id);
                                      setAgentCustomerAddress({
                                        name: addr.name,
                                        phone: addr.phone.replace(/\*/g, ''),
                                        province: addr.province,
                                        city: addr.city,
                                        detail: addr.detail
                                      });
                                    }}
                                    className="px-2 py-0.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded text-[10px] text-gray-500 hover:text-orange-700 transition-all"
                                  >
                                    编辑
                                  </button>
                                  {isSelected && (
                                    <Check className="w-5 h-5 text-orange-600" />
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-6 text-gray-500 text-[12px]">
                          未找到相关客户地址
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {/* 新增客户地址表单 */}
                {showNewCustomerAddressForm && (
                  <div className="space-y-2.5">
                    {/* 返回按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowNewCustomerAddressForm(false);
                        setSelectedCustomerAddress("");
                        setCustomerAddressSearch("");
                      }}
                      className="flex items-center gap-2 text-[12px] text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                      返回历史客户列表
                    </button>
                    
                    {/* 智能粘贴地址 */}
                    <div>
                      <label className="block text-[11px] text-gray-600 mb-1">
                        <span className="text-orange-500">●</span> 智能粘贴地址（可选）
                      </label>
                      <div className="relative">
                        <textarea
                          placeholder="粘贴完整地址信息（自动识别姓名、电话、地址）&#10;支持格式：张三 13800138000 广东省广州市天河区XXX"
                          value={pasteText}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setPasteText(e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 pb-10 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const parsed = parseAddress(pasteText);
                            setAgentCustomerAddress(prev => ({
                              ...prev,
                              name: parsed.name || prev.name,
                              phone: parsed.phone || prev.phone,
                              province: parsed.province || prev.province,
                              city: parsed.city || prev.city,
                              detail: parsed.detail || prev.detail
                            }));
                            setPasteText("");
                          }}
                          disabled={!pasteText.trim()}
                          className="absolute bottom-2 right-2 px-3 py-1 bg-black text-[#CCFF00] rounded text-[10px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          识别
                        </button>
                      </div>
                    </div>
                    
                    {/* 客户姓名和手机 - 同一行 */}
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 客户姓名
                        </label>
                        <input
                          type="text"
                          placeholder="请输入客户姓名"
                          value={agentCustomerAddress.name}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 手机号
                        </label>
                        <input
                          type="tel"
                          placeholder="请输入手机号"
                          value={agentCustomerAddress.phone}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    {/* 客户收货地址 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] text-gray-600">
                        <span className="text-orange-500">*</span> 客户收货地址
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="省"
                          value={agentCustomerAddress.province}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, province: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="市"
                          value={agentCustomerAddress.city}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, city: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <textarea
                        placeholder="请输入详细地址（区/县、街道、门牌号等）"
                        value={agentCustomerAddress.detail}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, detail: e.target.value }))}
                        rows={2}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* 确认按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // 验证地址是否完整
                        if (!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                            !agentCustomerAddress.province || !agentCustomerAddress.city || 
                            !agentCustomerAddress.detail) {
                          return;
                        }
                        // 生成新的客户地址ID和完整地址
                        const newAddressId = `new-addr-${Date.now()}`;
                        const fullAddress = `${agentCustomerAddress.province}${agentCustomerAddress.city}${agentCustomerAddress.detail}`;
                        const today = new Date().toISOString().split('T')[0];
                        
                        // 添加到客户地址列表
                        const newAddress = {
                          id: newAddressId,
                          name: agentCustomerAddress.name,
                          phone: agentCustomerAddress.phone,
                          province: agentCustomerAddress.province,
                          city: agentCustomerAddress.city,
                          detail: agentCustomerAddress.detail,
                          fullAddress: fullAddress,
                          usedCount: 1,
                          lastUsed: today
                        };
                        setCustomerAddresses(prev => [newAddress, ...prev]);
                        setSelectedCustomerAddress(newAddressId);
                        setShowNewCustomerAddressForm(false);
                        setCustomerAddressSearch("");
                      }}
                      disabled={!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                                !agentCustomerAddress.province || !agentCustomerAddress.city || 
                                !agentCustomerAddress.detail}
                      className="w-full h-[42px] bg-black text-[#CCFF00] rounded-lg text-[14px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Check className="w-5 h-5" />
                      确认地址
                    </button>
                  </div>
                )}
                
                {/* 编辑客户地址表单 */}
                {editingCustomerId && (
                  <div className="space-y-2.5">
                    {/* 返回按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingCustomerId("");
                        setCustomerAddressSearch("");
                      }}
                      className="flex items-center gap-2 text-[12px] text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                      返回客户列表
                    </button>
                    
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-center gap-2 text-blue-700 text-[11px]">
                        <span className="font-bold">编辑客户地址</span>
                      </div>
                    </div>
                    
                    {/* 智能粘贴地址 */}
                    <div>
                      <label className="block text-[11px] text-gray-600 mb-1">
                        <span className="text-orange-500">●</span> 智能粘贴地址（可选）
                      </label>
                      <div className="relative">
                        <textarea
                          placeholder="粘贴完整地址信息（自动识别姓名、电话、地址）&#10;支持格式：张三 13800138000 广东省广州市天河区XXX"
                          value={pasteText}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setPasteText(e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 pb-10 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const parsed = parseAddress(pasteText);
                            setAgentCustomerAddress(prev => ({
                              ...prev,
                              name: parsed.name || prev.name,
                              phone: parsed.phone || prev.phone,
                              province: parsed.province || prev.province,
                              city: parsed.city || prev.city,
                              detail: parsed.detail || prev.detail
                            }));
                            setPasteText("");
                          }}
                          disabled={!pasteText.trim()}
                          className="absolute bottom-2 right-2 px-3 py-1 bg-black text-[#CCFF00] rounded text-[10px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          识别
                        </button>
                      </div>
                    </div>
                    
                    {/* 客户姓名和手机 - 同一行 */}
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 客户姓名
                        </label>
                        <input
                          type="text"
                          placeholder="请输入客户姓名"
                          value={agentCustomerAddress.name}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 手机号
                        </label>
                        <input
                          type="tel"
                          placeholder="请输入手机号"
                          value={agentCustomerAddress.phone}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    {/* 客户收货地址 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] text-gray-600">
                        <span className="text-orange-500">*</span> 客户收货地址
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="省"
                          value={agentCustomerAddress.province}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, province: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="市"
                          value={agentCustomerAddress.city}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, city: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <textarea
                        placeholder="请输入详细地址（区/县、街道、门牌号等）"
                        value={agentCustomerAddress.detail}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, detail: e.target.value }))}
                        rows={2}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* 确认修改按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // 验证地址是否完整
                        if (!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                            !agentCustomerAddress.province || !agentCustomerAddress.city || 
                            !agentCustomerAddress.detail) {
                          return;
                        }
                        
                        // 更新客户地址
                        const fullAddress = `${agentCustomerAddress.province}${agentCustomerAddress.city}${agentCustomerAddress.detail}`;
                        setCustomerAddresses(prev => 
                          prev.map(addr => 
                            addr.id === editingCustomerId
                              ? {
                                  ...addr,
                                  name: agentCustomerAddress.name,
                                  phone: agentCustomerAddress.phone,
                                  province: agentCustomerAddress.province,
                                  city: agentCustomerAddress.city,
                                  detail: agentCustomerAddress.detail,
                                  fullAddress: fullAddress
                                }
                              : addr
                          )
                        );
                        setSelectedCustomerAddress(editingCustomerId);
                        setEditingCustomerId("");
                        setCustomerAddressSearch("");
                      }}
                      disabled={!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                                !agentCustomerAddress.province || !agentCustomerAddress.city || 
                                !agentCustomerAddress.detail}
                      className="w-full h-[42px] bg-black text-[#CCFF00] rounded-lg text-[14px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Check className="w-5 h-5" />
                      确认修改
                    </button>
                  </div>
                )}
                
                {/* 已选择地址后显示运费支付方式 */}
                {selectedCustomerAddress && !showNewCustomerAddressForm && !editingCustomerId && (
                  <div className="pt-2 border-t border-orange-100 space-y-2">
                    {/* 运费支付方式选择 */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-[11px] font-black text-gray-900">运费支付方式</label>
                        <span className="text-[10px] text-gray-500">直发代理客户时生效</span>
                      </div>
                      <div className="space-y-2">
                        {/* 扣代理运费账户 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShippingPaymentMethod('account');
                          }}
                          className={`w-full p-2.5 rounded-lg border-2 transition-all text-left ${
                            shippingPaymentMethod === 'account'
                              ? 'border-[#A6D900] bg-[#F7FFE8]'
                              : 'border-gray-200 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                shippingPaymentMethod === 'account'
                                  ? 'border-black bg-black'
                                  : 'border-gray-300'
                              }`}>
                                {shippingPaymentMethod === 'account' && <Check className="w-3 h-3 text-[#CCFF00]" />}
                              </div>
                              <div>
                                <div className="text-[12px] font-bold text-gray-900 mb-0.5">扣代理运费账户</div>
                                <div className="text-[10px] text-gray-500">从该代理运费余额中扣除</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[10px] text-gray-500">账户余额</div>
                              <div className="text-[13px] font-black text-[#668000]">¥580</div>
                            </div>
                          </div>
                        </button>
                        
                        {/* 额外支付 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShippingPaymentMethod('extra');
                          }}
                          className={`w-full p-2.5 rounded-lg border-2 transition-all text-left ${
                            shippingPaymentMethod === 'extra'
                              ? 'border-orange-400 bg-orange-50'
                              : 'border-gray-200 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                shippingPaymentMethod === 'extra'
                                  ? 'border-orange-500 bg-orange-500'
                                  : 'border-gray-300'
                              }`}>
                                {shippingPaymentMethod === 'extra' && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <div>
                                <div className="text-[12px] font-bold text-gray-900 mb-0.5">本单额外支付</div>
                                <div className="text-[10px] text-gray-500">运费计入当前进货订单</div>
                              </div>
                            </div>
                            <div className="text-[13px] font-black text-orange-600">+¥18</div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* 子代理 */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {agent.children.map((child: any) => renderAgentNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredAgents = searchAgents(agentsTree, searchQuery);

  // 客户搜索筛选
  const filteredCustomers = customerDatabase.filter(customer =>
    customer.wechatName.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    customer.realName.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    customer.phone.includes(customerSearchQuery)
  );

  // 智能地址解析函数（增强版）
  const parseCustomerAddress = (text: string) => {
    if (!text.trim()) {
      setParsedAddress(null);
      return;
    }

    // 正则提取手机号
    const phonePattern = /1[3-9]\d{9}/;
    const phoneMatch = text.match(phonePattern);
    
    // 识别姓名 (开头2-4个中文字符)
    const namePattern = /^[\u4e00-\u9fa5]{2,4}/;
    const nameMatch = text.match(namePattern);
    
    // 省市区匹配
    const provinceMatch = text.match(/(.+?省|.+?自治区|北京市|上海市|天津市|重庆市)/);
    const cityMatch = text.match(/(.+?市|.+?地区|.+?州|.+?盟)/);
    const districtMatch = text.match(/(.+?区|.+?县|.+?旗)/);
    
    const name = nameMatch ? nameMatch[0] : undefined;
    const phone = phoneMatch ? phoneMatch[0] : undefined;
    const province = provinceMatch ? provinceMatch[0] : undefined;
    const city = cityMatch ? cityMatch[0] : undefined;
    const district = districtMatch ? districtMatch[0] : undefined;
    
    // 计算详细地址（去掉已识别部分）
    let detailAddress = text;
    if (name) detailAddress = detailAddress.replace(name, '');
    if (phone) detailAddress = detailAddress.replace(phone, '');
    if (province) detailAddress = detailAddress.replace(province, '');
    if (city) detailAddress = detailAddress.replace(city, '');
    if (district) detailAddress = detailAddress.replace(district, '');
    detailAddress = detailAddress.trim();
    
    // 计算置信度
    const fields = [name, phone, province, city, district, detailAddress];
    const matchedFields = fields.filter(f => f && f.length > 0).length;
    const confidence = matchedFields / 6;
    
    setParsedAddress({
      name,
      phone,
      province,
      city,
      district,
      detailAddress,
      confidence
    });
  };

  // 选择客户事件处理
  const handleSelectCustomer = (customer: typeof customerDatabase[0]) => {
    setSelectedCustomer(customer.id);
    const fullAddress = `${customer.realName} ${customer.phone} ${customer.address}`;
    setReplenishAddress(fullAddress);
    parseCustomerAddress(fullAddress);
    setShowCustomerMatch(false);
  };

  const currentSupplier = suppliers.find((s) => s.id === selectedSupplier)!;
  const shippingFee = 15;
  const totalCost = currentSupplier.price * quantity + shippingFee;
  const expectedRevenue = 96 * quantity;
  const expectedProfit = expectedRevenue - totalCost;
  const orderDestinationLabel = addressMode === "cloud"
    ? warehouses.find((warehouse) => warehouse.id === selectedWarehouse)?.name || "待选择云仓"
    : addressMode === "physical"
      ? physicalWarehouses.find((warehouse) => warehouse.id === selectedPhysicalWarehouse)?.name || "待选择实体仓"
      : addressMode === "agent"
        ? mockAgents.find((agent) => agent.id === selectedAgent)?.name || "待选择代理"
        : selectedCustomer
          ? customerDatabase.find((customer) => customer.id === selectedCustomer)?.address || "待确认客户地址"
          : "待填写客户地址";

  const quickQuantities = [50, 100, 200, 500];

  const handleConfirm = () => {
    console.log("Replenish confirmed", {
      product: product.id,
      quantity,
      supplier: selectedSupplier,
      addressMode,
      selectedWarehouse,
      selectedAgent,
    });
    // 进入订单确认页面
    setOrderStep('confirm');
  };

  const handleSubmitOrder = () => {
    // 生成订单号
    const orderId = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;
    setGeneratedOrderId(orderId);
    console.log("Order submitted", {
      orderId,
      product: product.id,
      quantity,
      totalAmount: product.sourceOriginalPrice * quantity,
    });
    // 进入支付页面
    setOrderStep('payment');
  };

  const handleCancelOrder = () => {
    // 返回选品页面
    setOrderStep('select');
  };

  const handleCloseDialog = () => {
    // 重置所有状态
    setOrderStep('select');
    setGeneratedOrderId("");
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <div key="quick-select-dialog-wrapper" className="fixed inset-0 z-50 flex items-end">
          {/* Backdrop */}
          <motion.div
            key="quick-select-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={orderStep === 'select' ? handleCloseDialog : undefined}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            key="quick-select-content"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-full max-h-[90vh] bg-white rounded-t-[32px] overflow-hidden flex flex-col"
          >
          {/* Header */}
          <div className="bg-white px-5 pt-5 pb-4 relative border-b border-gray-100">
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 bg-[#CCFF00] rounded-xl flex items-center justify-center border border-black/10 flex-shrink-0">
                  <ShoppingCart className="w-5 h-5 text-black" />
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <h3 className="text-[19px] leading-6 font-black text-gray-900 whitespace-nowrap">
                    {orderStep === 'select' && '立即进货'}
                    {orderStep === 'confirm' && '确认订单'}
                    {orderStep === 'payment' && '订单支付'}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-4 text-gray-500 font-medium break-words">
                    {orderStep === 'select' && '选择数量、收货方式和下单地址'}
                    {orderStep === 'confirm' && '请核对订单信息，确认无误后提交'}
                    {orderStep === 'payment' && '选择支付方式完成订单'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseDialog}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 hover:bg-gray-200 transition-all flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Content */}
          {orderStep === 'select' && (
          <div className="flex-1 overflow-y-auto space-y-4 bg-gray-50 px-5 py-4">
            {/* Product Info Card */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              {/* Product Image + Title */}
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
                  <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[15px] font-bold text-gray-900 mb-1 line-clamp-2">{product.name}</h4>
                  
                  {/* SKU - 货号 */}
                  {product.sku && (
                    <p className="text-[9px] text-gray-400 mb-1 font-mono">货号: {product.sku}</p>
                  )}
                  
                  <div className="flex flex-col gap-1">
                    {/* Supplier Info */}
                    {product.supplierAvatar && (
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <div className="flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-full bg-gray-50 border border-gray-200 shrink-0">
                          <ImageWithFallback src={product.supplierAvatar || ''} className="w-3.5 h-3.5 rounded-full object-cover" alt="" />
                          <span className="text-[10px] font-bold text-gray-700 leading-none">{product.supplierWechat || '店长'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-gray-500 font-medium min-w-0">
                          <Building2 className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{product.supplier}</span>
                        </div>
                      </div>
                    )}

                    {/* Tags Row 1: Source Mode, Product Category, Product Type */}
                    <div className="flex flex-wrap gap-1 items-center">
                      {/* Source Mode - 白底灰字筛选器风格 */}
                      {product.sourceMode && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                          {product.sourceMode === 'self' ? '自营囤货' : '一件代发'}
                        </span>
                      )}
                      
                      {/* Product Type Label - 7种动态配色 */}
                      {product.productCategory && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                          product.productCategory === '新品' 
                            ? 'bg-[#CCFF00] text-black'
                            : product.productCategory === '爆款'
                            ? 'bg-red-500 text-white'
                            : product.productCategory === '热销'
                            ? 'bg-orange-500 text-white'
                            : product.productCategory === '促销'
                            ? 'bg-purple-500 text-white'
                            : product.productCategory === '清仓'
                            ? 'bg-blue-500 text-white'
                            : product.productCategory === '预售'
                            ? 'bg-pink-500 text-white'
                            : 'bg-gray-500 text-white'
                        }`}>
                          {product.productCategory}
                        </span>
                      )}
                      
                      {/* Product Type (legacy) - 产品类型配色 */}
                      {!product.productCategory && (() => {
                        // 产品类型 - 统一白底灰字风格
                        const productTypes = [
                          { id: 'all', name: '全部' },
                          { id: 'cross-border', name: '🌏 跨境电商' },
                          { id: 'cps', name: '💰 CPS分销' },
                          { id: 'knowledge', name: '📚 知识付费' },
                          { id: 'medicine', name: '💊 药品保健' },
                          { id: 'normal', name: '📦 普通商品' },
                          { id: 'local-life', name: '🏪 本地生活' },
                          { id: 'business-service', name: '🏢 企业服务' },
                        ];

                        return (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                            {productTypes.find(t => t.id === product.productType)?.name || product.category}
                          </span>
                        );
                      })()}
                      
                      {/* Order Channel - 白底灰字筛选器风格 */}
                      {product.orderChannel && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                          {product.orderChannel}
                        </span>
                      )}
                      
                      {/* Legacy tags */}
                      {product.tags && product.tags.slice(0, 2).map((tag: string) => (
                        <span key={tag} className="text-[10px] px-1 py-0.5 rounded-[2px] font-medium border border-gray-100 bg-white text-gray-500 leading-none">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Tags Row 2: Stock Status */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {/* In Stock */}
                      {product.inStock !== undefined && product.inStock > 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-green-500/20 text-green-600 leading-none">
                          ↑入 {product.inStock}
                        </span>
                      )}
                      {/* Out Stock */}
                      {product.outStock !== undefined && product.outStock > 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-blue-500/20 text-blue-600 leading-none">
                          ↓出 {product.outStock}
                        </span>
                      )}
                      
                      {/* Legacy supply methods - 显示所有进货形式（过滤掉"纯CPS"） */}
                      {product.supplyMethods && product.supplyMethods
                        .filter((method: string) => method !== '纯CPS')
                        .slice(0, 4)
                        .map((method: string) => (
                          <span key={method} className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-black text-[#CCFF00] leading-none border border-[#CCFF00]/30">
                            {method}
                          </span>
                        ))}
                      
                      {/* CPS 平台渠道 - 显示CPS标签（微信CPS、淘宝CPS等）- 使用和进货形式一致的颜色 */}
                      {product.cpsChannels && product.cpsChannels.length > 0 && (
                        <>
                          {product.cpsChannels.slice(0, 6).map((cpsId: string) => {
                            // CPS平台配置 - 显示完整CPS名称
                            const cpsConfig: Record<string, { displayName: string; fullName: string }> = {
                              'wechat_shop': { displayName: '微信CPS', fullName: '微信小店CPS' },
                              'taobao_union': { displayName: '淘宝CPS', fullName: '淘宝联盟CPS' },
                              'jd_union': { displayName: '京东CPS', fullName: '京东联盟CPS' },
                              'pdd_union': { displayName: '拼多多CPS', fullName: '拼多多联盟CPS' },
                              'douyin_union': { displayName: '抖音CPS', fullName: '抖音精选联盟CPS' },
                              'kuaishou_union': { displayName: '快手CPS', fullName: '快手联盟CPS' },
                              'xiaohongshu_union': { displayName: '小红书CPS', fullName: '小红书联盟CPS' },
                              'meituan_union': { displayName: '美团CPS', fullName: '美团联盟CPS' },
                              'suning_union': { displayName: '苏宁CPS', fullName: '苏宁联盟CPS' },
                              'vip_union': { displayName: '唯品会CPS', fullName: '唯品会联盟CPS' },
                              'dewu_union': { displayName: '得物CPS', fullName: '得物联盟CPS' },
                            };
                            const cps = cpsConfig[cpsId];
                            if (!cps) return null;
                            
                            return (
                              <span 
                                key={cpsId} 
                                className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-black text-[#CCFF00] leading-none border border-[#CCFF00]/30"
                                title={cps.fullName}
                              >
                                {cps.displayName}
                              </span>
                            );
                          })}
                          {product.cpsChannels.length > 6 && (
                            <span className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-gray-400 text-white leading-none">
                              +{product.cpsChannels.length - 6}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                    
                    {/* 官方收单渠道Logo - 独立一行 */}
                    {(product as any).officialChannels && (product as any).officialChannels.length > 0 && (
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                        <div className="flex items-center gap-0.5 flex-wrap">
                          {(product as any).officialChannels.slice(0, 5).map((channelId: string) => {
                            const channelConfig: Record<string, { name: string; brandColor: string; shortName: string }> = {
                              'wechat_video': { name: '视频号', brandColor: '#07C160', shortName: '视' },
                              'douyin': { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
                              'pinduoduo': { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
                              'taobao': { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
                              'xiaohongshu': { name: '小红书', brandColor: '#FF2442', shortName: '红' },
                              'platform_miniapp': { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
                              'amazon': { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
                              'aliexpress': { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
                              'ebay': { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
                              'shopee': { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
                              'lazada': { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
                              'wish': { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
                              'independent': { name: '独��站', brandColor: '#6366F1', shortName: '独' },
                              'temu': { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
                            };
                            const channel = channelConfig[channelId];
                            if (!channel) return null;
                            
                            return (
                              <div
                                key={channelId}
                                className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                                style={{ backgroundColor: channel.brandColor }}
                                title={channel.name}
                              >
                                {channel.shortName}
                              </div>
                            );
                          })}
                          {(product as any).officialChannels.length > 5 && (
                            <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                              +{(product as any).officialChannels.length - 5}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {/* Market Stock Alert - 选品中心数据 */}
                    {(product.marketStock !== undefined || product.presaleCount !== undefined) && (
                      <>
                        <div className="flex items-center justify-between text-[9px] bg-red-50 border border-red-200 rounded px-1.5 py-1 mt-0.5">
                          <span className="text-gray-600 font-medium">选品中心</span>
                          <div className="flex items-center gap-1.5">
                            {product.marketStock !== undefined && (
                              <span className="text-gray-700">
                                现货 <span className="font-bold text-black">{product.marketStock}</span>
                              </span>
                            )}
                            {product.presaleCount !== undefined && product.presaleCount > 0 && (
                              <span className="text-red-600">
                                预售 <span className="font-bold">{product.presaleCount}</span>
                              </span>
                            )}
                          </div>
                        </div>
                        {product.presaleCount !== undefined && product.presaleCount > 0 && (
                          <p className="text-[8px] text-red-600 font-bold flex items-center gap-0.5">
                            ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SKU Selection - 规格选择（1688风格） */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-3 border-b border-gray-100 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-gray-900">选择规格</span>
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-gray-600">
                        已选 {Object.values(skuQuantities).reduce((a, b) => a + b, 0)} 件
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-gray-500">按颜色和容量选择本次进货数量</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-1 flex-shrink-0">
                    <button
                      onClick={() => setSkuViewMode('list')}
                      title="列表方式"
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        skuViewMode === 'list'
                          ? 'bg-black text-[#CCFF00]'
                          : 'text-gray-600 hover:bg-white'
                      }`}
                    >
                      <ListIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSkuViewMode('card')}
                      title="图片卡片"
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        skuViewMode === 'card'
                          ? 'bg-black text-[#CCFF00]'
                          : 'text-gray-600 hover:bg-white'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
	              </div>

              {/* 列表视图 */}
              {skuViewMode === 'list' && (
                <div className="p-3 space-y-2">
                  {/* SKU列表行 */}
                  {[
                    { color: '科技蓝', size: '300ml', stock: 560, price: 75, colorCode: '#00D9FF' },
                    { color: '科技蓝', size: '500ml', stock: 1280, price: 68, colorCode: '#00D9FF' },
                    { color: '科技蓝', size: '1000ml', stock: 328, price: 65, colorCode: '#00D9FF' },
                    { color: '霓虹紫', size: '300ml', stock: 422, price: 75, colorCode: '#B833FF' },
                    { color: '霓虹紫', size: '500ml', stock: 856, price: 68, colorCode: '#B833FF' },
                    { color: '霓虹紫', size: '1000ml', stock: 215, price: 65, colorCode: '#B833FF' },
                    { color: '黑客黑', size: '500ml', stock: 2100, price: 68, colorCode: '#1a1a1a' },
                    { color: '赛博红', size: '500ml', stock: 432, price: 68, colorCode: '#FF0055' },
                  ].map((sku, idx) => {
                    const skuKey = `${sku.color}-${sku.size}`;
                    const skuQty = skuQuantities[skuKey] || 0;
                    const subtotal = skuQty * sku.price;
                    const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : 'critical';
                    
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border transition-all ${
                          skuQty > 0
                            ? 'border-[#A6D900] bg-[#F7FFE8]'
                            : 'border-gray-100 bg-white hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className="w-9 h-9 rounded-lg border border-gray-200 flex-shrink-0"
                              style={{ backgroundColor: sku.colorCode }}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] text-gray-900 font-black truncate">{sku.color} · {sku.size}</div>
                              <div className="mt-1 flex items-center gap-1.5">
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  stockStatus === 'abundant'
                                    ? 'bg-green-50 text-green-700'
                                    : stockStatus === 'normal'
                                    ? 'bg-blue-50 text-blue-700'
                                    : stockStatus === 'low'
                                    ? 'bg-orange-50 text-orange-700'
                                    : 'bg-red-50 text-red-600'
                                }`}>
                                  库存 {sku.stock}
                                </span>
                                <span className="text-[10px] text-gray-500">10件起批</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-[10px] text-gray-500">进货价</div>
                            <div className="text-[16px] text-gray-950 font-black leading-5">¥{sku.price}</div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="text-[11px] text-gray-500">
                            小计 <span className="text-gray-950 font-black">¥{subtotal}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: Math.max(0, skuQty - 1)
                                });
                              }}
                              className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-900 text-base font-bold hover:bg-gray-200 active:scale-95 transition-all"
                            >
                              -
                            </button>
                            <input
                              type="number"
                              value={skuQty}
                              onChange={(e) => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: Math.max(0, parseInt(e.target.value) || 0)
                                });
                              }}
                              className="w-14 h-8 px-1 bg-white border border-gray-200 rounded-lg text-center text-[12px] font-black text-gray-900 focus:border-black focus:outline-none"
                            />
                            <button
                              onClick={() => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: skuQty + 1
                                });
                              }}
                              className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-[#CCFF00] text-base font-bold active:scale-95 transition-all"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 卡片视图 */}
              {skuViewMode === 'card' && (
                <div className="p-3 overflow-x-auto">
                  <div className="flex gap-2.5 pb-2">
                  {[
                    { color: '科技蓝', size: '300ml', stock: 560, price: 75, colorCode: '#00D9FF', image: product.image },
                    { color: '科技蓝', size: '500ml', stock: 1280, price: 68, colorCode: '#00D9FF', image: product.image },
                    { color: '科技蓝', size: '1000ml', stock: 328, price: 65, colorCode: '#00D9FF', image: product.image },
                    { color: '霓虹紫', size: '300ml', stock: 422, price: 75, colorCode: '#B833FF', image: product.image },
                    { color: '霓虹紫', size: '500ml', stock: 856, price: 68, colorCode: '#B833FF', image: product.image },
                    { color: '霓虹紫', size: '1000ml', stock: 215, price: 65, colorCode: '#B833FF', image: product.image },
                    { color: '黑客黑', size: '500ml', stock: 2100, price: 68, colorCode: '#1a1a1a', image: product.image },
                    { color: '赛博红', size: '500ml', stock: 432, price: 68, colorCode: '#FF0055', image: product.image },
                  ].map((sku, idx) => {
                    const skuKey = `${sku.color}-${sku.size}`;
                    const skuQty = skuQuantities[skuKey] || 0;
                    const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : 'critical';
                    
                    return (
                      <div
                        key={idx}
	                        className={`flex-shrink-0 w-[148px] p-2.5 rounded-xl border transition-all ${
	                          skuQty > 0
	                            ? 'border-[#A6D900] bg-[#F7FFE8]'
	                            : 'border-gray-100 bg-white hover:bg-gray-50'
	                        }`}
                      >
                        {/* SKU图片 + 标签叠加 */}
                        <div className="relative mb-2">
	                          <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                            <ImageWithFallback 
                              src={sku.image} 
                              alt={`${sku.color} ${sku.size}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {/* 左上：颜色标签 */}
                          <div
                            className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full border-2 border-white shadow-lg"
                            style={{ backgroundColor: sku.colorCode }}
                          />
                          
                          {/* 右上：库存状态 */}
                          <div className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-black shadow-lg ${
                            stockStatus === 'abundant'
                              ? 'bg-green-500 text-white'
                              : stockStatus === 'normal'
                              ? 'bg-blue-500 text-white'
                              : stockStatus === 'low'
                              ? 'bg-orange-500 text-white'
                              : 'bg-red-500 text-white'
                          }`}>
                            {sku.stock}
                          </div>
                          
                          {/* 底部：颜色名称叠加 */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1.5 rounded-b-lg">
                            <div className="text-[11px] text-white font-bold truncate">{sku.color}</div>
                            <div className="text-[9px] text-gray-300">{sku.size}</div>
                          </div>
                        </div>

                        {/* 紧凑信息区 */}
                        <div className="space-y-1.5">
                          {/* 价格行 */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-0.5">
	                              <span className="text-[8px] text-gray-500">¥</span>
	                              <span className="text-[16px] text-gray-950 font-black leading-none">{sku.price}</span>
	                            </div>
	                            <div className="text-[8px] text-gray-500 font-medium">
	                              10件起批
                            </div>
                          </div>

                          {/* 数量选择器 - 紧凑版 */}
	                          <div className="grid grid-cols-[28px_1fr_28px] items-center gap-1 rounded-xl bg-gray-100 p-1">
	                            <button
                              onClick={() => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: Math.max(0, skuQty - 1)
                                });
                              }}
		                              className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-900 text-sm leading-none font-bold hover:bg-white active:scale-95 transition-all"
                            >
	                              <span className="block -mt-px">-</span>
	                            </button>
                            <input
                              type="number"
                              value={skuQty}
                              onChange={(e) => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: Math.max(0, parseInt(e.target.value) || 0)
                                });
                              }}
		                              className="w-full h-7 px-1 bg-white border border-gray-200 rounded-lg text-center text-[12px] leading-7 font-black text-gray-900 focus:border-black focus:outline-none"
                            />
                            <button
                              onClick={() => {
                                setSkuQuantities({
                                  ...skuQuantities,
                                  [skuKey]: skuQty + 1
                                });
                              }}
		                              className="w-7 h-7 bg-black rounded-lg flex items-center justify-center text-[#CCFF00] text-sm leading-none font-bold active:scale-95 transition-all"
                            >
	                              <span className="block -mt-px">+</span>
                            </button>
                          </div>

                          {/* 小计 - 条件显示 */}
                          {skuQty > 0 && (
	                            <div className="pt-1.5 border-t border-gray-100 flex items-center justify-between">
	                              <span className="text-[9px] text-gray-500">小计</span>
	                              <span className="text-[13px] text-gray-950 font-black">
                                ¥{skuQty * sku.price}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  </div>
                </div>
              )}

              {/* 矩阵视图 */}
              {skuViewMode === 'matrix' && (
                <div className="p-3">
                  {/* 矩阵表格：颜色(行) × 尺寸(列) */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className="sticky left-0 z-10 bg-black p-2 text-left">
                            <span className="text-[10px] text-gray-400 font-bold">颜色 \ 规格</span>
                          </th>
                          {['300ml', '500ml', '1000ml'].map(size => (
                            <th key={size} className="p-2 bg-white/5">
                              <span className="text-[11px] text-[#CCFF00] font-bold">{size}</span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { color: '科技蓝', colorCode: '#00D9FF', skus: [
                            { size: '300ml', stock: 560, price: 75 },
                            { size: '500ml', stock: 1280, price: 68 },
                            { size: '1000ml', stock: 328, price: 65 }
                          ]},
                          { color: '霓虹紫', colorCode: '#B833FF', skus: [
                            { size: '300ml', stock: 422, price: 75 },
                            { size: '500ml', stock: 856, price: 68 },
                            { size: '1000ml', stock: 215, price: 65 }
                          ]},
                          { color: '黑客黑', colorCode: '#1a1a1a', skus: [
                            { size: '300ml', stock: 0, price: 75 },
                            { size: '500ml', stock: 2100, price: 68 },
                            { size: '1000ml', stock: 0, price: 65 }
                          ]},
                          { color: '赛博红', colorCode: '#FF0055', skus: [
                            { size: '300ml', stock: 0, price: 75 },
                            { size: '500ml', stock: 432, price: 68 },
                            { size: '1000ml', stock: 0, price: 65 }
                          ]},
                        ].map((colorGroup, idx) => (
                          <tr key={idx} className="border-t border-white/10">
                            <td className="sticky left-0 z-10 bg-black p-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-5 h-5 rounded border border-white/30 flex-shrink-0"
                                  style={{ backgroundColor: colorGroup.colorCode }}
                                />
                                <span className="text-[11px] text-white font-bold whitespace-nowrap">
                                  {colorGroup.color}
                                </span>
                              </div>
                            </td>
                            {colorGroup.skus.map((sku, sIdx) => {
                              const skuKey = `${colorGroup.color}-${sku.size}`;
                              const skuQty = skuQuantities[skuKey] || 0;
                              const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : sku.stock > 0 ? 'critical' : 'out';
                              
                              return (
                                <td key={sIdx} className={`p-1.5 ${skuQty > 0 ? 'bg-[#CCFF00]/10' : 'bg-white/5'}`}>
                                  {sku.stock > 0 ? (
                                    <div className="space-y-1">
                                      {/* 价格 + 库存 */}
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="text-[11px] text-[#CCFF00] font-black">¥{sku.price}</span>
                                        <span className={`text-[8px] px-1 py-0.5 rounded font-bold ${
                                          stockStatus === 'abundant' ? 'bg-green-500/20 text-green-400' :
                                          stockStatus === 'normal' ? 'bg-blue-500/20 text-blue-400' :
                                          stockStatus === 'low' ? 'bg-orange-500/20 text-orange-400' :
                                          'bg-red-500/20 text-red-400'
                                        }`}>
                                          {sku.stock}
                                        </span>
                                      </div>
                                      {/* 数量输入 */}
                                      <input
                                        type="number"
                                        value={skuQty}
                                        onChange={(e) => {
                                          setSkuQuantities({
                                            ...skuQuantities,
                                            [skuKey]: Math.max(0, parseInt(e.target.value) || 0)
                                          });
                                        }}
                                        placeholder="0"
                                        className="w-full h-7 px-1 bg-black border border-white/20 rounded text-center text-[11px] font-bold text-white focus:border-[#CCFF00] focus:outline-none"
                                      />
                                      {/* 快捷按钮 */}
                                      <div className="flex gap-0.5">
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 10 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          10
                                        </button>
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 50 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          50
                                        </button>
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 100 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          100
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-center py-2">
                                      <span className="text-[9px] text-gray-600">无货</span>
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 快捷模式 */}
              {skuViewMode === 'quick' && (
                <div className="p-3 space-y-3">
                  {/* 智能配货建议 */}
                  <div className="bg-[#F7FFE8] border border-[#D8F28A] rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-[#8AA800]" />
                      <span className="text-[12px] font-bold text-gray-900">智能配货建议</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-500ml': 40,
                            '霓虹紫-500ml': 30,
                            '黑客黑-500ml': 20,
                            '赛博红-500ml': 10
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">上次配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">4:3:2:1 经典比例</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-500ml': 50,
                            '霓虹紫-500ml': 30,
                            '黑客黑-500ml': 15,
                            '赛博红-500ml': 5
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">热销配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-red-50 text-red-600 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">畅销款优先分配</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-300ml': 25,
                            '科技蓝-500ml': 25,
                            '霓虹紫-300ml': 25,
                            '霓虹紫-500ml': 25
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">均衡配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">所有规格平均分配</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-1000ml': 50,
                            '霓虹紫-1000ml': 50
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">大容量</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-purple-50 text-purple-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">1000ml优先</p>
                      </button>
                    </div>
                  </div>

                  {/* 批量操作 */}
                  <div className="bg-white border border-gray-100 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-gray-900" />
                      <span className="text-[12px] font-bold text-gray-900">批量操作</span>
                    </div>
                    <div className="space-y-2">
                      {/* 统一设置数量 */}
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="输入数量"
                          className="flex-1 h-9 px-3 bg-white border border-gray-200 rounded-lg text-[12px] font-bold text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none"
                          id="batch-quantity"
                        />
                        <button
                          onClick={() => {
                            const qty = parseInt((document.getElementById('batch-quantity') as HTMLInputElement)?.value || '0');
                            if (qty > 0) {
                              setSkuQuantities({
                                '科技蓝-300ml': qty,
                                '科技蓝-500ml': qty,
                                '科技蓝-1000ml': qty,
                                '霓虹紫-300ml': qty,
                                '霓虹紫-500ml': qty,
                                '霓虹紫-1000ml': qty,
                                '黑客黑-500ml': qty,
                                '赛博红-500ml': qty
                              });
                            }
                          }}
                          className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold transition-all"
                        >
                          全选设置
                        </button>
                      </div>
                      
                      {/* 清空选择 */}
                      <button
                        onClick={() => setSkuQuantities({})}
                        className="w-full py-2 bg-red-50 text-red-600 border border-red-100 rounded-lg text-[11px] font-bold hover:bg-red-100 transition-all"
                      >
                        清空所有选择
                      </button>
                    </div>
                  </div>

                  {/* 当前已选列表 */}
                  {Object.keys(skuQuantities).length > 0 && (
                    <div className="bg-white border border-gray-100 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-bold text-gray-900">当前已选</span>
                        <span className="text-[10px] text-gray-500">
                          共 {Object.values(skuQuantities).reduce((a, b) => a + b, 0)} 件
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
                        {Object.entries(skuQuantities).filter(([_, qty]) => qty > 0).map(([key, qty]) => {
                          const [color, size] = key.split('-');
                          return (
                            <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2 flex-1">
                                <span className="text-[11px] text-gray-900 font-bold">{color}</span>
                                <span className="text-[10px] text-gray-500">{size}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] text-gray-950 font-bold">{qty}件</span>
                                <button
                                  onClick={() => {
                                    const newQty = { ...skuQuantities };
                                    delete newQty[key];
                                    setSkuQuantities(newQty);
                                  }}
                                  className="w-5 h-5 bg-red-500/20 text-red-400 rounded flex items-center justify-center hover:bg-red-500/30 transition-all"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 数据视图 */}
              {skuViewMode === 'analytics' && (
                <div className="p-3 space-y-3">
                  {/* 销售趋势 */}
                  <div className="bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-3">
                      <TruckIcon className="w-4 h-4 text-blue-400" />
                      <span className="text-[12px] font-bold text-white">📈 7天销售趋势</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { sku: '科技蓝 500ml', sales: 850, trend: '+12%', color: '#00D9FF' },
                        { sku: '霓虹紫 500ml', sales: 640, trend: '+8%', color: '#B833FF' },
                        { sku: '黑客黑 500ml', sales: 520, trend: '+15%', color: '#1a1a1a' },
                        { sku: '赛博红 500ml', sales: 380, trend: '+5%', color: '#FF0055' },
                        { sku: '科技蓝 1000ml', sales: 290, trend: '-3%', color: '#00D9FF' },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                              <span className="text-white font-bold">{item.sku}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400">{item.sales}件</span>
                              <span className={`font-bold ${item.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {item.trend}
                              </span>
                            </div>
                          </div>
                          <div className="h-1.5 bg-black rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#CCFF00] to-[#00D9FF] rounded-full transition-all"
                              style={{ width: `${(item.sales / 850) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 库存预警 */}
                  <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-orange-400" />
                      <span className="text-[12px] font-bold text-white">⚠️ 库存预警</span>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { sku: '霓虹紫 1000ml', stock: 215, days: 3, level: 'critical' },
                        { sku: '科技蓝 1000ml', stock: 328, days: 5, level: 'warning' },
                        { sku: '赛博红 500ml', stock: 432, days: 6, level: 'normal' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-black rounded-lg">
                          <div className="flex-1">
                            <div className="text-[11px] text-white font-bold mb-0.5">{item.sku}</div>
                            <div className="text-[9px] text-gray-400">预计{item.days}天售罄</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-white font-bold">{item.stock}件</span>
                            <div className={`w-2 h-2 rounded-full ${
                              item.level === 'critical' ? 'bg-red-500 animate-pulse' :
                              item.level === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                            }`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 利润分析 */}
                  <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                      <span className="text-[12px] font-bold text-white">💰 利润分析</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-black rounded-lg p-2">
                        <div className="text-[9px] text-gray-400 mb-0.5">平均进价</div>
                        <div className="text-[14px] text-white font-black">¥66</div>
                      </div>
                      <div className="bg-black rounded-lg p-2">
                        <div className="text-[9px] text-gray-400 mb-0.5">建议售价</div>
                        <div className="text-[14px] text-[#CCFF00] font-black">¥98</div>
                      </div>
                      <div className="bg-black rounded-lg p-2">
                        <div className="text-[9px] text-gray-400 mb-0.5">毛利率</div>
                        <div className="text-[14px] text-green-400 font-black">48.5%</div>
                      </div>
                      <div className="bg-black rounded-lg p-2">
                        <div className="text-[9px] text-gray-400 mb-0.5">单件利润</div>
                        <div className="text-[14px] text-[#CCFF00] font-black">¥32</div>
                      </div>
                    </div>
                  </div>

                  {/* 推荐补货量 */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-bold text-white">🎯 AI推荐补货</span>
                      <span className="text-[9px] px-2 py-0.5 bg-[#CCFF00]/20 text-[#CCFF00] rounded-full font-bold">
                        基于7天数据
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setSkuQuantities({
                          '科技蓝-500ml': 85,
                          '霓虹紫-500ml': 64,
                          '黑客黑-500ml': 52,
                          '赛博红-500ml': 38,
                          '科技蓝-1000ml': 30,
                          '霓虹紫-1000ml': 25
                        });
                      }}
                      className="w-full py-2.5 bg-gradient-to-r from-[#CCFF00] to-[#00D9FF] text-black rounded-lg text-[12px] font-bold hover:opacity-80 transition-all"
                    >
                      一键采用AI推荐 (294件)
                    </button>
                  </div>
                </div>
              )}

              {/* SKU汇总信息 */}
              <div className="p-3 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-gray-500">
                    已选 <span className="text-gray-950 font-bold">
                      {Object.values(skuQuantities).reduce((a, b) => a + b, 0)}
                    </span> 件
                  </span>
                  <span className="text-gray-900 font-bold">
                    合计: <span className="text-[16px] text-gray-950 font-black">
                      ¥{Object.entries(skuQuantities).reduce((total, [key, qty]) => {
                        const [color, size] = key.split('-');
                        const sku = [
                          { color: '科技蓝', size: '300ml', price: 75 },
                          { color: '科技蓝', size: '500ml', price: 68 },
                          { color: '科技蓝', size: '1000ml', price: 65 },
                          { color: '霓虹紫', size: '300ml', price: 75 },
                          { color: '霓虹紫', size: '500ml', price: 68 },
                          { color: '霓虹紫', size: '1000ml', price: 65 },
                          { color: '黑客黑', size: '500ml', price: 68 },
                          { color: '赛博红', size: '500ml', price: 68 },
                        ].find(s => s.color === color && s.size === size);
                        return total + (sku ? sku.price * qty : 0);
                      }, 0)}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Address Selection */}
	            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
	              <div className="flex items-center justify-between gap-2 mb-3">
	                <div className="flex items-center gap-2 min-w-0">
	                  <MapPin className="w-4 h-4 text-gray-900 flex-shrink-0" />
	                  <span className="text-[14px] font-bold text-gray-900">收货方式</span>
	                  <button
	                    onClick={(e) => {
	                      e.stopPropagation();
	                      setShowAddressHelp(prev => !prev);
	                    }}
	                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
	                      showAddressHelp
	                        ? "bg-black text-[#CCFF00]"
	                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
	                    }`}
	                    title="查看收货方式说明"
	                  >
	                    <HelpCircle className="w-3.5 h-3.5" />
	                  </button>
	                </div>
	                <span className="text-[10px] text-gray-500 font-medium flex-shrink-0">选择本次进货的去向</span>
	              </div>
	              {showAddressHelp && (
	                <div className="mb-3 rounded-xl border border-lime-200 bg-[#F7FFE8] p-3">
	                  <div className="text-[12px] font-black text-gray-900 mb-2">收货方式业务说明</div>
	                  <div className="space-y-1.5 text-[10px] leading-relaxed text-gray-700">
	                    <p><span className="font-bold text-gray-950">补充到云仓：</span>货物进入平台云仓库存，适合统一库存管理和后续多渠道调度。</p>
	                    <p><span className="font-bold text-gray-950">发到我的实体仓：</span>自己的每个收货地址都可作为实体仓，可新增地址并作为后续发货仓。</p>
	                    <p><span className="font-bold text-gray-950">发送到我代理的地址：</span>直接给下级代理补货，可选择代理本人地址或代理客户地址。</p>
	                    <p><span className="font-bold text-gray-950">发送到我的客户地址：</span>适合代客下单或一件代发，需填写终端客户收货信息。</p>
	                  </div>
	                </div>
	              )}
	              <div className="space-y-2">
                {/* Cloud Warehouse */}
                <div
                  onClick={() => setAddressMode("cloud")}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left cursor-pointer ${
                    addressMode === "cloud"
                      ? "border-[#A6D900] bg-[#F7FFE8]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-[#8AA800]" />
                      <h5 className="text-[14px] font-bold text-gray-900">补充到云仓</h5>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-black rounded-full">
                        运费¥0
                      </span>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          addressMode === "cloud"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "cloud" && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500">虚拟库存管理·支持多仓统一调度·实时查看总库存</p>
                  {addressMode === "cloud" && (
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                      {warehouses.map((wh, idx) => {
                        const isProductWarehouse = idx === 0; // 第一个是产品所在仓
                        const shippingCost = isProductWarehouse ? 0 : 15;
                        return (
                          <button
                            key={wh.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWarehouse(wh.id);
                            }}
                            className={`w-full p-2 rounded-lg text-left transition-all ${
                              selectedWarehouse === wh.id
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1 mr-2">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="text-xs font-bold">{wh.name}</span>
                                  {isProductWarehouse && (
                                    <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded">
                                      产品所在仓
                                    </span>
                                  )}
                                  {wh.tag && !isProductWarehouse && (
                                    <span className="px-1.5 py-0.5 bg-gray-200 text-gray-700 text-[8px] font-bold rounded">
                                      {wh.tag}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] opacity-70">{wh.address}</p>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                {isProductWarehouse ? (
                                  <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-black rounded-full">
                                    运费¥0
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-black rounded-full">
                                    运费¥{shippingCost}
                                  </span>
                                )}
                                {selectedWarehouse === wh.id && <Check className="w-4 h-4 text-[#CCFF00]" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Physical Warehouse */}
                <div
                  onClick={() => setAddressMode("physical")}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left cursor-pointer ${
                    addressMode === "physical"
                      ? "border-[#A6D900] bg-[#F7FFE8]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
	                  <div className="flex items-start justify-between mb-2">
	                    <div className="flex items-center gap-2">
	                      <Warehouse className="w-5 h-5 text-blue-600" />
	                      <h5 className="text-[14px] font-bold text-gray-900">发到我的实体仓</h5>
	                    </div>
	                    <div className="flex items-center gap-2">
	                      <button
	                        onClick={(e) => {
	                          e.stopPropagation();
	                          setAddressMode("physical");
	                          setAddAddressMode('physical');
		                          setNewAddress({
		                            name: "",
		                            phone: "",
		                            address: "",
		                            isDefault: false
		                          });
                              const generatedWarehouseCode = generateWarehouseCode();
                              setWarehouseMeta({
                                ...generatedWarehouseCode,
                                tag: "家",
                                customTag: ""
                              });
		                          setPasteText("");
		                          setShowAddAddressDialog(true);
		                        }}
		                        className="h-8 px-3 rounded-full bg-black text-[#CCFF00] text-[11px] font-black flex items-center gap-1.5 active:scale-95 transition-all shadow-sm border border-black"
	                      >
		                        <Plus className="w-3.5 h-3.5" />
		                        新增实体仓
	                      </button>
	                      <div
	                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
	                          addressMode === "physical"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "physical" && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500">每个你的收货地址都是你的虚拟实体仓</p>
                  {addressMode === "physical" && (
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
	                      {physicalWarehouses.map((wh) => (
	                        <button
                          key={wh.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPhysicalWarehouse(wh.id);
                          }}
                          className={`w-full p-2 rounded-lg text-left transition-all ${
                            selectedPhysicalWarehouse === wh.id
                              ? "bg-black text-[#CCFF00]"
                              : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-2">
	                              <div className="flex items-center gap-2 mb-0.5">
	                                <span className="text-xs font-bold">{wh.name}</span>
	                                <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black ${
	                                  selectedPhysicalWarehouse === wh.id
	                                    ? "bg-[#CCFF00]/15 text-[#CCFF00]"
	                                    : "bg-blue-50 text-blue-700"
	                                }`}>
	                                  {wh.tag}
	                                </span>
	                              </div>
	                              <p className="text-[10px] opacity-70 mb-0.5">{wh.address}</p>
	                              <div className="flex items-center gap-2 text-[10px]">
	                                <span className={selectedPhysicalWarehouse === wh.id ? "text-[#CCFF00]/80" : "text-blue-600"}>{wh.contact}</span>
	                                <span className="opacity-50">|</span>
	                                <span className="font-mono opacity-70">{wh.code}</span>
	                              </div>
	                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-black rounded-full">
                                运费¥25
                              </span>
                              {selectedPhysicalWarehouse === wh.id && <Check className="w-4 h-4 text-[#CCFF00]" />}
                            </div>
	                          </div>
	                        </button>
	                      ))}
		                      <p className="px-1 text-[10px] text-gray-500 leading-relaxed">
		                        新增的收货地址会自动作为你的实体仓，用于后续进货发货选择。
		                      </p>
	                    </div>
	                  )}
                </div>

                {/* Agent Address - 完整的代理选择交互 */}
	                <div
	                  onClick={() => setAddressMode("agent")}
	                  className={`w-full p-3 rounded-xl border transition-all text-left cursor-pointer ${
	                    addressMode === "agent"
	                      ? "border-[#A6D900] bg-[#F7FFE8]"
	                      : "border-gray-200 bg-white hover:bg-gray-50"
	                  }`}
	                >
		                  <div className="flex items-start justify-between mb-1.5">
		                    <div className="flex items-center gap-1.5">
		                      <Users className="w-4 h-4 text-[#8AA800]" />
		                      <h5 className="text-[13px] font-black text-gray-900">发送到我代理的地址</h5>
		                    </div>
		                    <div className="flex items-center gap-1.5">
		                      {selectedAgent && (
		                        <span className="max-w-[86px] truncate px-1.5 py-0.5 bg-lime-100 text-[#668000] text-[9px] font-black rounded-full">
		                          {getAgentDisplayName(findAgentById(agentsTree, selectedAgent)?.name || "")}
		                        </span>
		                      )}
		                      <div
	                        className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center flex-shrink-0 ${
	                          addressMode === "agent"
	                            ? "border-black bg-black"
	                            : "border-gray-300"
	                        }`}
	                      >
	                        {addressMode === "agent" && <Check className="w-2.5 h-2.5 text-[#CCFF00]" />}
	                      </div>
	                    </div>
	                  </div>
		                  <p className="text-[10px] text-gray-500">选择下级代理，可发代理本人地址或代理客户地址。</p>
	                  
	                  {/* 代理选择展开内容 */}
	                  {addressMode === "agent" && (
	                    <div className="mt-2 pt-2 border-t border-gray-100 space-y-2">
		                      <div className="rounded-lg bg-white border border-gray-100 p-2 space-y-1.5">
		                        <div className="flex items-center justify-between">
		                          <span className="text-[11px] font-black text-gray-900">选择代理</span>
		                          <span className="text-[9px] text-gray-500">共 {filteredAgents.length} 位</span>
		                        </div>
		                      {/* 搜索框 */}
		                      <div className="relative">
		                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
		                        <input
	                          type="text"
	                          placeholder="搜索代理姓名、电话、地址..."
	                          value={searchQuery}
	                          onChange={(e) => setSearchQuery(e.target.value)}
		                          className="w-full pl-8 pr-2.5 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none transition-colors"
		                        />
		                      </div>
		                      </div>
		                      
		                      {/* 代理列表 - 完整展开，无滚动限制 */}
		                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-1.5">
	                        <div className="space-y-1">
                          {filteredAgents.length > 0 ? (
                            filteredAgents.map(agent => renderAgentNode(agent, 0))
                          ) : (
                            <div className="text-center py-8 text-gray-500 text-[12px]">
                              <Users className="w-8 h-8 mx-auto mb-2 opacity-30" />
                              <p>未找到匹配的代理</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Customer Address - 智能客户地址管理 */}
                <div
                  onClick={() => setAddressMode("customer")}
                  className={`w-full p-3 rounded-xl border transition-all text-left cursor-pointer ${
                    addressMode === "customer"
                      ? "border-[#A6D900] bg-white shadow-[0_0_0_2px_rgba(204,255,0,0.14)]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                        <MapPin className="w-4 h-4 text-[#FF6B35]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-[13px] font-black text-gray-900">发送到我的客户地址</h5>
                          <span className="rounded-full bg-orange-50 px-1.5 py-0.5 text-[9px] font-black text-orange-700">
                            运费¥22
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] font-bold text-gray-500">直接发给终端客户 · 支持历史客户和地址识别</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          addressMode === "customer"
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "customer" && <Check className="w-3 h-3 text-black" />}
                      </div>
                    </div>
                  </div>
                  {selectedCustomer && (
                    <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-orange-50 px-2 py-1">
                      <User className="w-3 h-3 text-[#FF6B35]" />
                      <span className="text-[11px] text-[#FF6B35] font-bold">
                        {customerDatabase.find(c => c.id === selectedCustomer)?.realName}
                      </span>
                    </div>
                  )}
                  
                  {/* 客户地址展开内容 */}
                  {addressMode === "customer" && (
                    <div className="mt-3 border-t border-gray-100 pt-3 space-y-3" onClick={(e) => e.stopPropagation()}>
                      {/* 统一搜索输入框 - 支持搜索客户和粘贴地址 */}
                      <div className="rounded-xl border border-gray-200 bg-gray-50 p-2.5">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <label className="flex min-w-0 items-center gap-1.5">
                            <Search className="w-3.5 h-3.5 text-[#8AA800]" />
                            <span className="text-[11px] font-black text-gray-900">客户信息或收货地址</span>
                          </label>
                          <span className="shrink-0 text-[9px] px-1.5 py-0.5 bg-lime-100 text-[#668000] rounded font-bold">
                            {customerDatabase.length}位历史客户
                          </span>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-white p-2">
                          <textarea
                            value={replenishAddress}
                            onChange={(e) => {
                              setReplenishAddress(e.target.value);
                            }}
                            placeholder="输入姓名/手机号，或粘贴完整收货地址"
                            className="w-full h-[58px] bg-transparent text-[12px] leading-relaxed text-gray-900 placeholder-gray-400 focus:outline-none resize-none"
                          />
                          <div className="mt-1 flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
                            <span className="truncate text-[9px] font-bold text-gray-400">
                              可粘贴：姓名 手机号 省市区 详细地址
                            </span>
                            <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              onClick={() => {
                                setCustomerSearchQuery(replenishAddress);
                              }}
                              className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[10px] font-black text-blue-600 transition-all hover:bg-blue-100"
                            >
                              搜索
                            </button>
                            <button
                              onClick={() => {
                                parseCustomerAddress(replenishAddress);
                              }}
                              className="rounded-lg border border-lime-200 bg-lime-50 px-2.5 py-1.5 text-[10px] font-black text-[#668000] transition-all hover:bg-lime-100"
                            >
                              识别
                            </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 客户匹配结果 - 当输入内容时自动显示 */}
                      {replenishAddress.trim() && filteredCustomers.length > 0 && (
                        <div className="rounded-lg bg-white border border-gray-100 p-2 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-gray-900">匹配到历史客户</span>
                            <span className="text-[9px] text-gray-500">共 {filteredCustomers.length} 位</span>
                          </div>

                          {/* 客户列表 */}
                          <div className="max-h-[188px] overflow-y-auto rounded-lg bg-gray-50 border border-gray-100 p-1.5 space-y-1">
                            {filteredCustomers.map((customer) => {
                              // 判断地址是否匹配
                              const addressMatches = parsedAddress && parsedAddress.phone && 
                                customer.phone.includes(parsedAddress.phone.slice(-4));
                              const isNewAddress = parsedAddress && parsedAddress.detailAddress && 
                                !customer.address.includes(parsedAddress.detailAddress);
                              
                              return (
                                <button
                                  key={customer.id}
                                  onClick={() => handleSelectCustomer(customer)}
                                  className={`w-full p-2 rounded-lg text-left transition-all ${
                                    selectedCustomer === customer.id
                                      ? 'bg-[#F7FFE8] border border-[#A6D900] shadow-sm'
                                      : 'bg-white border border-gray-200 hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-start gap-2">
                                    <div className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                                      selectedCustomer === customer.id ? "bg-black border-black" : "bg-gray-100 border-gray-200"
                                    }`}>
                                      <span className={`text-[11px] font-black ${
                                        selectedCustomer === customer.id ? "text-[#CCFF00]" : "text-gray-800"
                                      }`}>
                                        {(customer.realName || customer.wechatName).slice(0, 1)}
                                      </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1 min-w-0 whitespace-nowrap overflow-hidden">
                                        <span className={`text-[12px] font-black flex-shrink-0 ${
                                          selectedCustomer === customer.id ? "text-gray-950" : "text-gray-900"
                                        }`}>
                                          {customer.wechatName}
                                        </span>
                                        <span className="text-[10px] text-gray-400 flex-shrink-0">{customer.realName}</span>
                                        <span className="text-gray-300 flex-shrink-0">|</span>
                                        <span className="text-[10px] text-gray-500 flex-shrink-0">{customer.phone}</span>
                                        {addressMatches && !isNewAddress && (
                                          <span className="ml-auto px-1.5 py-0.5 bg-green-50 text-green-600 text-[8px] font-black rounded-full flex-shrink-0">
                                            地址匹配
                                          </span>
                                        )}
                                        {isNewAddress && (
                                          <span className="ml-auto px-1.5 py-0.5 bg-orange-50 text-orange-700 text-[8px] font-black rounded-full flex-shrink-0">
                                            新地址
                                          </span>
                                        )}
                                      </div>

                                      <div className="mt-1 text-[10px] text-gray-500 leading-relaxed line-clamp-1">
                                        {customer.address}
                                      </div>

                                      <div className="mt-1.5 flex items-center gap-1.5 min-w-0 whitespace-nowrap overflow-hidden">
                                        {customer.tags.slice(0, 2).map(tag => (
                                          <span 
                                            key={tag}
                                            className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] font-bold rounded-full flex-shrink-0"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                        <span className="text-[9px] text-gray-500 flex-shrink-0">
                                          订单{customer.orderCount}
                                        </span>
                                        <span className="text-gray-300 flex-shrink-0">·</span>
                                        <span className="text-[9px] text-gray-500 flex-shrink-0">
                                          消费¥{(customer.totalSpent / 100).toFixed(0)}
                                        </span>
                                      </div>
                                    </div>

                                    {/* 选中标识 */}
                                    {selectedCustomer === customer.id && (
                                      <div className="w-[18px] h-[18px] rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                                        <Check className="w-3 h-3 text-[#CCFF00]" />
                                      </div>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 新客户提示 - 当有智能识别结果但未匹配到客户时 */}
                      {replenishAddress.trim() && parsedAddress && parsedAddress.confidence > 0.5 && filteredCustomers.length === 0 && (
                        <div className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/30 rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <UserPlus className="w-4 h-4 text-green-400" />
                            <span className="text-[11px] font-bold text-gray-900">新客户</span>
                            <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[8px] font-bold rounded">
                              将自动添加
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-300">
                            未找到匹配的历史客户，确认订单后将自动添加到客户库
                          </div>
                        </div>
                      )}

                      {/* 智能识别结果展示 */}
                      {parsedAddress && parsedAddress.confidence > 0 && (
                        <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                            <span className="text-[11px] font-bold text-gray-900">✨ 智能识别结果</span>
                            <span className="text-[9px] px-1.5 py-0.5 bg-[#CCFF00]/20 text-[#CCFF00] rounded font-bold">
                              置信度 {Math.round(parsedAddress.confidence * 100)}%
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {parsedAddress.name && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">收货人</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.name}</div>
                              </div>
                            )}
                            {parsedAddress.phone && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">联系电话</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.phone}</div>
                              </div>
                            )}
                            {parsedAddress.province && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">省份</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.province}</div>
                              </div>
                            )}
                            {parsedAddress.city && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">城市</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.city}</div>
                              </div>
                            )}
                            {parsedAddress.district && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">区/县</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.district}</div>
                              </div>
                            )}
                            {parsedAddress.detailAddress && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100 col-span-2">
                                <div className="text-[9px] text-gray-400 mb-0.5">详细地址</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.detailAddress}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Expected Delivery Time */}
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[13px] text-gray-900 font-bold">预计到货时间</span>
                </div>
                <span className="text-[14px] text-[#CCFF00] font-black">明天 15:00</span>
              </div>
              <p className="text-[11px] text-gray-400">
                预计补货后总库存: {product.stock + quantity} 件
              </p>
            </div>
          </div>
          )}

          {/* 订单确认页面 */}
          {orderStep === 'confirm' && (
            <OrderConfirmView
              product={product}
              quantity={quantity}
              addressMode={addressMode}
              selectedWarehouse={selectedWarehouse}
              selectedPhysicalWarehouse={selectedPhysicalWarehouse}
              selectedAgent={selectedAgent}
              cloudWarehouses={warehouses}
              physicalWarehouses={physicalWarehouses}
              mockAgents={mockAgents}
              onCancel={handleCancelOrder}
              onSubmit={handleSubmitOrder}
            />
          )}

          {/* 支付页面 */}
          {orderStep === 'payment' && (
            <PaymentView
              orderId={generatedOrderId}
              product={product}
              quantity={quantity}
              totalAmount={product.sourceOriginalPrice * quantity}
              onClose={handleCloseDialog}
            />
          )}

          {/* Footer - 仅在选品阶段显示 */}
          {orderStep === 'select' && (
          <div className="border-t border-gray-100 bg-white">
            {/* Action Buttons */}
            <div className="flex items-center gap-3 px-5 py-3">
              {/* 左侧：已选商品数量图标 */}
              <div className="relative flex-shrink-0">
                <div className="flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-gray-900" />
                </div>
                {/* 数量角标 */}
                <div className="absolute -top-1.5 -right-1.5 bg-[#CCFF00] text-black text-[11px] font-black px-2 py-0.5 rounded-full shadow-lg min-w-[22px] text-center border-2 border-white">
                  1
                </div>
              </div>
              
              {/* 中间：价格信息 + 明细按钮 */}
              <div className="flex-1 min-w-0 flex items-center gap-2">
                {/* 价格摘要 */}
                <div className="flex-1 min-w-0">
                  <div className="mb-1 flex items-baseline gap-2">
                    <span className="text-[11px] text-gray-500">应付合计</span>
                    <span className="text-gray-950 text-base font-bold font-mono">¥{totalCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[11px] text-gray-500">含运费</span>
                    <span className="text-green-600 text-sm font-bold">{shippingFee > 0 ? `¥${shippingFee}` : "免运费"}</span>
                  </div>
                </div>
                
                {/* 明细按钮 */}
                <button
                  onClick={() => setShowOrderDetail(true)}
                  className="mx-1 flex shrink-0 items-center gap-1 px-2 py-1 text-xs font-bold text-gray-900 transition-all hover:opacity-80 active:scale-95"
                >
                  <span className="text-xs text-gray-900 font-bold">明细</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-900" />
                </button>
              </div>
              
              {/* 右侧：立即进货按钮 */}
              <button
                onClick={handleConfirm}
                className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-black px-5 text-sm font-black text-[#CCFF00] shadow-sm transition-all active:scale-95"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>立即进货</span>
              </button>
            </div>
          </div>
          )}
        </motion.div>
        
        {/* 添加地址对话框 */}
	        <AddAddressDialog
	          open={showAddAddressDialog}
			          onClose={() => {
			            setShowAddAddressDialog(false);
			            setNewAddress({ name: "", phone: "", address: "", isDefault: false });
                  setWarehouseMeta({ code: "", fullCode: "", tag: "家", customTag: "" });
			            setPasteText("");
			          }}
	          title={addAddressMode === 'physical' ? '新增实体仓地址' : '添加新地址'}
	          subtitle={addAddressMode === 'physical' ? '填写自己的收货地址，保存后自动作为实体仓' : '填写或粘贴完整地址信息'}
	          defaultLabel={addAddressMode === 'physical' ? '设为默认实体仓' : '设为默认地址'}
	          confirmText={addAddressMode === 'physical' ? '确认添加实体仓' : '确认添加'}
	          newAddress={newAddress}
	          setNewAddress={setNewAddress}
		          pasteText={pasteText}
		          setPasteText={setPasteText}
		          warehouseMeta={addAddressMode === 'physical' ? warehouseMeta : undefined}
		          setWarehouseMeta={addAddressMode === 'physical' ? setWarehouseMeta : undefined}
		          onSmartPaste={applySmartPaste}
		          onConfirm={() => {
		            if (addAddressMode === 'physical') {
		              const warehouseId = `physical-${Date.now()}`;
		              const maskedPhone = newAddress.phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
		              const warehouseName = newAddress.isDefault ? "默认实体仓" : `${newAddress.name}的实体仓`;
                  const generatedWarehouseCode = warehouseMeta.code ? warehouseMeta : generateWarehouseCode();
                  const warehouseTag = warehouseMeta.tag === "自定义"
                    ? warehouseMeta.customTag.trim() || "自定义"
                    : warehouseMeta.tag;
		              setPhysicalWarehouses(prev => [
		                {
		                  id: warehouseId,
		                  code: generatedWarehouseCode.code,
		                  fullCode: generatedWarehouseCode.fullCode,
		                  tag: warehouseTag,
		                  name: warehouseName,
		                  address: newAddress.address,
		                  contact: `${newAddress.name} ${maskedPhone}`,
	                },
	                ...prev,
	              ]);
	              setSelectedPhysicalWarehouse(warehouseId);
	              setAddressMode("physical");
	            } else {
	              console.log("新增地址:", newAddress);
	            }
		          }}
		        />
        
        {/* 订单明细对话框 */}
        <OrderDetailDialog
          open={showOrderDetail}
          onClose={() => setShowOrderDetail(false)}
          flow="purchase"
          status="待确认"
          orderId="提交后生成订单号"
          paymentMethod="账户余额"
          accountBalance={12800}
          unitPrice={currentSupplier.price}
          product={product}
          quantity={quantity}
          shippingFee={shippingFee}
        />
        </div>
      )}
    </AnimatePresence>
  );
}
