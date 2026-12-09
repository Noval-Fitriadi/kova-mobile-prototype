import React from 'react';

export default function StatusBar({ showDynamicIsland = false }) {
  return (
    <div
      className="sticky top-0 z-30 w-full h-[44px] px-6 flex items-center justify-between bg-white/95 backdrop-blur-sm select-none shrink-0"
      aria-label="iOS Status Bar"
    >
      {/* Left: Time */}
      <span className="text-[15px] font-semibold tracking-tight text-[#18181B] leading-none">
        9:41
      </span>

      {/* Center: Optional Dynamic Island */}
      {showDynamicIsland && (
        <div
          className="w-[120px] h-[32px] rounded-full bg-[#09090B]"
          aria-hidden="true"
        />
      )}

      {/* Right: Cellular Signal, Wi-Fi, Battery */}
      <div className="flex items-center gap-[6px] text-[#18181B]">
        {/* 1. Cellular Signal (4 ascending bars) */}
        <svg
          width="17"
          height="12"
          viewBox="0 0 17 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" />
          <rect x="9" y="3" width="3" height="9" rx="1" fill="currentColor" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill="currentColor" />
        </svg>

        {/* 2. Wi-Fi Full */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M8 9.6C8.66274 9.6 9.2 10.1373 9.2 10.8C9.2 11.4627 8.66274 12 8 12C7.33726 12 6.8 11.4627 6.8 10.8C6.8 10.1373 7.33726 9.6 8 9.6Z"
            fill="currentColor"
          />
          <path
            d="M4.75 7.75C5.62 6.88 6.76 6.4 8 6.4C9.24 6.4 10.38 6.88 11.25 7.75"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M2.35 5.35C3.85 3.85 5.82 3 8 3C10.18 3 12.15 3.85 13.65 5.35"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M0.4 3.1C2.42 1.15 5.08 0 8 0C10.92 0 13.58 1.15 15.6 3.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* 3. Battery Full */}
        <svg
          width="25"
          height="12"
          viewBox="0 0 25 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="0.75"
            y="0.75"
            width="20.5"
            height="10.5"
            rx="2.75"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect x="2.5" y="2.5" width="17" height="7" rx="1.5" fill="currentColor" />
          <path
            d="M22.5 4V8C23.3 7.7 23.8 6.95 23.8 6C23.8 5.05 23.3 4.3 22.5 4Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
