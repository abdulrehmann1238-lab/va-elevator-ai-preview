import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F6F2] text-[#252B33]">
      <div className="flex flex-col items-center max-w-sm text-center px-6">
        {/* Elevator Cab Geometric Animation */}
        <div className="relative w-20 h-28 border-2 border-[#263C50] rounded-lg p-1.5 flex flex-col justify-between mb-8 shadow-subtle bg-white/60">
          {/* Hoistway Cable lines */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-[#647F91]/40" />
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-[#647F91]/30" />
          
          {/* Guide rails on sides */}
          <div className="absolute top-2 bottom-2 -left-2 w-0.5 bg-[#B48C65]/50" />
          <div className="absolute top-2 bottom-2 -right-2 w-0.5 bg-[#B48C65]/50" />

          {/* Elevator Cab moving inside shaft */}
          <div className="w-full h-11 bg-[#263C50] rounded flex items-center justify-between px-2.5 shadow-sm animate-elevator text-white">
            <div className="w-1.5 h-7 bg-white/20 rounded-full" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono tracking-widest text-[#B48C65] font-bold">FL 14</span>
              <div className="w-3 h-0.5 bg-white/40 my-0.5" />
              <div className="flex items-center space-x-1">
                <div className="w-1 h-1 bg-[#66866E] rounded-full animate-ping" />
                <span className="text-[8px] font-mono uppercase tracking-wider text-white/80">RUN</span>
              </div>
            </div>
            <div className="w-1.5 h-7 bg-white/20 rounded-full" />
          </div>

          {/* Floor markers */}
          <div className="flex justify-between items-center px-1 text-[8px] font-mono text-[#737A83]">
            <span>B1</span>
            <span>01</span>
            <span>08</span>
            <span>14</span>
            <span>PH</span>
          </div>
        </div>

        {/* VA Elevator Wordmark */}
        <div className="flex items-center space-x-2.5 mb-3">
          <div className="w-7 h-7 rounded bg-[#263C50] text-white flex items-center justify-center font-display font-bold text-sm tracking-tight shadow-sm">
            VA
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-[#263C50]">
            VA ELEVATOR
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#E7E5DF] text-[#647F91] font-semibold tracking-wide uppercase">
            Intelligence
          </span>
        </div>

        {/* Minimal loading bar */}
        <div className="w-48 h-1 bg-[#E7E5DF] rounded-full overflow-hidden mb-3">
          <div className="h-full bg-[#263C50] rounded-full animate-pulse w-3/4 transition-all duration-700" />
        </div>

        <p className="text-xs text-[#737A83] font-medium tracking-wide">
          Preparing your knowledge workspace...
        </p>
      </div>
    </div>
  );
};
