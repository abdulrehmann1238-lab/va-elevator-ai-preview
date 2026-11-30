import React, { useRef, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Bell, CheckCheck, Trash2, X, FileText, ExternalLink, ShieldCheck, AlertTriangle } from 'lucide-react';
import { AppRoute } from '../../types';

interface NotificationsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({ isOpen, onClose }) => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    navigate,
  } = useApp();

  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden z-50 animate-fade-in"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E7E5DF] bg-[#F7F6F2]">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-[#263C50]" />
          <h3 className="font-semibold text-sm text-[#252B33]">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-[#263C50] text-white">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-1">
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              title="Mark all as read"
              className="p-1 text-[#647F91] hover:text-[#263C50] rounded transition-colors text-xs flex items-center"
            >
              <CheckCheck className="w-3.5 h-3.5 mr-1" />
              Mark read
            </button>
          )}
          <button
            onClick={clearNotifications}
            title="Clear all"
            className="p-1 text-[#737A83] hover:text-[#B96C65] rounded transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1 text-[#737A83] hover:text-[#252B33] rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-[#E7E5DF]">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#737A83]">
            No notifications at this time.
          </div>
        ) : (
          notifications.map(n => {
            let icon = <FileText className="w-4 h-4 text-[#647F91]" />;
            if (n.type === 'success') icon = <ShieldCheck className="w-4 h-4 text-[#66866E]" />;
            if (n.type === 'warning') icon = <AlertTriangle className="w-4 h-4 text-[#C69A5C]" />;

            return (
              <div
                key={n.id}
                onClick={() => {
                  markNotificationRead(n.id);
                  if (n.linkTo) {
                    navigate(n.linkTo as AppRoute);
                    onClose();
                  }
                }}
                className={`p-3.5 flex items-start space-x-3 cursor-pointer hover:bg-[#F7F6F2] transition-colors ${
                  !n.read ? 'bg-[#F0EFEA]/40' : ''
                }`}
              >
                <div className="mt-0.5 p-1.5 rounded-lg bg-white border border-[#E7E5DF] flex-shrink-0">
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className={`text-xs font-semibold ${!n.read ? 'text-[#263C50]' : 'text-[#252B33]'}`}>
                      {n.title}
                    </p>
                    <span className="text-[10px] text-[#737A83] ml-2 flex-shrink-0">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#737A83] mt-1 line-clamp-2 leading-relaxed">
                    {n.message}
                  </p>
                  {n.linkTo && (
                    <span className="inline-flex items-center text-[10px] text-[#647F91] font-medium mt-1.5 hover:underline">
                      View details <ExternalLink className="w-2.5 h-2.5 ml-1" />
                    </span>
                  )}
                </div>
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-[#263C50] mt-1 flex-shrink-0" />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-[#F7F6F2] border-t border-[#E7E5DF] text-center">
        <span className="text-[11px] text-[#737A83]">
          VA Elevator Intelligence Notification Center
        </span>
      </div>
    </div>
  );
};
