import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { AppRoute } from '../../types';
import {
  LayoutDashboard,
  Sparkles,
  Search,
  BookOpen,
  FolderTree,
  Clock,
  FilePlus2,
  FolderArchive,
  Layers,
  Shield,
  Users,
  Database,
  Activity,
  Settings,
  HelpCircle,
  X,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { currentRoute, navigate, currentUser } = useApp();

  const handleNav = (route: AppRoute) => {
    navigate(route);
    onCloseMobile();
  };

  const navItemClass = (route: AppRoute) => {
    const isActive = currentRoute === route;
    return `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
      isActive
        ? 'bg-[#263C50] text-white shadow-subtle'
        : 'text-[#252B33] hover:bg-white/80 hover:text-[#263C50]'
    }`;
  };

  const content = (
    <div className="flex flex-col h-full bg-[#F0EFEA] border-r border-[#E7E5DF] text-[#252B33]">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F0EFEA]">
        <div
          onClick={() => handleNav('dashboard')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#263C50] text-white flex items-center justify-center font-display font-extrabold text-sm tracking-tight shadow-card group-hover:bg-[#1C2E3E] transition-colors">
            VA
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base tracking-tight text-[#263C50] leading-none">
              VA ELEVATOR
            </span>
            <span className="text-[10px] uppercase font-semibold text-[#B48C65] tracking-widest mt-0.5">
              Intelligence
            </span>
          </div>
        </div>

        {/* Close on mobile */}
        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1 text-[#737A83] hover:text-[#252B33] rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
        {/* Workspace Overview */}
        <div>
          <button
            onClick={() => handleNav('dashboard')}
            className={navItemClass('dashboard')}
          >
            <div className="flex items-center space-x-2.5">
              <LayoutDashboard className="w-4 h-4 text-[#647F91]" />
              <span>Overview</span>
            </div>
            {currentRoute === 'dashboard' && <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* AI Workspace */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-[#737A83] uppercase tracking-wider">
            AI Workspace
          </p>
          <button
            onClick={() => handleNav('assistant')}
            className={navItemClass('assistant')}
          >
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-[#B48C65]" />
              <span>Ask AI Assistant</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#B48C65]/20 text-[#B48C65] font-bold">
              Core
            </span>
          </button>
          <button
            onClick={() => handleNav('search')}
            className={navItemClass('search')}
          >
            <div className="flex items-center space-x-2.5">
              <Search className="w-4 h-4 text-[#647F91]" />
              <span>Knowledge Search</span>
            </div>
          </button>
        </div>

        {/* Knowledge Base */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-[#737A83] uppercase tracking-wider">
            Knowledge
          </p>
          <button
            onClick={() => handleNav('library')}
            className={navItemClass('library')}
          >
            <div className="flex items-center space-x-2.5">
              <BookOpen className="w-4 h-4 text-[#647F91]" />
              <span>Document Library</span>
            </div>
            <span className="text-[10px] text-[#737A83] font-mono">248</span>
          </button>
          <button
            onClick={() => handleNav('categories')}
            className={navItemClass('categories')}
          >
            <div className="flex items-center space-x-2.5">
              <FolderTree className="w-4 h-4 text-[#647F91]" />
              <span>Categories</span>
            </div>
            <span className="text-[10px] text-[#737A83] font-mono">8</span>
          </button>
        </div>

        {/* Create & Execute */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-[#737A83] uppercase tracking-wider">
            Create & Execute
          </p>
          <button
            onClick={() => handleNav('generator')}
            className={navItemClass('generator')}
          >
            <div className="flex items-center space-x-2.5">
              <FilePlus2 className="w-4 h-4 text-[#66866E]" />
              <span>Document Generator</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#66866E]/20 text-[#66866E] font-bold">
              Studio
            </span>
          </button>
          <button
            onClick={() => handleNav('my-documents')}
            className={navItemClass('my-documents')}
          >
            <div className="flex items-center space-x-2.5">
              <FolderArchive className="w-4 h-4 text-[#647F91]" />
              <span>My Documents</span>
            </div>
          </button>
          <button
            onClick={() => handleNav('templates')}
            className={navItemClass('templates')}
          >
            <div className="flex items-center space-x-2.5">
              <Layers className="w-4 h-4 text-[#647F91]" />
              <span>Templates</span>
            </div>
          </button>
        </div>

        {/* Administration (Admin only or unlocked) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-3">
            <p className="text-[10px] font-bold text-[#737A83] uppercase tracking-wider flex items-center">
              <Shield className="w-3 h-3 mr-1 text-[#263C50]" />
              Administration
            </p>
            {currentUser.role !== 'admin' && (
              <span className="text-[9px] px-1.5 py-0.2 bg-[#E7E5DF] text-[#737A83] rounded">
                Admin
              </span>
            )}
          </div>
          <button
            onClick={() => handleNav('admin-dashboard')}
            className={navItemClass('admin-dashboard')}
          >
            <div className="flex items-center space-x-2.5">
              <Activity className="w-4 h-4 text-[#647F91]" />
              <span>Admin Overview</span>
            </div>
          </button>
          <button
            onClick={() => handleNav('user-management')}
            className={navItemClass('user-management')}
          >
            <div className="flex items-center space-x-2.5">
              <Users className="w-4 h-4 text-[#647F91]" />
              <span>User Management</span>
            </div>
          </button>
          <button
            onClick={() => handleNav('knowledge-management')}
            className={navItemClass('knowledge-management')}
          >
            <div className="flex items-center space-x-2.5">
              <Database className="w-4 h-4 text-[#647F91]" />
              <span>Knowledge Base</span>
            </div>
          </button>
          <button
            onClick={() => handleNav('activity-logs')}
            className={navItemClass('activity-logs')}
          >
            <div className="flex items-center space-x-2.5">
              <Clock className="w-4 h-4 text-[#647F91]" />
              <span>Activity Logs</span>
            </div>
          </button>
        </div>

        {/* General */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-[#737A83] uppercase tracking-wider">
            System
          </p>
          <button
            onClick={() => handleNav('settings')}
            className={navItemClass('settings')}
          >
            <div className="flex items-center space-x-2.5">
              <Settings className="w-4 h-4 text-[#647F91]" />
              <span>Settings</span>
            </div>
          </button>
          <button
            onClick={() => handleNav('help')}
            className={navItemClass('help')}
          >
            <div className="flex items-center space-x-2.5">
              <HelpCircle className="w-4 h-4 text-[#647F91]" />
              <span>Help & Support</span>
            </div>
          </button>
        </div>
      </div>

      {/* Demo Footer Info Card */}
      <div className="p-3.5 border-t border-[#E7E5DF] bg-[#F7F6F2]">
        <div className="p-2.5 rounded-xl bg-white border border-[#E7E5DF] shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold text-[#263C50] tracking-wide uppercase flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#66866E] mr-1.5 animate-pulse" />
              Demo Environment
            </span>
            <span className="text-[10px] font-mono text-[#737A83]">v1.0-MVP</span>
          </div>
          <p className="text-[11px] text-[#737A83] leading-tight">
            Elevator intelligence prototype for VA Elevator.
          </p>
          <button
            onClick={() => handleNav('landing')}
            className="mt-2 w-full py-1 text-[11px] font-medium text-[#263C50] hover:text-[#1C2E3E] bg-[#F7F6F2] hover:bg-[#EFECE6] rounded-md transition-colors flex items-center justify-center"
          >
            <span>View Landing Page</span>
            <ExternalLink className="w-2.5 h-2.5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 flex-shrink-0 z-40">
        {content}
      </aside>

      {/* Mobile Slide-out Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-fade-in">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
