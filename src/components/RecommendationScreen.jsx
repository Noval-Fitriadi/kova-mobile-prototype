import React from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import PhoneHardwareRender from './PhoneHardwareRender';
import PriceDisplay from './PriceDisplay';
import StatusBar from './StatusBar';

export default function RecommendationScreen({
  recommendations,
  onSelectProduct,
  onRetakeQuiz,
  onBack,
}) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#18181B]">
      <StatusBar />
      {/* Header */}
      <header className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.75} />
        </button>
        <span className="text-sm font-bold text-[#18181B]">
          Rekomendasi Untuk Anda
        </span>
        <button
          type="button"
          onClick={onRetakeQuiz}
          title="Ulangi Kuis"
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </header>

      <main className="flex-1 px-5 pb-8 space-y-4">
        <div className="p-3.5 rounded-2xl bg-[#F4F5F7] border border-[#E4E4E7] flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#18181B] shrink-0" strokeWidth={1.75} />
          <p className="text-xs text-[#71717A] leading-relaxed">
            Berikut <strong className="text-[#18181B]">{recommendations.length} pilihan terbaik</strong> yang paling cocok dengan gaya kerja & anggaran Anda.
          </p>
        </div>

        <div className="space-y-3.5">
          {recommendations.map((product, idx) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`rounded-2xl p-4 border shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] transition-all cursor-pointer ${
                idx === 0
                  ? 'border-[#18181B] bg-white'
                  : 'border-[#E4E4E7] bg-white hover:border-[#18181B]/40'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  {product.computedMatchScore ?? product.matchScore}% Cocok
                </span>
                {idx === 0 && (
                  <span className="text-[11px] font-semibold text-[#71717A]">
                    Paling Direkomendasikan
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-24 rounded-xl bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] border border-[#E4E4E7]/70 flex items-center justify-center shrink-0">
                  <PhoneHardwareRender
                    variant={product.colors[0]}
                    size="md"
                    isFold={product.id === 'nf-ultra-fold'}
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <h2 className="text-base font-bold text-[#18181B]">
                      {product.name}
                    </h2>
                    <p className="text-xs text-[#71717A] line-clamp-2 mt-0.5">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="space-y-1">
                    {product.benefits.slice(0, 2).map((b) => (
                      <div key={b} className="flex items-center gap-1.5 text-xs text-[#18181B]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4E4E7] flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-[#71717A]">Mulai dari</p>
                  <PriceDisplay amount={product.basePrice} size="md" />
                </div>
                <span className="px-4 py-2 rounded-full bg-[#18181B] text-white text-xs font-semibold">
                  Pilih & Lihat Detail
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
