import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  ShoppingCart,
  Star,
  Plus,
  Zap,
  Droplet,
  Leaf,
  X,
  MapPin,
  Calendar,
  Clock,
  QrCode,
  ChevronLeft,
  ArrowRight,
  Building2,
  Info,
  CheckCircle,
  ShieldCheck
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

const categories = ["仪器溶脂", "外用减脂", "营养刷脂"];

// Icon mapping for categories
const categoryIcons: Record<string, React.ElementType> = {
  "仪器溶脂": Zap,
  "外用减脂": Droplet,
  "营养刷脂": Leaf
};

const products = [
  // 仪器溶脂 - ONDA Face
  {
    id: 101,
    title: "ONDA 面部单部位体验",
    subtitle: "苹果肌/口角/下颌/面颊",
    price: "999",
    originalPrice: "1980",
    rating: "5.0",
    sales: "1000+",
    image: "https://images.unsplash.com/photo-1722350766824-f8520e9676ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYWVzdGhldGljJTIwZmFjaWFsJTIwdHJlYXRtZW50JTIwd29tYW4lMjBjbG9zaW5nJTIwZXllc3xlbnwxfHx8fDE3Njk1NDA0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "新人首单",
    type: "仪器溶脂"
  },
  {
    id: 102,
    title: "ONDA 面部精雕(3部位)",
    subtitle: "3次疗程 打造小V脸",
    price: "2,980",
    originalPrice: "5980",
    rating: "4.9",
    sales: "500+",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwcm9maWxlJTIwYmVhdXR5fGVufDF8fHx8MTc2OTU0MDQxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "超值套餐",
    type: "仪器溶脂"
  },
  {
    id: 103,
    title: "ONDA 面部全脸通卡",
    subtitle: "全脸部位任选 3次疗程",
    price: "5,980",
    originalPrice: "11980",
    rating: "4.9",
    sales: "200+",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNphWwlMjBjb250b3VyaW5nfGVufDF8fHx8MTc2OTU0MDQxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "全脸抗衰",
    type: "仪器溶脂"
  },
  
  // 仪器溶脂 - ONDA Body
  {
    id: 104,
    title: "ONDA 手臂塑形(3次)",
    subtitle: "针对拜拜肉/蝴蝶袖",
    price: "2,980",
    originalPrice: "5980",
    rating: "4.8",
    sales: "300+",
    image: "https://images.unsplash.com/photo-1616394585250-8b4d8c7b8c7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcm0lMjBzbGlbW1pbmclMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzY5NTQwNDE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "仪器溶脂"
  },
  {
    id: 105,
    title: "ONDA 副乳消脂(3次)",
    subtitle: "消除腋下赘肉",
    price: "3,980",
    originalPrice: "6980",
    rating: "4.8",
    sales: "150+",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhc2hpb24lMjBtb2RlbHxlbnwxfHx8fDE3Njk1NDA0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "仪器溶脂"
  },
  {
    id: 106,
    title: "ONDA 腰腹精雕(3次)",
    subtitle: "针对小肚腩/水桶腰",
    price: "3,980",
    originalPrice: "7980",
    rating: "4.9",
    sales: "800+",
    image: "https://images.unsplash.com/photo-1657961940670-5eb629703240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdhaXN0JTIwc2xpbW1pbmclMjBib2R5JTIwY29udG91cmluZyUyMHRyZWF0bWVudHxlbnwxfHx8fDE3Njk1NDA0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "马甲线必选",
    type: "仪器溶脂"
  },
  {
    id: 107,
    title: "ONDA 妈妈臀改善(3次)",
    subtitle: "提臀塑形 改善假胯宽",
    price: "2,980",
    originalPrice: "5980",
    rating: "4.8",
    sales: "400+",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB3b3Jrb3V0JTIwd29tYW58ZW58MXx8fHwxNzY5NTQwNDE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "仪器溶脂"
  },
  {
    id: 108,
    title: "ONDA 大腿环吸级(3次)",
    subtitle: "紧致大腿线条 改善橘皮",
    price: "5,980",
    originalPrice: "12800",
    rating: "4.9",
    sales: "600+",
    image: "https://images.unsplash.com/photo-1708966847287-1eab5e87686b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRoaWdoJTIwbGVnJTIwdHJlYXRtZW50JTIwYmVhdXR5JTIwc3BhfGVufDF8fHx8MTc2OTU0MDQyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "大象腿克星",
    type: "仪器溶脂"
  },
  {
    id: 109,
    title: "ONDA 后背薄背(3次)",
    subtitle: "打造少女背 消除富贵包",
    price: "5,980",
    originalPrice: "11800",
    rating: "4.7",
    sales: "100+",
    image: "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJhY2slMjBtYXNzYWdlJTIwYmVhdXR5JTIwdHJlYXRtZW50fGVufDF8fHx8MTc2OTU0MDQzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "仪器溶脂"
  },

  // 外用减脂
  {
    id: 201,
    title: "紧致塑形美体霜",
    subtitle: "消除水肿 提拉紧致",
    price: "399",
    originalPrice: "599",
    rating: "4.7",
    sales: "1000+",
    image: "https://images.unsplash.com/photo-1753945967432-5a520d796e1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGltbWluZyUyMGNyZWFtJTIwYmVhdXR5JTIwcHJvZHVjdCUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "新品",
    type: "外用减脂"
  },
  {
    id: 202,
    title: "咖啡因燃脂身体乳",
    subtitle: "运动前涂抹 效果加倍",
    price: "199",
    originalPrice: "299",
    rating: "4.6",
    sales: "3000+",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxib2R5JTIwbG90aW9ufGVufDF8fHx8MTc2OTUzMzg4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "外用减脂"
  },

  // 营养刷脂
  {
    id: 301,
    title: "排毒养颜绿瘦饮",
    subtitle: "阻断糖分 油脂克星",
    price: "299",
    originalPrice: "499",
    rating: "4.8",
    sales: "5000+",
    image: "https://images.unsplash.com/photo-1623002071634-54590669fe3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZ3JlZW4lMjBzbW9vdGhpZSUyMGdsYXNzfGVufDF8fHx8MTc2OTUxMjg2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "热销 TOP1",
    type: "营养刷脂"
  },
  {
    id: 302,
    title: "每日坚果代餐棒",
    subtitle: "饱腹低卡 0蔗糖",
    price: "89",
    originalPrice: "129",
    rating: "4.9",
    sales: "8000+",
    image: "https://images.unsplash.com/photo-1576402187658-44ca7d2c2c52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMHNhbGFkJTIwcGxhdGUlMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzY5NTMwOTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "",
    type: "营养刷脂"
  }
];

