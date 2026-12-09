import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  CheckCircle2,
  MapPin,
  PackageCheck,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { semarangDeliverySlots } from '../data/mockData';
import BottomNav from './BottomNav';
import PriceDisplay from './PriceDisplay';
import StatusBar from './StatusBar';

const migrationSteps = [
  {
    step: 1,
    title: 'Siapkan HP Lama & Wi-Fi',
    desc: 'Pastikan baterai kedua HP minimal 50% dan terhubung ke Wi-Fi yang sama.',
  },
  {
    step: 2,
    title: 'Pindai QR Saat Menyalakan HP Baru',
    desc: 'Pilih "Salin Data dari HP Lama" lalu arahkan kamera ke kode QR di layar.',
  },
  {
    step: 3,
    title: 'Pilih WhatsApp, Kontak & Foto',
    desc: 'Centang data penting Anda—kurir VIP kami siap mendampingi hingga selesai.',
  },
];

export default function TrackingScreen({
  order,
  onChangeSlot,
  onBackHome,
  onNavigate,
}) {
  const [modalOpen, setModalOpen] = useState(false);

  if (!order) {
    return (
      <div className="flex flex-col min-h-screen bg-white text-[#18181B]">
        <StatusBar />
        <header className="px-5 pt-2 pb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.75} />
          </button>
          <h1 className="text-base font-bold">Status Pesanan</h1>
        </header>
        <main className="flex-1 px-5 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center">
            <PackageCheck className="w-6 h-6 text-[#71717A]" strokeWidth={1.75} />
          </div>
          <p className="text-sm font-bold text-[#18181B]">
            Belum ada pesanan aktif
          </p>
          <p className="text-xs text-[#71717A] max-w-[240px]">
            Pilih smartphone melalui Quick Finder untuk mengatur jadwal kirim VIP di Semarang.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="px-5 py-2.5 rounded-full bg-[#18181B] text-white text-xs font-semibold cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </main>
        <BottomNav activeTab="orders" onNavigate={onNavigate} hasActiveOrder={false} />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#18181B] relative">
      <StatusBar />
      {/* Header */}
      <header className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.75} />
        </button>
        <h1 className="text-sm font-bold text-[#18181B]">
          Pengiriman VIP Semarang
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-5 pb-8 space-y-5">
        {/* VIP Status Card */}
        <section className="rounded-2xl bg-[#18181B] text-white p-5 space-y-4 shadow-[0_8px_24px_-4px_rgba(24,24,27,0.18)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <Truck className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Kurir VIP Terjadwal</span>
            </span>
            <span className="text-[11px] text-white/70 font-medium">
              #{order.orderId}
            </span>
          </div>

          <div>
            <p className="text-xs text-white/70">Jadwal Kedatangan Anda</p>
            <h2 className="text-lg font-bold mt-0.5">{order.slot.timeLabel}</h2>
            <p className="text-xs text-white/80 mt-1">{order.slot.note}</p>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-white/85 min-w-0">
              <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate">{order.district.name}, Semarang</span>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#18181B] text-xs font-semibold hover:bg-white/90 transition-colors shrink-0 cursor-pointer"
            >
              <CalendarClock className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Ubah Jam Antar</span>
            </button>
          </div>
        </section>

        {/* Order Progress Timeline */}
        <section className="p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#18181B]">
              {order.product.name} ({order.storage})
            </p>
            <PriceDisplay amount={order.totalPrice} size="sm" />
          </div>

          <div className="space-y-2.5 pt-1">
            {[
              { label: `Pembayaran ${order.paymentMethod} Diterima`, done: true },
              { label: 'Unit Disiapkan & Dicek Tim Teknis', done: true },
              { label: 'Kurir VIP Berangkat Sesuai Jadwal', done: false },
            ].map((step) => (
              <div key={step.label} className="flex items-center gap-2.5">
                <CheckCircle2
                  strokeWidth={1.75}
                  className={`w-4 h-4 shrink-0 ${
                    step.done ? 'text-[#059669]' : 'text-[#A1A1AA]'
                  }`}
                />
                <span
                  className={`text-xs ${
                    step.done
                      ? 'font-semibold text-[#18181B]'
                      : 'text-[#71717A]'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Panduan 3 Langkah Pindah Data */}
        <section className="p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center shrink-0">
              <Smartphone className="w-4.5 h-4.5 text-[#18181B]" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#18181B]">
                Panduan 3 Langkah Pindah Data dari HP Lama
              </h3>
              <p className="text-[11px] text-[#71717A]">
                Khusus pembeli pertama — praktis & aman tanpa kehilangan chat
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {migrationSteps.map((item) => (
              <div
                key={item.step}
                className="p-3 rounded-xl bg-[#F4F5F7] flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-[#18181B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div>
                  <p className="text-xs font-bold text-[#18181B]">{item.title}</p>
                  <p className="text-[11px] text-[#71717A] mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav
        activeTab="orders"
        onNavigate={onNavigate}
        hasActiveOrder={true}
      />

      {/* Bottom-Sheet Modal: Ubah Jam Antar */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-center">
          <div className="w-full max-w-[393px] bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#18181B]">
                  Ubah Jam Antar Semarang
                </h3>
                <p className="text-xs text-[#71717A]">
                  Pilih jadwal baru sesuai waktu luang Anda
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F4F5F7] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#18181B]" strokeWidth={1.75} />
              </button>
            </div>

            <div className="space-y-2.5">
              {semarangDeliverySlots.map((slot) => {
                const isSelected = slot.id === order.slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      onChangeSlot(slot);
                      setModalOpen(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#18181B] bg-[#F4F5F7] ring-1 ring-[#18181B]'
                        : 'border-[#E4E4E7] bg-white hover:border-[#18181B]/40'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">
                        {slot.timeLabel}
                      </p>
                      <p className="text-xs text-[#71717A] mt-0.5">{slot.note}</p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#18181B] text-white'
                          : 'border border-[#E4E4E7]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" strokeWidth={2.2} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
