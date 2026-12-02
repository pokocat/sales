import { MiniAppRender } from './MiniAppRender';

// Component wrapper for the dealer mini app
export function DealerMiniApp({
  role,
  page,
  onRoleChange,
}: {
  role?: "agent" | "supplier" | "platform";
  page?: string;
  onRoleChange?: (role: "agent" | "supplier" | "platform") => void;
}) {
  return (
    <div className="h-full w-full bg-black">
      <MiniAppRender initialRole={role} initialPage={page} onRoleChange={onRoleChange} />
    </div>
  );
}

// Default export for lazy loading
export default DealerMiniApp;
