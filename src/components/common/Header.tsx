import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Search,
  Bell,
  HelpCircle,
  Menu,
  ChevronRight,
  Shield,
  User as UserIcon,
  LogOut,
  Building2,
  Sparkles,
} from 'lucide-react';
import { NotificationsPopover } from './NotificationsPopover';

interface HeaderProps {
  onToggleMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileSidebar }) => {
  const {
    currentRoute,
    navigate,
    openGlobalSearch,
    currentUser,
    switchRole,
    logout,
    notifications,
  } = useApp();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Format breadcrumb based on route
  const getBreadcrumbs = () => {
    switch (currentRoute) {
      case 'dashboard':
        return ['Workspace', 'Operational Overview'];
      case 'assistant':
        return ['AI Workspace', 'VA Elevator Assistant'];
      case 'search':
        return ['AI Workspace', 'Knowledge Search'];
      case 'library':
        return ['Knowledge Base', 'Document Library'];
      case 'categories':
        return ['Knowledge Base', 'Categories'];
      case 'generator':
        return ['Create & Execute', 'AI Document Studio'];
      case 'my-documents':
        return ['Create & Execute', 'My Generated Documents'];
      case 'templates':
        return ['Create & Execute', 'Document Templates'];
      case 'admin-dashboard':
        return ['Administration', 'Platform Analytics'];
      case 'user-management':
        return ['Administration', 'Employee Access Management'];
      case 'knowledge-management':
        return ['Administration', 'Knowledge Ingestion & Indexing'];
      case 'activity-logs':
        return ['Administration', 'System Audit Logs'];
      case 'settings':
        return ['Preferences', 'Account & System Settings'];
      case 'help':
        return ['Support', 'Help & Documentation'];
      default:
        return ['Workspace', 'Dashboard'];
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white border-b border-[#E7E5DF] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-subtle">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-[#252B33] hover:bg-[#F0EFEA] transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav className="flex items-center space-x-1.5 text-xs sm:text-sm text-[#737A83]">
          <span className="font-medium hover:text-[#252B33] cursor-pointer" onClick={() => navigate('dashboard')}>
            {breadcrumbs[0]}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#9DA4AD]" />
          <span className="font-semibold text-[#263C50] truncate max-w-[160px] sm:max-w-xs">
            {breadcrumbs[1]}
          </span>
        </nav>
      </div>

      {/* Center/Right: Global Search bar trigger */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <button
          onClick={openGlobalSearch}
          className="hidden md:flex items-center space-x-3 px-3.5 py-1.5 bg-[#F7F6F2] hover:bg-[#F0EFEA] border border-[#E7E5DF] rounded-xl text-xs text-[#737A83] transition-colors w-64 lg:w-72"
        >
          <Search className="w-4 h-4 text-[#647F91]" />
          <span className="flex-1 text-left truncate">Search company knowledge...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-[#E7E5DF] rounded text-[#737A83] shadow-xs">
            Ctrl+K
          </kbd>
        </button>

        <button
          onClick={openGlobalSearch}
          className="md:hidden p-2 text-[#737A83] hover:text-[#252B33] hover:bg-[#F0EFEA] rounded-lg"
          title="Search"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Role Toggle Pill (Demo Convenience) */}
        <div className="hidden sm:flex items-center bg-[#F0EFEA] rounded-lg p-0.5 border border-[#E7E5DF]">
          <button
            onClick={() => switchRole('admin')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center space-x-1 ${
              currentUser.role === 'admin'
                ? 'bg-[#263C50] text-white shadow-xs'
                : 'text-[#737A83] hover:text-[#252B33]'
            }`}
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </button>
          <button
            onClick={() => switchRole('employee')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center space-x-1 ${
              currentUser.role === 'employee'
                ? 'bg-[#263C50] text-white shadow-xs'
                : 'text-[#737A83] hover:text-[#252B33]'
            }`}
          >
            <UserIcon className="w-3 h-3" />
            <span>Employee</span>
          </button>
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(prev => !prev)}
            className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-[#F0EFEA] rounded-lg relative transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B96C65] rounded-full ring-2 ring-white" />
            )}
          </button>
          <NotificationsPopover
            isOpen={isNotificationsOpen}
            onClose={() => setIsNotificationsOpen(false)}
          />
        </div>

        {/* Help Link */}
        <button
          onClick={() => navigate('help')}
          className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-[#F0EFEA] rounded-lg transition-colors"
          title="Help & Guides"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        {/* User Profile & Menu */}
        <div className="relative">
          <button
            onClick={() => setIsProfileMenuOpen(prev => !prev)}
            className="flex items-center space-x-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-[#F0EFEA] transition-colors border border-transparent hover:border-[#E7E5DF]"
          >
            <div className="relative">
              <img
                src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border border-[#E7E5DF]"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#66866E] border-2 border-white rounded-full" />
            </div>
            <div className="hidden xl:flex flex-col text-left">
              <span className="text-xs font-semibold text-[#252B33] leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-[#737A83] font-medium capitalize">
                {currentUser.role} • {currentUser.department.split('&')[0]}
              </span>
            </div>
          </button>

          {/* Profile Dropdown */}
          {isProfileMenuOpen && (
            <div
              className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden z-50 animate-fade-in p-1.5"
              onClick={() => setIsProfileMenuOpen(false)}
            >
              <div className="px-3 py-2.5 border-b border-[#E7E5DF]">
                <p className="text-xs font-bold text-[#263C50]">{currentUser.name}</p>
                <p className="text-[11px] text-[#737A83]">{currentUser.email}</p>
                <div className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-[#F0EFEA] text-[#263C50]">
                  <Building2 className="w-3 h-3 mr-1" />
                  {currentUser.department}
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => navigate('settings')}
                  className="w-full flex items-center px-3 py-2 text-xs text-[#252B33] hover:bg-[#F7F6F2] rounded-lg transition-colors"
                >
                  <UserIcon className="w-4 h-4 mr-2.5 text-[#647F91]" />
                  Settings & Preferences
                </button>
                <button
                  onClick={() => navigate('assistant')}
                  className="w-full flex items-center px-3 py-2 text-xs text-[#252B33] hover:bg-[#F7F6F2] rounded-lg transition-colors"
                >
                  <Sparkles className="w-4 h-4 mr-2.5 text-[#B48C65]" />
                  AI Assistant
                </button>
                <button
                  onClick={() => navigate('landing')}
                  className="w-full flex items-center px-3 py-2 text-xs text-[#252B33] hover:bg-[#F7F6F2] rounded-lg transition-colors"
                >
                  <Building2 className="w-4 h-4 mr-2.5 text-[#647F91]" />
                  Public Landing Page
                </button>
              </div>

              <div className="pt-1 border-t border-[#E7E5DF]">
                <button
                  onClick={logout}
                  className="w-full flex items-center px-3 py-2 text-xs font-semibold text-[#B96C65] hover:bg-[#B96C65]/10 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-2.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
