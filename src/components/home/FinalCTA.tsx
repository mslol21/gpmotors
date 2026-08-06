'use client';

import React from 'react';
import Link from 'next/link';
import { MessageSquare, Car, ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onOpenWhatsApp?: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenWhatsApp }) => {
  const handleWhatsApp = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      const msg = encodeURIComponent("Olá, GP Motors! Gostaria de iniciar uma negociação.");
      window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
    }
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-radial-gradient opacity-80 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="glass-card rounded-3xl p-10 sm:p-16 border border-white/20 relative overflow-hidden bg-gradient-to-b from-[#0B0B0B] via-[#050505] to-black shadow-[0_20px_60px_rgba(229,9,20,0.15)]">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#E50914]/20 rounded-full blur-3xl pointer-events-none" />

          <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-4 block">
            PRONTO PARA COMEÇAR?
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
            Encontrou o seu <br />
            <span className="metallic-gradient">próximo veículo?</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#C9C9C9] max-w-xl mx-auto font-light">
            Fale com a GP Motors e comece sua negociação.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              href="/veiculos"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Car className="w-4 h-4" />
              <span>Ver veículos</span>
            </Link>

            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider text-white bg-[#E50914] hover:bg-[#ff1e27] transition-all red-glow flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Falar no WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
