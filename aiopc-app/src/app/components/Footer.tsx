import { motion } from "motion/react";
import { Sparkles, Mail, Bot } from "lucide-react";

export function Footer() {
  const footerLinks = [
    {
      title: "产品",
      links: ["AI智能上货", "自动化分润", "一人公司方案", "企业版"]
    },
    {
      title: "资源",
      links: ["一人公司指南", "AI使用教程", "视频课程", "创业社区"]
    },
    {
      title: "关于",
      links: ["我们的使命", "成功案例", "联系我们", "生态合作"]
    },
    {
      title: "支持",
      links: ["帮助中心", "服务条款", "隐私政策", "安全中心"]
    }
  ];

  const socialLinks = [
    { icon: Mail, href: "#", label: "Email" }
  ];

  return (
    <footer className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Main footer content */}
        <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-12 border border-white/50 shadow-2xl">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            {/* Brand column */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-xl blur opacity-75" />
                  <div className="relative bg-gradient-to-r from-purple-600 to-teal-600 p-2 rounded-xl">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">一人公司</h3>
                  <p className="text-xs text-gray-500">AI生态系统</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                AI赋能个人创业者，打造数字化一人公司生态
              </p>
              
              {/* Social links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Links columns */}
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h4 className="font-bold text-gray-900 mb-4">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-gray-600 hover:text-purple-600 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2024 一人公司AI生态系统. 让每个人都能拥有自己的商业帝国
            </p>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                隐私政策
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                服务条款
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                Cookie设置
              </a>
            </div>
          </div>
        </div>

        {/* Decorative gradient */}
        <div className="mt-8 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 rounded-full" />
      </div>
    </footer>
  );
}