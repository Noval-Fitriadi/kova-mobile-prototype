import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { finderSteps } from '../data/mockData';
import StatusBar from './StatusBar';

export default function FinderScreen({ answers, onUpdateAnswer, onBack, onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = finderSteps[stepIndex];
  const selectedValue = answers[currentStep.key];

  const handleNext = () => {
    if (!selectedValue) return;
    if (stepIndex < finderSteps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const progressPercent = ((stepIndex + 1) / finderSteps.length) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#18181B]">
      <StatusBar />
      {/* Top Bar */}
      <header className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-[#F4F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" strokeWidth={1.75} />
        </button>

        <span className="text-xs font-semibold text-[#71717A] tracking-wide">
          Langkah {currentStep.step}/{finderSteps.length}
        </span>

        <div className="w-10" />
      </header>

      {/* Progress Bar */}
      <div className="px-5 pb-5">
        <div className="h-1.5 w-full rounded-full bg-[#F4F5F7] overflow-hidden">
          <div
            className="h-full bg-[#18181B] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question & Options */}
      <main className="flex-1 px-5 pb-6 flex flex-col">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-[#18181B] leading-snug">
            {currentStep.title}
          </h1>
          <p className="text-xs text-[#71717A] mt-1.5 leading-relaxed">
            {currentStep.subtitle}
          </p>
        </div>

        <div className="space-y-3 flex-1">
          {currentStep.options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onUpdateAnswer(currentStep.key, opt.value)}
                className={`w-full text-left p-4 rounded-2xl border shadow-[0_8px_24px_-4px_rgba(24,24,27,0.06)] transition-all flex items-start justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'border-[#18181B] bg-[#F4F5F7] ring-1 ring-[#18181B]'
                    : 'border-[#E4E4E7] bg-white hover:border-[#18181B]/40'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#18181B]">{opt.title}</p>
                  <p className="text-xs text-[#71717A] leading-relaxed">
                    {opt.desc}
                  </p>
                </div>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isSelected
                      ? 'bg-[#18181B] text-white'
                      : 'border border-[#E4E4E7] bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={2.2} />}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Sticky Bottom CTA */}
      <footer className="sticky bottom-0 bg-white/85 backdrop-blur-md border-t border-[#E4E4E7] px-5 py-4">
        <button
          type="button"
          disabled={!selectedValue}
          onClick={handleNext}
          className={`w-full py-3.5 px-5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
            selectedValue
              ? 'bg-[#18181B] text-white hover:bg-[#27272A] cursor-pointer'
              : 'bg-[#F4F5F7] text-[#71717A] cursor-not-allowed'
          }`}
        >
          <span>
            {stepIndex < finderSteps.length - 1
              ? 'Lanjutkan'
              : 'Lihat Rekomendasi'}
          </span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </footer>
    </div>
  );
}
