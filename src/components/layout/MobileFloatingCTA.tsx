'use client';

import React from 'react';
import { MessageSquare, Phone } from 'lucide-react';

interface MobileFloatingCTAProps {
  onOpenWhatsApp?: () => void;
}

export const MobileFloatingCTA: React.FC<MobileFloatingCTAProps> = ({ onOpenWhatsApp }) => {
  const handleClick = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      const msg = encodeURIComponent("Olá, GP Motors! Gostaria de atendimento via WhatsApp.");
      window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-black/90 backdrop-blur-xl border-t border-white/10 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <button
          onClick={handleClick}
          className="flex-1 py-3 px-4 rounded-xl bg-[#E50914] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(229,9,20,0.4)] active:scale-95 transition-all"
        >
          <MessageSquare className="w-4 h-4 fill-white" />
          Falar com a GP Motors
        </button>

        <a
          href="tel:5511999999999"
          className="w-12 h-12 rounded-xl bg-[#151515] border border-white/15 text-white flex items-center justify-center active:scale-95 transition-all"
          aria-label="Ligar para a GP Motors"
        >
          <Phone className="w-5 h-5 text-[#E50914]" />
        </a>
      </div>
    </div>
  );
};
