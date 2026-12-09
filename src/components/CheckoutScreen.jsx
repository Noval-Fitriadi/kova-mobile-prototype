import React from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Clock,
  MapPin,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import {
  semarangDeliverySlots,
  semarangDistricts,
} from '../data/mockData';
import PhoneHardwareRender from './PhoneHardwareRender';
import PriceDisplay from './PriceDisplay';
import StatusBar from './StatusBar';

export default function CheckoutScreen({
  product,
  selectedColor,
  selectedStorage,
  selectedDistrict,
  selectedSlot,
  paymentMethod,
  onSelectDistrict,
  onSelectSlot,
  onSelectPayment,
  onBack,
  onConfirmOrder,
}) {
  const storageObj =
    product.storageOptions.find((s) => s.label === selectedStorage) ||
    product.storageOptions[0];
  const unitPrice = product.basePrice + storageObj.priceDelta;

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
        <h1 className="text-sm font-bold text-[#18181B]">
          Jadwal Kirim & Pembayaran
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-5 pb-8 space-y-5">
        {/* Ringkasan Unit */}
        <section className="p-3.5 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] flex items-center gap-3.5">
          <div className="w-14 h-16 rounded-xl bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] border border-[#E4E4E7]/70 flex items-center justify-center shrink-0">
            <PhoneHardwareRender
              variant={selectedColor}
              size="sm"
              isFold={product.id === 'nf-ultra-fold'}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#18181B] truncate">
              {product.name}
            </p>
            <p className="text-xs text-[#71717A] mt-0.5">
              {selectedColor.name} • {selectedStorage}
            </p>
            <div className="mt-1">
              <PriceDisplay amount={unitPrice} size="sm" />
            </div>
          </div>
        </section>

        {/* Alamat Area Semarang */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#18181B]" strokeWidth={1.75} />
            <h2 className="text-sm font-bold text-[#18181B]">
              Lokasi Antar Area Semarang
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {semarangDistricts.map((dist) => {
              const isSelected = dist.id === selectedDistrict.id;
              return (
                <button
                  key={dist.id}
                  type="button"
                  onClick={() => onSelectDistrict(dist)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${isSelected
                      ? 'bg-[#18181B] text-white border-[#18181B]'
                      : 'bg-white text-[#71717A] border-[#E4E4E7] hover:border-[#18181B]/40'
                    }`}
                >
                  {dist.name}
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-xl bg-[#F4F5F7] border border-[#E4E4E7]">
            <p className="text-xs font-bold text-[#18181B]">
              Ali — {selectedDistrict.name}
            </p>
            <p className="text-xs text-[#71717A] mt-0.5 leading-relaxed">
              {selectedDistrict.sampleAddress}, Kota Semarang
            </p>
          </div>
        </section>

        {/* Slot Jam Kurir Semarang */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#18181B]" strokeWidth={1.75} />
            <h2 className="text-sm font-bold text-[#18181B]">
              Pilih Slot Jam Kurir VIP
            </h2>
          </div>

          <div className="space-y-2.5">
            {semarangDeliverySlots.map((slot) => {
              const isSelected = slot.id === selectedSlot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => onSelectSlot(slot)}
                  className={`w-full text-left p-3.5 rounded-2xl border shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] transition-all flex items-center justify-between gap-3 cursor-pointer ${isSelected
                      ? 'border-[#18181B] bg-[#F4F5F7] ring-1 ring-[#18181B]'
                      : 'border-[#E4E4E7] bg-white hover:border-[#18181B]/40'
                    }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-[#18181B]">
                        {slot.timeLabel}
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#E4E4E7] text-[10px] font-semibold text-[#18181B]">
                        {slot.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#71717A]">{slot.note}</p>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${isSelected
                        ? 'bg-[#18181B] text-white'
                        : 'border border-[#E4E4E7] bg-white'
                      }`}
                  >
                    {isSelected && <Check className="w-3 h-3" strokeWidth={2.2} />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Metode Pembayaran Instan */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-bold text-[#18181B]">
            Metode Pembayaran Instan
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'QRIS', label: 'QRIS Instan', sub: 'Semua e-wallet & m-banking', icon: QrCode },
              { id: 'VA', label: 'Virtual Account', sub: 'BCA / Mandiri / BNI', icon: Building2 },
            ].map((m) => {
              const Icon = m.icon;
              const isSelected = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectPayment(m.id)}
                  className={`p-3.5 rounded-2xl border shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] text-left transition-all cursor-pointer ${isSelected
                      ? 'border-[#18181B] bg-[#F4F5F7] ring-1 ring-[#18181B]'
                      : 'border-[#E4E4E7] bg-white hover:border-[#18181B]/40'
                    }`}
                >
                  <Icon className="w-4 h-4 text-[#18181B] mb-2" strokeWidth={1.75} />
                  <p className="text-xs font-bold text-[#18181B]">{m.label}</p>
                  <p className="text-[11px] text-[#71717A] mt-0.5">{m.sub}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Ringkasan Harga Dinamis */}
        <section className="p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] space-y-2.5">
          <div className="flex justify-between items-center text-xs text-[#71717A]">
            <span>Harga Perangkat ({selectedStorage})</span>
            <PriceDisplay amount={unitPrice} size="sm" />
          </div>
          <div className="flex justify-between items-center text-xs text-[#71717A]">
            <span>Kurir VIP Terjadwal ({selectedDistrict.name})</span>
            <span className="font-semibold text-[#059669]">Gratis</span>
          </div>
          <div className="pt-2.5 border-t border-[#E4E4E7] flex justify-between items-center">
            <span className="text-xs font-bold text-[#18181B]">Total Bayar</span>
            <PriceDisplay amount={unitPrice} size="lg" />
          </div>
        </section>
      </main>

      {/* Glassmorphism Sticky Bottom CTA */}
      <footer className="sticky bottom-0 z-20 bg-white/85 backdrop-blur-md border-t border-[#E4E4E7] px-5 py-4 space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#71717A]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#18181B]" strokeWidth={1.75} />
          <span>Garansi resmi & unit dicek langsung di depan Anda</span>
        </div>
        <button
          type="button"
          onClick={onConfirmOrder}
          className="w-full py-3.5 px-5 rounded-full bg-[#18181B] text-white text-sm font-semibold hover:bg-[#27272A] transition-colors cursor-pointer"
        >
          Konfirmasi & Bayar
        </button>
      </footer>
    </div>
  );
}
