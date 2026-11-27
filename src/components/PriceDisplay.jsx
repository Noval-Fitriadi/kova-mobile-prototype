import React from 'react';

export function formatNominal(amount) {
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function PriceDisplay({
  amount,
  size = 'lg',
  className = '',
}) {
  const numClass =
    size === 'sm'
      ? 'text-sm font-bold tracking-tight text-[#18181B]'
      : size === 'md'
        ? 'text-base font-bold tracking-tight text-[#18181B]'
        : 'text-xl font-bold tracking-tight text-[#18181B]';

  return (
    <span className={`inline-flex items-baseline gap-1 ${className}`}>
      <span className="text-xs font-medium text-[#71717A]">Rp</span>
      <span className={numClass}>{formatNominal(amount)}</span>
    </span>
  );
}
