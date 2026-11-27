import React from 'react';

export default function PhoneMockup({ colorHex = '#18181B', size = 'md', isFold = false }) {
  const dims =
    size === 'sm'
      ? { w: isFold ? 56 : 42, h: 72, r: 10 }
      : size === 'md'
        ? { w: isFold ? 72 : 52, h: 88, r: 12 }
        : { w: isFold ? 132 : 96, h: 176, r: 22 };

  const isLight =
    colorHex.toLowerCase() === '#f4f4f5' ||
    colorHex.toLowerCase() === '#fafafa' ||
    colorHex.toLowerCase() === '#d4d4d8';

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: dims.w, height: dims.h }}
    >
      <div
        className="w-full h-full relative overflow-hidden shadow-md transition-colors duration-300"
        style={{
          backgroundColor: colorHex,
          borderRadius: dims.r,
          border: isLight ? '1.5px solid #D4D4D8' : '1.5px solid #27272A',
        }}
      >
        {/* Subtle metallic sheen */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 55%)',
          }}
        />
        {/* Camera module */}
        <div
          className="absolute top-2.5 left-2.5 rounded-lg bg-[#09090B]/85 border border-white/15 flex flex-col items-center justify-center gap-1"
          style={{
            width: size === 'lg' ? 28 : 14,
            height: size === 'lg' ? 32 : 16,
          }}
        >
          <div
            className="rounded-full bg-[#27272A] border border-white/25"
            style={{ width: size === 'lg' ? 9 : 4, height: size === 'lg' ? 9 : 4 }}
          />
          <div
            className="rounded-full bg-[#27272A] border border-white/25"
            style={{ width: size === 'lg' ? 9 : 4, height: size === 'lg' ? 9 : 4 }}
          />
        </div>
        {isFold && (
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-black/20" />
        )}
      </div>
    </div>
  );
}
