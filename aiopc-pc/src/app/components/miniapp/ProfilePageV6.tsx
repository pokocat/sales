/**
 * 个人中心页面 - 测试版本6（绝对极简，无hooks无图标）
 */

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

export function ProfilePageV6({ workspaceRole, robotImage }: ProfilePageProps) {
  return (
    <div className="flex-1 flex flex-col bg-white p-5">
      <h1 className="text-xl font-bold mb-4">个人中心 V6 测试</h1>
      <p className="text-sm text-gray-600">角色: {workspaceRole}</p>
      <p className="text-sm text-gray-600 mt-2">如果你能看到这段文字，说明组件可以渲染</p>
      
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <p className="text-xs">测试内容区域</p>
      </div>
    </div>
  );
}
