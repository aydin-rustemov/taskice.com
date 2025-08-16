// src/components/SidebarSearch.tsx
import React from 'react';
import { Search } from 'lucide-react';

interface SidebarSearchProps {
  isCollapsed: boolean;
}

export function SidebarSearch({ isCollapsed }: SidebarSearchProps) {
  if (isCollapsed) return null;
  return (
    <div className="px-4 py-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
      </div>
    </div>
  );
}