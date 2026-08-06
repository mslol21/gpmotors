'use client';

import React from 'react';
import { TransplayBadge } from '@/components/brand/TransplayBadge';
import { Truck, MapPin, ShieldCheck, Clock } from 'lucide-react';

export const LogisticsTransplay: React.FC = () => {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-xs font-bold text-[#E50914] uppercase tracking-wider">
              <Truck className="w-3.5 h-3.5" />
              Operação e Transporte
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
              Do nosso pátio <br />
              <span className="metallic-gradient">até você.</span>
            </h2>

            <p className="text-base text-[#C9C9C9] font-light leading-relaxed max-w-2xl">
              A GP Motors está estruturando sua operação para atender clientes em diferentes localidades, contando com parceiros estratégicos na logística automotiva.
            </p>

            {/* Feature Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0B0B0B] border border-white/10">
                <ShieldCheck className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Segurança na Rota</h4>
                  <p className="text-xs text-[#C9C9C9] mt-1">Veículos protegidos do pátio até o ponto de entrega acordado.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0B0B0B] border border-white/10">
                <Clock className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Rastreio e Alinhamento</h4>
                  <p className="text-xs text-[#C9C9C9] mt-1">Comunicação clara durante todas as etapas do transporte.</p>
                </div>
              </div>
            </div>

            {/* Co-Branding Transplay Badge */}
            <div className="pt-4">
              <TransplayBadge />
            </div>
          </div>

          {/* Right Column Logistics Map / Truck Visual */}
          <div className="lg:col-span-5 relative">
            <div className="glass-card rounded-3xl p-8 border border-white/15 relative overflow-hidden text-center group">
              <div className="absolute inset-0 bg-radial-gradient opacity-60" />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 rounded-2xl bg-[#151515] border border-white/15 flex items-center justify-center text-[#E50914] mb-6 group-hover:scale-110 transition-transform">
                  <Truck className="w-10 h-10" />
                </div>

                <h3 className="text-xl font-extrabold text-white uppercase tracking-tight mb-2">
                  Rede de Parceiros
                </h3>

                <p className="text-xs text-[#C9C9C9] leading-relaxed max-w-xs mb-6">
                  Conectando a GP Motors aos principais corredores automotivos através da parceria com a Transplay.
                </p>

                <div className="w-full py-3 px-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between text-xs text-[#C9C9C9]">
                  <span className="flex items-center gap-1.5 font-bold text-white">
                    <MapPin className="w-4 h-4 text-[#E50914]" /> Cobertura em Expansão
                  </span>
                  <span className="text-[10px] text-white/50 uppercase tracking-widest">Brasil</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
