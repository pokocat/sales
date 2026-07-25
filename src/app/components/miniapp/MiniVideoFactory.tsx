import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Bot, Sparkles, Target, Send, ChevronRight, Video, Wand2, TrendingUp, Play, Download, Share2 } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface MiniVideoFactoryProps {
  onBack: () => void;
}

interface ChatMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
  options?: string[];
}

export function MiniVideoFactory({ onBack }: MiniVideoFactoryProps) {
  const [flowStep, setFlowStep] = useState<'home' | 'chat' | 'preference' | 'result'>('home');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<string>('');

  const renderHome = () => {
      const initOptions = ["宠物美容店", "宠物医院", "猫舍/犬舍", "宠物用品店"];
      
      const handleQuickStart = (option: string) => {
          const initialBotMsg: ChatMessage = { 
              id: 1, 
              role: 'bot', 
              text: "你好！我是你的宠物行业营销顾问。首先，请告诉我你的企业类型是？", 
              options: initOptions 
          };
          
          const userMsg: ChatMessage = { 
              id: Date.now(), 
              role: 'user', 
              text: option 
          };
          
          setMessages([initialBotMsg, userMsg]);
          setSelectedBusiness(option);
          setFlowStep('chat');
          
          setTimeout(() => {
              setMessages(prev => [
                  ...prev,
                  { id: Date.now() + 1, role: 'bot', text: `收到！针对${option}，我们需要打造既专业又具亲和力的品牌形象。接下来，请选择几个你喜欢的视频风格，我将为你定制内容。` }
              ]);
              setTimeout(() => {
                  setFlowStep('preference');
              }, 1500);
          }, 800);
      };

      return (
        <div className="flex flex-col h-full bg-[#0F172A]">
          <div className="p-4 bg-[#1E293B]/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-10">
               <div className="flex items-center gap-3">
                   <div className="relative">
                       <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/50">
                           <Bot className="w-6 h-6 text-white" />
                       </div>
                       <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1E293B]"></div>
                   </div>
                   <div>
                       <h3 className="font-bold text-white text-sm">AI 营销顾问</h3>
                       <p className="text-[10px] text-blue-200 flex items-center gap-1">
                           <Sparkles className="w-3 h-3 fill-blue-400 text-blue-400" />
                           已就绪，随时待命
                       </p>
                   </div>
               </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
               <div className="space-y-6">
                   <div className="flex justify-center">
                       <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-1 rounded-full">今天 {new Date().getHours()}:{new Date().getMinutes().toString().padStart(2, '0')}</span>
                   </div>

                   <div className="flex justify-start animate-in fade-in slide-in-from-left-5 duration-500">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center mr-2 mt-1 shrink-0">
                          <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="space-y-2 max-w-[85%]">
                          <div className="p-3 rounded-2xl rounded-tl-none bg-[#1E293B] text-gray-200 border border-white/10 text-sm shadow-sm">
                              你好！我是你的专属 AI 顾问。
                              <br/><br/>
                              无论你是想推广店铺、制作萌宠视频，还是寻找营销灵感，我都能帮你搞定。
                              <br/><br/>
                              <span className="text-blue-400 font-bold">请告诉我你的企业类型，我们马上开始？</span>
                          </div>
                      </div>
                   </div>
                   
                   <div className="flex justify-start animate-in fade-in slide-in-from-left-5 duration-700 delay-150">
                      <div className="w-8 h-8 mr-2 shrink-0"></div>
                      <div className="max-w-[85%] bg-[#1E293B] p-3 rounded-xl border border-white/5 flex gap-3 items-center shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                                 <Target className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                 <div className="flex items-center gap-2 mb-0.5">
                                    <h4 className="text-xs font-bold text-white">行业情报</h4>
                                    <span className="text-[8px] bg-red-500 text-white px-1 rounded-sm">HOT</span>
                                 </div>
                                 <p className="text-[10px] text-gray-400">本周"宠物洗护"相关视频完播率提升 45%，建议重点布局。</p>
                            </div>
                       </div>
                   </div>
               </div>
          </div>

          <div className="p-4 bg-[#1E293B] border-t border-white/5 space-y-3">
              <div className="text-xs text-gray-400 ml-1">请选择企业类型：</div>
              <div className="grid grid-cols-2 gap-2">
                  {initOptions.map((opt) => (
                      <button 
                          key={opt}
                          onClick={() => handleQuickStart(opt)}
                          className="bg-[#0F172A] hover:bg-blue-600/10 hover:border-blue-500/50 hover:text-blue-400 text-gray-300 py-3 rounded-xl text-sm font-medium transition-all border border-white/5 text-left px-4 flex items-center justify-between group"
                      >
                          {opt}
                          <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors" />
                      </button>
                  ))}
              </div>
              
              <div className="relative mt-2 opacity-50 cursor-not-allowed">
                  <input disabled type="text" placeholder="或直接输入你的需求..." className="w-full bg-[#0F172A] border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-gray-500" />
                  <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gray-700 rounded-lg text-gray-400">
                      <Send className="w-4 h-4" />
                  </button>
              </div>
          </div>
        </div>
      );
  };

  const renderChat = () => {
    return (
      <div className="flex flex-col h-full bg-[#0F172A]">
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center mr-2 shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}
                <div className={`max-w-[85%] p-3 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-[#1E293B] text-gray-200 border border-white/10 rounded-tl-none'
                } text-sm`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderPreference = () => {
    const styles = [
      { id: 1, name: "温馨治愈", preview: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=200&h=200&fit=crop" },
      { id: 2, name: "活泼动感", preview: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=200&h=200&fit=crop" },
      { id: 3, name: "专业科普", preview: "https://images.unsplash.com/photo-1444212477490-ca407925329e?w=200&h=200&fit=crop" },
    ];

    return (
      <div className="flex flex-col h-full bg-[#0F172A] p-4">
        <h2 className="text-lg font-bold text-white mb-4">选择视频风格</h2>
        <div className="grid grid-cols-2 gap-3">
          {styles.map((style) => (
            <button 
              key={style.id}
              onClick={() => setFlowStep('result')}
              className="bg-[#1E293B] border border-white/10 rounded-xl p-3 hover:border-blue-500/50 transition-all"
            >
              <ImageWithFallback src={style.preview} className="w-full h-24 object-cover rounded-lg mb-2" />
              <p className="text-sm text-white font-medium">{style.name}</p>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    return (
      <div className="flex flex-col h-full bg-[#0F172A] p-4">
        <h2 className="text-lg font-bold text-white mb-4">AI 生成方案</h2>
        <div className="flex-1 bg-[#1E293B] border border-white/10 rounded-xl p-4">
          <div className="text-sm text-gray-300 space-y-2">
            <p>✨ 已为您定制专属视频营销方案</p>
            <p className="text-xs text-gray-500">建议发布时间：周末 10:00-12:00</p>
          </div>
        </div>
        <button 
          onClick={() => setFlowStep('home')}
          className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
        >
          重新开始
        </button>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-[#0F172A]">
      <div className="flex items-center justify-between p-4 bg-[#1E293B] border-b border-white/5">
        <button onClick={onBack} className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-base font-bold text-white">AI 视频工厂</h1>
        <div className="w-9"></div>
      </div>

      <div className="flex-1 overflow-hidden">
        {flowStep === 'home' && renderHome()}
        {flowStep === 'chat' && renderChat()}
        {flowStep === 'preference' && renderPreference()}
        {flowStep === 'result' && renderResult()}
      </div>
    </div>
  );
}