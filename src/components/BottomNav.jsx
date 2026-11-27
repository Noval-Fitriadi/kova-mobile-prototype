import React from 'react';
import { Home, Package, User } from 'lucide-react';

export default function BottomNav({ activeTab, onNavigate, hasActiveOrder }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, target: 'screen-home' },
    { id: 'orders', label: 'Pesanan', icon: Package, target: 'screen-tracking', badge: hasActiveOrder },
    { id: 'profile', label: 'Profil', icon: User, target: 'screen-finder' },
  ];

  return (
    <nav className="sticky bottom-0 z-20 bg-white/85 backdrop-blur-md border-t border-[#E4E4E7] px-6 py-2.5">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.target)}
              className="relative flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors cursor-pointer"
            >
              <div className="relative">
                <Icon
                  strokeWidth={1.75}
                  className={`w-5 h-5 ${
                    isActive ? 'text-[#18181B]' : 'text-[#71717A]'
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#10B981]" />
                )}
              </div>
              <span
                className={`text-[11px] font-medium ${
                  isActive ? 'text-[#18181B] font-semibold' : 'text-[#71717A]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
