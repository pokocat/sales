/**
 * 个人中心页面 - 极简测试版
 */

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

export function ProfilePageSimple({ workspaceRole, robotImage }: ProfilePageProps) {
  return (
    <div className="flex-1 flex flex-col bg-white relative">
      <div className="flex-1 overflow-y-auto pb-20 px-5 pt-10">
        <h1 className="text-2xl font-bold mb-4">系统页面测试</h1>
        <p className="text-gray-600 mb-2">工作角色: {workspaceRole}</p>
        <p className="text-gray-600 mb-4">头像加载状态: {robotImage ? '已加载' : '未加载'}</p>
        
        <div className="bg-gray-100 rounded-lg p-4">
          <h2 className="font-bold mb-2">测试信息</h2>
          <ul className="space-y-2 text-sm">
            <li>✅ 组件已成功渲染</li>
            <li>✅ Props传递正常</li>
            <li>✅ 页面显示正常</li>
          </ul>
        </div>

        {robotImage && (
          <div className="mt-4">
            <img 
              src={robotImage} 
              alt="Robot" 
              className="w-20 h-20 rounded-full"
              onError={(e) => {
                console.error('图片加载失败:', robotImage);
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
