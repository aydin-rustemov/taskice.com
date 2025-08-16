// src/components/SidebarProfile.tsx
import { useAuth } from "@/provider/auth/AuthProvider"

interface SidebarProfileProps {
  isCollapsed: boolean;
}

export function SidebarProfile({ isCollapsed }: SidebarProfileProps) {
  const {user} = useAuth()
  return (
    <div className={`border-b border-slate-200 bg-slate-50/30 ${isCollapsed ? 'py-3 px-2' : 'p-3'}`}>
      {!isCollapsed ? (
        <div className="flex items-center px-3 py-2 rounded-md bg-white hover:bg-slate-50 transition-colors duration-200">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
            <span className="text-slate-700 font-medium text-sm"> {user?.fullName?.[0] || user?.email?.[0] || '?'}</span>
          </div>
          <div className="flex-1 min-w-0 ml-2.5">
            <p className="text-sm font-medium text-slate-800 truncate">{user?.fullName}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
          <div className="w-2 h-2 bg-green-500 rounded-full ml-2" title="Online" />
        </div>
      ) : (
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center">
              <span className="text-slate-700 font-medium text-sm"> {user?.fullName?.[0] || user?.email?.[0] || '?'}</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
          </div>
        </div>
      )}
    </div>
  );
}