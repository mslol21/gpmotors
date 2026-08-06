'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, MessageSquareCode, Users, BarChart3, Cpu, Sparkles } from 'lucide-react';

export const TechCIA: React.FC = () => {
  const pillars = [
    {
      title: 'Catálogo digital',
      desc: 'Apresentação detalhada de veículos com dados técnicos, fotos em alta resolução e especificações completas.',
      icon: LayoutGrid,
    },
    {
      title: 'Atendimento inteligente',
      desc: 'Canais integrados para responder com agilidade aos clientes em todas as fases da negociação.',
      icon: MessageSquareCode,
    },
    {
      title: 'Gestão de clientes',
      desc: 'Organização e acompanhamento de todas as interações, garantindo um relacionamento personalizado.',
      icon: Users,
    },
    {
      title: 'Dados e indicadores',
      desc: 'Inteligência aplicada ao monitoramento da operação para otimizar processos e tomadas de decisão.',
      icon: BarChart3,
    },
  ];

  return (
    <section className="py-24 bg-[#0B0B0B] relative border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-xs font-bold text-[#E50914] uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            Estrutura Tecnológica
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
            Uma operação construída <br />
            <span className="metallic-gradient">para o digital.</span>
          </h2>
          <p className="text-[#C9C9C9] font-light mt-3 text-base leading-relaxed">
            A GP Motors nasce com uma visão digital, conectando veículos, atendimento, clientes e processos em uma experiência única.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 relative flex flex-col justify-between border border-white/10 hover:border-[#E50914]/40 transition-all group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#151515] border border-white/10 flex items-center justify-center text-white group-hover:text-[#E50914] group-hover:border-[#E50914]/30 transition-all mb-6">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white uppercase mb-2 group-hover:text-[#E50914] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40 font-mono uppercase tracking-widest">
                  <span>Pilar 0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* C.IA Institutional Badge Banner */}
        <div className="glass-card p-6 rounded-2xl border border-white/15 bg-gradient-to-r from-black/80 via-[#0B0B0B] to-[#151515] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] font-black text-sm tracking-wider shrink-0">
              C.IA
            </div>
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block">
                C.IA — Estrutura Digital
              </span>
              <p className="text-xs text-[#C9C9C9] font-light">
                Responsável pelo desenvolvimento e arquitetura digital da operação GP Motors.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-[#C9C9C9] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
            Solução Sob Medida
          </div>
        </div>

      </div>
    </section>
  );
};
