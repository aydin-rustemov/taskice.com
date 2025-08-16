"use clinet"
// src/components/SidebarNavigation.tsx
import React from 'react';
import {useRouter} from "next/navigation"

interface NavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
}

interface SidebarNavigationProps {
  navigationItems: NavigationItem[];
  activeItem: string;
  isCollapsed: boolean;
  onItemClick: (itemId: string) => void;
}

export function SidebarNavigation({ navigationItems, activeItem, isCollapsed, onItemClick }: SidebarNavigationProps) {
  const router = useRouter()
  const redirectUrl = (url:string)=>{
    if(url == "/dashboard"){
       router.push(url)
       return
    }
    router.push(`/dashboard/${url}`)
  }
  return (
    <nav className="flex-1 px-3 py-2 overflow-y-auto">
      <ul className="space-y-0.5">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() =>{  redirectUrl(item.href)}}
                className={`
                  w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-md text-left transition-all duration-200 group
                  ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}
                  ${isCollapsed ? "justify-center px-2" : ""}
                `}
                title={isCollapsed ? item.name : undefined}
              >
                <div className="flex items-center justify-center min-w-[24px]">
                  <Icon
                    className={`
                      h-4.5 w-4.5 flex-shrink-0
                      ${isActive ? "text-blue-600" : "text-slate-500 group-hover:text-slate-700"}
                    `}
                  />
                </div>
                {!isCollapsed && (
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-sm ${isActive ? "font-medium" : "font-normal"}`}>{item.name}</span>
                    {item.badge && (
                      <span className={`
                        px-1.5 py-0.5 text-xs font-medium rounded-full
                        ${isActive ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}
                      `}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
                {isCollapsed && item.badge && (
                  <div className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-full bg-blue-100 border border-white">
                    <span className="text-[10px] font-medium text-blue-700">
                      {parseInt(item.badge) > 9 ? '9+' : item.badge}
                    </span>
                  </div>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    {item.name}
                    {item.badge && (
                      <span className="ml-1.5 px-1 py-0.5 bg-slate-700 rounded-full text-[10px]">{item.badge}</span>
                    )}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-slate-800 rotate-45" />
                  </div>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}