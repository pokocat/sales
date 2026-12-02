import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { BookOpen, Video, FileText, HelpCircle, TrendingUp, Award, Lightbulb, Play, Download, Star } from 'lucide-react';
import { DetailDrawer, EmptyState } from './MiniDetailDrawer';

interface Article {
  id: string;
  title: string;
  category: '经营指南' | '政策法规' | '操作教程' | '常见问题';
  content: string;
  readTime: number;
  views: number;
  publishedAt: string;
  featured?: boolean;
}

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: number;
  category: string;
}

export default function MiniKnowledgeHub() {
  const [currentTab, setCurrentTab] = useState<'articles' | 'videos' | 'faq'>('articles');
  const [categoryFilter, setCategoryFilter] = useState<'all' | '经营指南' | '政策法规' | '操作教程' | '常见问题'>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);

  const [articles] = useState<Article[]>([
    {
      id: 'A001',
      title: '新手供应商快速上手指南',
      category: '经营指南',
      content: '本指南将帮助您快速了解平台运营流程...',
      readTime: 5,
      views: 1580,
      publishedAt: '2026-04-20',
      featured: true,
    },
    {
      id: 'A002',
      title: '如何提升商品转化率',
      category: '经营指南',
      content: '商品详情页优化、价格策略、促销活动设置...',
      readTime: 8,
      views: 2340,
      publishedAt: '2026-04-18',
      featured: true,
    },
    {
      id: 'A003',
      title: '平台商品上架规范',
      category: '政策法规',
      content: '商品信息填写规范、图片要求、违禁品类说明...',
      readTime: 10,
      views: 3120,
      publishedAt: '2026-04-15',
    },
    {
      id: 'A004',
      title: '批量导入商品操作指南',
      category: '操作教程',
      content: 'Excel模板下载、字段说明、导入步骤...',
      readTime: 6,
      views: 890,
      publishedAt: '2026-04-12',
    },
    {
      id: 'A005',
      title: '售后处理常见问题',
      category: '常见问题',
      content: '退款流程、换货政策、纠纷处理...',
      readTime: 7,
      views: 1450,
      publishedAt: '2026-04-10',
    },
  ]);

  const [videos] = useState<Video[]>([
    {
      id: 'V001',
      title: '5分钟学会商品上架',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
      duration: '05:23',
      views: 4520,
      category: '基础教程',
    },
    {
      id: 'V002',
      title: '上架配置中心全流程',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
      duration: '08:45',
      views: 3280,
      category: '进阶功能',
    },
    {
      id: 'V003',
      title: '数据分析实战技巧',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      duration: '12:30',
      views: 2890,
      category: '数据运营',
    },
  ]);

  const [faqs] = useState([
    {
      id: 'F001',
      question: '如何设置商品渠道价梯度？',
      answer: '进入"上架配置中心"，点击商品卡的"去配置"按钮，在价格与收益区域可以设置D1-D5五档渠道价梯度（城市合伙人→区域渠道商→地区渠道商→普通渠道→零售用户）。系统会自动计算各档利润率帮助您定价。',
      category: '定价管理',
    },
    {
      id: 'F002',
      question: '提现多久能到账？',
      answer: '工作日提现预计1-2个工作日到账，周末及节假日提现预计2-3个工作日到账。提现免手续费。',
      category: '财务结算',
    },
    {
      id: 'F003',
      question: '如何查看下级供应商业绩？',
      answer: '进入"团队发展"模块，点击"下级供应商"可查看所有下级列表及其业绩数据。点击具体供应商可查看详细的团队GMV、订单数、分润等信息。',
      category: '团队管理',
    },
    {
      id: 'F004',
      question: '库存预警如何设置？',
      answer: '在商品库存页面，点击商品进入详情，可以设置库存预警阈值。当库存低于该值时，系统会在商品列表中显示预警标识。',
      category: '库存管理',
    },
  ]);

  const filteredArticles = articles.filter((article) =>
    categoryFilter === 'all' || article.category === categoryFilter
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '经营指南': return <TrendingUp className="w-4 h-4" />;
      case '政策法规': return <FileText className="w-4 h-4" />;
      case '操作教程': return <Lightbulb className="w-4 h-4" />;
      case '常见问题': return <HelpCircle className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-800 rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0">
        <h1 className="text-xl font-black text-white mb-4">知识中心</h1>
        <p className="text-[11px] text-white/70">学习平台运营知识，提升业务能力</p>
      </div>

      {/* Tab栏 */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px]">
          {[
            { id: 'articles', label: '文章', icon: <FileText className="w-3.5 h-3.5" /> },
            { id: 'videos', label: '视频', icon: <Video className="w-3.5 h-3.5" /> },
            { id: 'faq', label: '常见问题', icon: <HelpCircle className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all flex items-center justify-center gap-1.5 ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <AnimatePresence mode="wait">
          {/* Tab 1: 文章 */}
          {currentTab === 'articles' && (
            <motion.div
              key="articles"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {/* 分类筛选 */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {(['all', '经营指南', '政策法规', '操作教程', '常见问题'] as const).map((category) => (
                  <button
                    key={category}
                    onClick={() => setCategoryFilter(category)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap transition-colors ${
                      categoryFilter === category
                        ? 'bg-black text-[#CCFF00]'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category === 'all' ? '全部' : category}
                  </button>
                ))}
              </div>

              {/* 精选文章 */}
              {categoryFilter === 'all' && (
                <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl p-4 mb-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <h3 className="text-[12px] font-bold text-black">精选推荐</h3>
                  </div>
                  <div className="space-y-2">
                    {articles.filter((a) => a.featured).map((article) => (
                      <div
                        key={article.id}
                        onClick={() => {
                          setSelectedArticle(article);
                          setShowDetailDrawer(true);
                        }}
                        className="bg-white rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <h4 className="text-[11px] font-bold text-black mb-1">{article.title}</h4>
                        <div className="flex items-center gap-2 text-[9px] text-gray-500">
                          <span>{article.readTime}分钟</span>
                          <span>•</span>
                          <span>{article.views}次阅读</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 文章列表 */}
              <div className="space-y-2">
                {filteredArticles.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      setSelectedArticle(article);
                      setShowDetailDrawer(true);
                    }}
                    className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        article.category === '经营指南' ? 'bg-green-50 text-green-600' :
                        article.category === '政策法规' ? 'bg-blue-50 text-blue-600' :
                        article.category === '操作教程' ? 'bg-purple-50 text-purple-600' :
                        'bg-yellow-50 text-yellow-600'
                      }`}>
                        {getCategoryIcon(article.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[12px] font-bold text-black mb-1 leading-tight">{article.title}</h4>
                        <div className="flex items-center gap-2 text-[9px] text-gray-500">
                          <span className="px-1.5 py-0.5 bg-gray-100 rounded">{article.category}</span>
                          <span>{article.readTime}分钟</span>
                          <span>•</span>
                          <span>{article.views}次阅读</span>
                          <span>•</span>
                          <span>{article.publishedAt}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab 2: 视频 */}
          {currentTab === 'videos' && (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => toast.info('播放视频：' + video.title)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="relative">
                    <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-6 h-6 text-black ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm text-white text-[9px] font-bold rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-[12px] font-bold text-black mb-1">{video.title}</h4>
                    <div className="flex items-center gap-2 text-[9px] text-gray-500">
                      <span className="px-1.5 py-0.5 bg-[#CCFF00]/20 text-gray-700 rounded">{video.category}</span>
                      <span>{video.views}次播放</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Tab 3: 常见问题 */}
          {currentTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-2"
            >
              {faqs.map((faq, index) => (
                <motion.details
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl shadow-sm overflow-hidden group"
                >
                  <summary className="px-4 py-3 cursor-pointer list-none flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-3 flex-1">
                      <HelpCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <h4 className="text-[11px] font-bold text-black leading-relaxed">{faq.question}</h4>
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-4 pb-3 pt-1">
                    <div className="pl-7">
                      <p className="text-[10px] text-gray-600 leading-relaxed mb-2">{faq.answer}</p>
                      <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-600 text-[8px] font-bold rounded">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                </motion.details>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 文章详情抽屉 */}
      <DetailDrawer
        isOpen={showDetailDrawer}
        onClose={() => setShowDetailDrawer(false)}
        title="文章详情"
        fullHeight
      >
        {selectedArticle && (
          <div className="space-y-4">
            <div>
              <h2 className="text-[16px] font-bold text-black mb-3">{selectedArticle.title}</h2>
              <div className="flex items-center gap-2 text-[9px] text-gray-500 mb-4">
                <span className="px-2 py-1 bg-[#CCFF00]/20 text-gray-700 rounded font-bold">{selectedArticle.category}</span>
                <span>{selectedArticle.readTime}分钟阅读</span>
                <span>•</span>
                <span>{selectedArticle.views}次阅读</span>
                <span>•</span>
                <span>{selectedArticle.publishedAt}</span>
              </div>
            </div>
            <div className="prose prose-sm">
              <p className="text-[11px] text-gray-700 leading-relaxed">
                {selectedArticle.content}
              </p>
            </div>
            <div className="flex gap-2 pt-4 border-t border-gray-200">
              <button
                onClick={() => toast.success('已收藏')}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
              >
                <Star className="w-3.5 h-3.5" />
                收藏
              </button>
              <button
                onClick={() => toast.info('下载PDF')}
                className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold hover:bg-gray-900 transition-colors flex items-center justify-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                下载
              </button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
