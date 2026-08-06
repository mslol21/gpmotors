'use client';

import React from 'react';
import { MessageSquareQuote, ShieldCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#0B0B0B] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#151515] border border-white/15 flex items-center justify-center text-[#E50914] mx-auto mb-6">
            <MessageSquareQuote className="w-8 h-8" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-4">
            Depoimentos de <span className="metallic-gradient">Clientes</span>
          </h2>

          {/* Clean Administrative Placeholder Card */}
          <div className="glass-card p-8 rounded-2xl border border-white/10 bg-black/60 max-w-xl mx-auto">
            <p className="text-sm font-semibold text-[#C9C9C9] tracking-wide">
              "Depoimentos de clientes aparecerão aqui."
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-xs text-white/50">
              <ShieldCheck className="w-4 h-4 text-[#E50914]" />
              <span>Avaliações reais pós-atendimento digital e entregas concluídas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
