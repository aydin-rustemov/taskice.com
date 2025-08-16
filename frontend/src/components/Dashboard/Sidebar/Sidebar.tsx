"use client";
import React, { useState, useEffect } from 'react';
import { Home, User, Settings, Menu, X,  BarChart3, FileText, Bell, HelpCircle } from 'lucide-react';
import { SidebarHeader } from '@/components/ui/sidebar/Header';
import { SidebarSearch } from '@/components/ui/sidebar/SidebarSearch';
import { SidebarNavigation } from '@/components/ui/sidebar/SidebarNavigation';
import { SidebarProfile } from '@/components/ui/sidebar/SidebarProfile';
import { SidebarLogout } from '@/components/ui/sidebar/SidebarLogout';


interface NavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  { id: "dashboard", name: "Dashboard", icon: Home, href: "/dashboard" },
  { id: "kanban", name: "Kanban", icon: BarChart3, href: "/kanban" },
  { id: "documents", name: "Documents", icon: FileText, href: "/documents", badge: "3" },
  { id: "notifications", name: "Notifications", icon: Bell, href: "/notifications", badge: "12" },
  { id: "profile", name: "Profile", icon: User, href: "/profile" },
  { id: "settings", name: "Settings", icon: Settings, href: "/settings" },
  { id: "help", name: "Help & Support", icon: HelpCircle, href: "/help" },
];

export function Sidebar({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);
  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="fixed top-6 left-6 z-50 p-3 rounded-lg bg-white shadow-md border border-slate-100 md:hidden hover:bg-slate-50 transition-all duration-200"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X className="h-5 w-5 text-slate-600" /> : <Menu className="h-5 w-5 text-slate-600" />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}

      <div
        className={`
          fixed top-0 left-0 h-full bg-white border-r border-slate-200 z-40 transition-all duration-300 ease-in-out flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          ${isCollapsed ? "w-28" : "w-78"}
          md:translate-x-0 md:static md:z-auto
          ${className}
        `}
      >
        <SidebarHeader isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} />
        <SidebarSearch isCollapsed={isCollapsed} />
        <SidebarNavigation
          navigationItems={navigationItems}
          activeItem={activeItem}
          isCollapsed={isCollapsed}
          onItemClick={handleItemClick}
        />
        <div className="mt-auto border-t border-slate-200">
          <SidebarProfile isCollapsed={isCollapsed} />
          <SidebarLogout isCollapsed={isCollapsed} />
        </div>
      </div>
    </>
  );
}