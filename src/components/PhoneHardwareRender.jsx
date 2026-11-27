import React, { useId } from 'react';

const getPalette = (variant) => {
  const hex = typeof variant === 'string' ? variant : variant?.hex || '#18181B';
  const name = (typeof variant === 'object' ? variant?.name : '') || '';
  const lower = `${name} ${hex}`.toLowerCase();

  if (lower.includes('sand') || lower.includes('gold') || lower.includes('rose')) {
    return {
      frameStart: '#E8DACB',
      frameMid: '#C7B299',
      frameEnd: '#9E8870',
      wallTop: '#29221C',
      wallMid: '#78624D',
      wallBot: '#E6D4C0',
      accent: '#F5E6D3',
    };
  }
  if (lower.includes('sage') || lower.includes('green') || lower.includes('mint')) {
    return {
      frameStart: '#DDE7DE',
      frameMid: '#B7C7B9',
      frameEnd: '#859988',
      wallTop: '#16241B',
      wallMid: '#4A6B54',
      wallBot: '#CBD5CC',
      accent: '#E6F0E7',
    };
  }
  if (
    lower.includes('silver') ||
    lower.includes('titanium') ||
    lower.includes('white') ||
    lower.includes('pearl') ||
    lower.includes('glacier')
  ) {
    return {
      frameStart: '#F4F4F5',
      frameMid: '#D4D4D8',
      frameEnd: '#A1A1AA',
      wallTop: '#1E293B',
      wallMid: '#475569',
      wallBot: '#CBD5E1',
      accent: '#F8FAFC',
    };
  }
  return {
    frameStart: '#3F3F46',
    frameMid: '#18181B',
    frameEnd: '#09090B',
    wallTop: '#09090B',
    wallMid: '#27272A',
    wallBot: '#52525B',
    accent: '#E4E4E7',
  };
};

export default function PhoneHardwareRender({
  variant = '#18181B',
  size = 'lg',
  isFold = false,
}) {
  const uid = useId().replace(/:/g, '');
  const palette = getPalette(variant);

  const dims =
    size === 'sm'
      ? { w: isFold ? 52 : 38, h: 68 }
      : size === 'md'
        ? { w: isFold ? 66 : 48, h: 86 }
        : { w: isFold ? 138 : 104, h: 192 };

  const vbW = isFold ? 140 : 104;
  const vbH = 196;

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <svg
        width={dims.w}
        height={dims.h}
        viewBox={`0 0 ${vbW} ${vbH}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_12px_18px_rgba(15,23,42,0.18)] transition-all duration-300"
      >
        <defs>
          <linearGradient id={`frame-${uid}`} x1="0" y1="0" x2={vbW} y2={vbH} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.frameStart} />
            <stop offset="50%" stopColor={palette.frameMid} />
            <stop offset="100%" stopColor={palette.frameEnd} />
          </linearGradient>

          <linearGradient id={`wall-${uid}`} x1="10" y1="10" x2={vbW - 10} y2={vbH - 10} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.wallTop} />
            <stop offset="55%" stopColor={palette.wallMid} />
            <stop offset="100%" stopColor={palette.wallBot} />
          </linearGradient>

          <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2={vbW} y2={vbH * 0.7} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Side Hardware Buttons */}
        <rect x={vbW - 2} y="48" width="2" height="22" rx="1" fill={palette.frameEnd} />
        <rect x="0" y="42" width="2" height="14" rx="1" fill={palette.frameEnd} />
        <rect x="0" y="62" width="2" height="14" rx="1" fill={palette.frameEnd} />

        {/* Outer Titanium / Metallic Chassis */}
        <rect
          x="2"
          y="2"
          width={vbW - 4}
          height={vbH - 4}
          rx="22"
          fill={`url(#frame-${uid})`}
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Thin Dark Bezel */}
        <rect
          x="5.5"
          y="5.5"
          width={vbW - 11}
          height={vbH - 11}
          rx="18.5"
          fill="#09090B"
        />

        {/* OLED Display */}
        <rect
          x="8"
          y="8"
          width={vbW - 16}
          height={vbH - 16}
          rx="16"
          fill={`url(#wall-${uid})`}
        />

        {/* Subtle Studio Wallpaper Abstract Arc */}
        <circle
          cx={vbW * 0.65}
          cy={vbH * 0.45}
          r={vbW * 0.42}
          fill={palette.accent}
          fillOpacity="0.12"
        />
        <circle
          cx={vbW * 0.35}
          cy={vbH * 0.72}
          r={vbW * 0.34}
          fill={palette.accent}
          fillOpacity="0.1"
        />

        {/* Fold Center Hinge Line */}
        {isFold && (
          <line
            x1={vbW / 2}
            y1="8"
            x2={vbW / 2}
            y2={vbH - 8}
            stroke="#000000"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        )}

        {/* Dynamic Island & Front Camera Lens */}
        <rect
          x={vbW / 2 - 15}
          y="14"
          width="30"
          height="9"
          rx="4.5"
          fill="#09090B"
        />
        <circle cx={vbW / 2 + 8} cy="18.5" r="2.2" fill="#1E293B" />
        <circle cx={vbW / 2 + 8.5} cy="18" r="0.8" fill="#60A5FA" fillOpacity="0.7" />

        {/* Screen Time / Minimalist Lockscreen Accent */}
        <rect
          x={vbW / 2 - 16}
          y="34"
          width="32"
          height="4"
          rx="2"
          fill="#FFFFFF"
          fillOpacity="0.28"
        />

        {/* Home Indicator */}
        <rect
          x={vbW / 2 - 16}
          y={vbH - 15}
          width="32"
          height="2.5"
          rx="1.25"
          fill="#FFFFFF"
          fillOpacity="0.55"
        />

        {/* Glass Reflection Overlay */}
        <path
          d={`M8 24 C8 15.16 15.16 8 24 8 L${vbW - 24} 8 C${vbW - 15.16} 8 ${vbW - 8} 15.16 ${vbW - 8} 24 L${vbW - 8} ${vbH * 0.42} L8 ${vbH * 0.72} Z`}
          fill={`url(#glass-${uid})`}
        />
      </svg>

      {/* Soft Studio Floor Shadow */}
      {size === 'lg' && (
        <div
          className="mt-1.5 h-2.5 rounded-full bg-slate-900/15 blur-[5px]"
          style={{ width: dims.w * 0.85 }}
        />
      )}
    </div>
  );
}
