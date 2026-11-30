import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2.5 max-w-md w-full pointer-events-none px-4">
      {toasts.map(toast => {
        let icon = <CheckCircle2 className="w-4 h-4 text-[#66866E] flex-shrink-0" />;
        let borderColor = 'border-[#66866E]/40';

        if (toast.type === 'error' || toast.type === 'warning') {
          icon = <AlertCircle className="w-4 h-4 text-[#C69A5C] flex-shrink-0" />;
          borderColor = 'border-[#C69A5C]/40';
        } else if (toast.type === 'info') {
          icon = <Info className="w-4 h-4 text-[#647F91] flex-shrink-0" />;
          borderColor = 'border-[#647F91]/40';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between p-3.5 bg-white rounded-xl shadow-dropdown border ${borderColor} text-[#252B33] text-sm animate-fade-in`}
          >
            <div className="flex items-start space-x-2.5">
              <div className="mt-0.5">{icon}</div>
              <p className="leading-snug font-medium text-xs sm:text-sm text-[#252B33]">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#737A83] hover:text-[#252B33] p-1 -mr-1 -mt-1 rounded transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
