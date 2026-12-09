import React, { useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Check,
  Heart,
  ShieldCheck,
  Smartphone,
  Star,
  Sun,
  Zap,
} from 'lucide-react';
import { formatIDR } from '../data/mockData';
import PhoneHardwareRender from './PhoneHardwareRender';
import PriceDisplay from './PriceDisplay';
import StatusBar from './StatusBar';

const benefitIcons = [Smartphone, Zap, Sun, ShieldCheck];

export default function DetailScreen({
  product,
  selectedColor,
  selectedStorage,
  onSelectColor,
  onSelectStorage,
  onBack,
  onProceedToCheckout,
}) {
  const [liked, setLiked] = useState(false);

  const storageObj =
    product.storageOptions.find((s) => s.label === selectedStorage) ||
    product.storageOptions[0];
  const totalPrice = product.basePrice + storageObj.priceDelta;

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#18181B]">
      <StatusBar />
      {/* Top Bar */}
      <header className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.75} />
        </button>

        <span className="text-xs font-semibold text-[#71717A]">
          Detail Perangkat
        </span>

        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <Heart
            strokeWidth={1.75}
            className={`w-4.5 h-4.5 ${
              liked ? 'fill-[#18181B] text-[#18181B]' : 'text-[#18181B]'
            }`}
          />
        </button>
      </header>

      <main className="flex-1 px-5 pb-8 space-y-5">
        {/* Title & Rating */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18181B]">
            {product.name}
          </h1>
          <p className="text-xs text-[#71717A] mt-1 leading-relaxed">
            {product.tagline}
          </p>
          <div className="flex items-center gap-1.5 mt-2">
            <Star className="w-3.5 h-3.5 fill-[#18181B] text-[#18181B]" strokeWidth={1.75} />
            <span className="text-xs font-bold text-[#18181B]">
              {product.rating}
            </span>
            <span className="text-xs text-[#71717A]">
              ({product.reviews} ulasan eksekutif)
            </span>
          </div>
        </div>

        {/* Studio Display Stage */}
        <div className="w-full h-64 rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] border border-[#E4E4E7] flex flex-col items-center justify-center relative shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)]">
          <PhoneHardwareRender
            variant={selectedColor}
            size="lg"
            isFold={product.id === 'nf-ultra-fold'}
          />
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((c) => (
              <span
                key={c.name}
                className={`h-1.5 rounded-full transition-all ${
                  c.name === selectedColor.name
                    ? 'w-4 bg-[#18181B]'
                    : 'w-1.5 bg-[#94A3B8]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 4 Non-Technical Benefit Cards Grid */}
        <section className="grid grid-cols-2 gap-2.5">
          {product.benefits.map((benefit, idx) => {
            const Icon = benefitIcons[idx] || BatteryCharging;
            return (
              <div
                key={benefit}
                className="p-3 rounded-xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] flex items-start gap-2.5"
              >
                <div className="w-7 h-7 rounded-lg bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#18181B]" strokeWidth={1.75} />
                </div>
                <p className="text-[11px] font-semibold text-[#18181B] leading-snug">
                  {benefit}
                </p>
              </div>
            );
          })}
        </section>

        {/* Color Selector */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#18181B]">Pilih Warna</h2>
            <span className="text-xs text-[#71717A] font-medium">
              {selectedColor.name}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {product.colors.map((color) => {
              const isSelected = color.name === selectedColor.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onSelectColor(color)}
                  aria-label={color.name}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#18181B] ring-offset-2'
                      : 'border border-[#E4E4E7]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {isSelected && (
                    <Check
                      strokeWidth={2.2}
                      className={`w-4 h-4 ${
                        color.hex.toLowerCase() === '#f4f4f5' ||
                        color.hex.toLowerCase() === '#fafafa' ||
                        color.hex.toLowerCase() === '#d4d4d8'
                          ? 'text-[#18181B]'
                          : 'text-white'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Storage Selector */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#18181B]">
              Kapasitas Memori
            </h2>
            <span className="text-xs text-[#71717A]">
              Ruang simpan foto & dokumen
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {product.storageOptions.map((opt) => {
              const isSelected = opt.label === selectedStorage;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onSelectStorage(opt.label)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#18181B] bg-[#18181B] text-white shadow-[0_8px_24px_-4px_rgba(24,24,27,0.16)]'
                      : 'border-[#E4E4E7] bg-white text-[#18181B] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] hover:border-[#18181B]/40'
                  }`}
                >
                  <p className="text-sm font-bold">{opt.label}</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? 'text-white/75' : 'text-[#71717A]'
                    }`}
                  >
                    {opt.priceDelta === 0
                      ? 'Kapasitas Standar'
                      : `+ ${formatIDR(opt.priceDelta)}`}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Glassmorphism Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-20 bg-white/85 backdrop-blur-md border-t border-[#E4E4E7] px-5 py-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] text-[#71717A] font-medium">Total Harga</p>
          <PriceDisplay amount={totalPrice} size="lg" />
        </div>

        <button
          type="button"
          onClick={onProceedToCheckout}
          className="px-5 py-3.5 rounded-full bg-[#18181B] text-white text-xs font-semibold hover:bg-[#27272A] transition-colors cursor-pointer shrink-0"
        >
          Atur Jadwal Kirim
        </button>
      </footer>
    </div>
  );
}