export function MiniWeightMall() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const filteredProducts = products.filter(product => {
    const matchesCategory = product.type === activeCategory;
    const matchesSearch = product.title.includes(searchQuery) || product.subtitle.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="h-full bg-white flex flex-col pb-24">
      {/* Search Header */}
      <div className="p-4 sticky top-0 bg-white/95 backdrop-blur z-10">
        <div className="relative">
           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
           <input 
             type="text" 
             placeholder="搜索减脂方案、产品..." 
             className="w-full bg-gray-50 rounded-full py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-[#CCFF00] transition-all"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
      </div>

      {/* Segmented Control Categories - Optimized Design */}
      <div className="px-4 mb-6">
         <div className="flex bg-gray-100/80 backdrop-blur-sm p-1.5 rounded-full relative isolate shadow-inner border border-gray-200/50">
            {categories.map((cat) => {
               const isActive = activeCategory === cat;
               const Icon = categoryIcons[cat];
               return (
                  <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`flex-1 relative py-2.5 text-xs font-bold transition-colors z-10 flex items-center justify-center gap-1.5 
                       ${isActive ? 'text-[#CCFF00]' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                     {isActive && (
                        <motion.div
                           layoutId="activeTab"
                           className="absolute inset-0 bg-black rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.15)] -z-10"
                           transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                     )}
                     <Icon className={`w-3.5 h-3.5 ${isActive ? 'fill-current' : ''}`} />
                     <span className="relative z-10">{cat}</span>
                  </button>
               );
            })}
         </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-20">
         <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
               <div 
                 key={product.id} 
                 onClick={() => setSelectedProduct(product)}
                 className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all animate-in fade-in zoom-in-95 duration-300 cursor-pointer active:scale-95"
               >
                  <div className="aspect-square bg-gray-100 relative overflow-hidden">
                     <ImageWithFallback 
                        src={product.image} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                     />
                     {product.tag && (
                        <div className="absolute top-2 left-2 bg-[#CCFF00] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                           {product.tag}
                        </div>
                     )}
                     {/* Category badge on image */}
                     <div className="absolute bottom-2 right-2 bg-black/40 backdrop-blur text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {product.type}
                     </div>
                  </div>
                  <div className="p-3">
                     <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{product.title}</h3>
                     <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{product.subtitle}</p>
                     
                     <div className="flex items-center gap-1 mt-2 mb-2">
                        <Star className="w-3 h-3 text-orange-400 fill-current" />
                        <span className="text-[10px] font-bold text-gray-700">{product.rating}</span>
                        <span className="text-[10px] text-gray-400 scale-75 origin-left">已售{product.sales}</span>
                     </div>
                     
                     <div className="flex justify-between items-center">
                        <div>
                           <span className="text-xs font-bold text-[#CCFF00] bg-black px-1 rounded mr-1">¥</span>
                           <span className="font-black text-lg font-mono">{product.price}</span>
                        </div>
                        <button className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 active:scale-90 transition-all shadow-md">
                           <Plus className="w-4 h-4" />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>
         
         {/* Empty State */}
         {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
               <Search className="w-8 h-8 mb-2 opacity-50" />
               <p className="text-xs">该分类下暂无产品</p>
            </div>
         )}
      </div>

      {/* Product Purchase Page Overlay */}
      <AnimatePresence>
         {selectedProduct && (
            <motion.div 
               initial={{ opacity: 0, y: "100%" }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: "100%" }}
               transition={{ type: "spring", damping: 25, stiffness: 200 }}
               className="fixed inset-0 z-50 bg-gray-50 flex flex-col"
            >
               {/* Detail Header */}
               <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
                  <button 
                     onClick={() => setSelectedProduct(null)}
                     className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100"
                  >
                     <ChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="font-bold text-sm">商品详情</span>
                  <button className="w-8 h-8 flex items-center justify-center">
                     <ShoppingCart className="w-5 h-5 text-gray-600" />
                  </button>
               </div>

               {/* Detail Content */}
               <div className="flex-1 overflow-y-auto pb-8">
                  {/* Image & Title */}
                  <div className="bg-white pb-6 mb-3">
                     <div className="aspect-square w-full relative mb-4">
                        <ImageWithFallback 
                           src={selectedProduct.image} 
                           className="w-full h-full object-cover"
                        />
                     </div>
                     <div className="px-4">
                        <div className="flex items-center gap-2 mb-2">
                           <span className="text-2xl font-black font-mono">¥{selectedProduct.price}</span>
                           <span className="text-sm text-gray-400 line-through">¥{selectedProduct.originalPrice}</span>
                           <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              限时特惠
                           </span>
                        </div>
                        <h2 className="text-xl font-bold mb-2 text-gray-900 leading-tight">{selectedProduct.title}</h2>
                        <p className="text-sm text-gray-500 mb-4">{selectedProduct.subtitle}</p>
                        
                        <div className="flex items-center gap-4 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                           <div className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-[#CCFF00] fill-black" />
                              <span>正品保障</span>
                           </div>
                           <div className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-[#CCFF00] fill-black" />
                              <span>极速退款</span>
                           </div>
                           <div className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-[#CCFF00] fill-black" />
                              <span>专业医师</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Booking Info / Service Details */}
                  <div className="bg-white p-4 mb-3 space-y-4">
                     <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-4 bg-[#CCFF00] rounded-full"></div>
                        <h3 className="font-bold text-sm">服务信息</h3>
                     </div>

                     {/* Hospital Selection (View Only) */}
                     <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                           <Building2 className="w-4 h-4 text-blue-500" />
                        </div>
                        <div className="flex-1">
                           <div className="text-xs text-gray-400 mb-1">适用门店</div>
                           <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                              <div>
                                 <div className="font-bold text-sm">选择适用门店</div>
                                 <div className="text-[10px] text-gray-400 mt-0.5">购买后可选择全部门店</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-400" />
                           </div>
                        </div>
                     </div>

                     {/* Frequency Reminder */}
                     <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                           <Info className="w-4 h-4 text-orange-500" />
                        </div>
                        <div className="flex-1">
                           <div className="text-xs text-gray-400 mb-1">治疗建议</div>
                           <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 text-orange-700">
                              <div className="font-bold text-xs flex items-center gap-1 mb-1">
                                 <Clock className="w-3 h-3" />
                                 建议周期：1个月/次
                              </div>
                              <p className="text-[10px] opacity-80 leading-relaxed">
                                 专家建议每月进行一次治疗以维持最佳效果。购买后我们将为您推送周期提醒。
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Product Details Text */}
                  <div className="bg-white p-4">
                     <div className="flex items-center gap-2 mb-4">
                        <div className="w-1 h-4 bg-[#CCFF00] rounded-full"></div>
                        <h3 className="font-bold text-sm">项目详情</h3>
                     </div>
                     <div className="text-sm text-gray-600 leading-relaxed space-y-4">
                        <p>ONDA 酷波是新一代无创微波溶脂技术，针对局部脂肪堆积、橘皮组织及皮肤松弛有显著改善效果。</p>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                           <h4 className="font-bold text-xs mb-2">核心功效</h4>
                           <ul className="list-disc list-inside text-xs space-y-1 text-gray-500">
                              <li>针对性溶解皮下脂肪</li>
                              <li>刺激胶原蛋白再生，紧致肌肤</li>
                              <li>改善橘皮组织，平滑肌肤纹理</li>
                           </ul>
                        </div>
                        <p>本套餐包含完整的术前评估、治疗过程及术后护理指导。全程由资深认证医师操作，安全可靠。</p>
                     </div>
                  </div>
               </div>

               {/* Bottom Action Bar */}
               <div className="bg-white p-4 border-t border-gray-100 pb-8 flex items-center gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                  <div className="flex flex-col items-center justify-center w-12 gap-1 text-gray-500">
                     <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center">
                        <Building2 className="w-3 h-3" />
                     </div>
                     <span className="text-[9px]">客服</span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-12 gap-1 text-gray-500">
                     <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center">
                        <ShoppingCart className="w-3 h-3" />
                     </div>
                     <span className="text-[9px]">购物车</span>
                  </div>
                  <button className="flex-1 bg-black text-[#CCFF00] font-bold py-3 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-black/20 hover:bg-gray-800 active:scale-95 transition-all">
                     立即购买
                     <span className="text-xs font-normal opacity-80">(¥{selectedProduct.price})</span>
                  </button>
               </div>
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
