import React from 'react';
import { ArrowRight, CalendarClock, ChevronRight, Search, Sparkles } from 'lucide-react';
import PhoneHardwareRender from './PhoneHardwareRender';
import PriceDisplay from './PriceDisplay';
import BottomNav from './BottomNav';
import StatusBar from './StatusBar';

export default function HomeScreen({
  products,
  onStartFinder,
  onSelectProduct,
  onNavigate,
  hasActiveOrder,
}) {
  const curated = products.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#18181B]">
      <StatusBar />
      {/* Top Header */}
      <header className="px-5 pt-2 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#18181B] text-white flex items-center justify-center text-sm font-semibold shadow-sm">
            AL
          </div>
          <div>
            <p className="text-xs text-[#71717A] font-medium">Kova</p>
            <h1 className="text-base font-bold tracking-tight text-[#18181B]">
              Halo, Ali
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={onStartFinder}
          title="Jadwal Kirim Semarang"
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <CalendarClock className="w-4.5 h-4.5" strokeWidth={1.75} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-5 pb-6 space-y-6">
        {/* Search Trigger */}
        <button
          type="button"
          onClick={onStartFinder}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F4F5F7] border border-[#E4E4E7] text-left hover:border-[#18181B]/30 transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4 text-[#71717A]" strokeWidth={1.75} />
          <span className="text-sm text-[#71717A]">
            Cari smartphone sesuai kebutuhan Anda...
          </span>
        </button>

        {/* Dark Executive Hero Card: 30-Second Quick Finder */}
        <section className="rounded-2xl bg-[#18181B] text-white p-5 relative overflow-hidden shadow-[0_8px_24px_-4px_rgba(24,24,27,0.18)]">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-3 flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium text-white/90">
                <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                <span>30-Second Quick Finder</span>
              </div>
              <div>
                <h2 className="text-xl font-bold leading-snug tracking-tight">
                  Bingung pilih HP tanpa istilah teknis?
                </h2>
                <p className="text-xs text-white/70 mt-1.5 leading-relaxed">
                  Jawab 3 pertanyaan singkat, kami pilihkan unit paling pas untuk rutinitas kerja Anda di Semarang.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartFinder}
                className="inline-flex items-center gap-2 bg-white text-[#18181B] text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors cursor-pointer"
              >
                <span>Mulai Cari Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </section>

        {/* Pilihan Profesional */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#18181B]">
                Pilihan Profesional
              </h3>
              <p className="text-xs text-[#71717A]">
                Kurasi terbaik untuk rapat, mobilitas & produktivitas
              </p>
            </div>
            <button
              type="button"
              onClick={onStartFinder}
              className="text-xs font-semibold text-[#18181B] hover:underline cursor-pointer"
            >
              Filter
            </button>
          </div>

          <div className="space-y-3">
            {curated.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectProduct(item)}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] hover:border-[#18181B]/40 transition-all cursor-pointer"
              >
                {/* Studio Display Stage */}
                <div className="w-16 h-20 rounded-xl bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] border border-[#E4E4E7]/70 flex items-center justify-center shrink-0">
                  <PhoneHardwareRender
                    variant={item.colors[0]}
                    size="sm"
                    isFold={item.id === 'nf-ultra-fold'}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#18181B] truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#71717A] line-clamp-1 mt-0.5">
                    {item.benefits[0]}
                  </p>
                  <div className="mt-1.5">
                    <PriceDisplay amount={item.basePrice} size="sm" />
                  </div>
                </div>

                <div className="w-9 h-9 rounded-xl bg-[#18181B] text-white flex items-center justify-center shrink-0">
                  <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav
        activeTab="home"
        onNavigate={onNavigate}
        hasActiveOrder={hasActiveOrder}
      />
    </div>
  );
}
