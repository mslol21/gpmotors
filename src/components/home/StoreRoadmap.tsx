'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Store, Globe, TrendingUp, Sparkles, CheckCircle2, CircleDashed } from 'lucide-react';

export const StoreRoadmap: React.FC = () => {
  const phases = [
    {
      phase: 'FASE 01',
      title: 'Operação Digital',
      desc: 'Catálogo online completo, atendimento via WhatsApp e estrutura logística com parceiros.',
      status: 'Em Operação',
      icon: Globe,
      active: true,
    },
    {
      phase: 'FASE 02',
      title: 'Expansão de Parceiros',
      desc: 'Ampliação da rede de veículos, novos polos logísticos e integração de inteligência comercial.',
      status: 'Em Planejamento',
      icon: TrendingUp,
      active: false,
    },
    {
      phase: 'FASE 03',
      title: 'Loja Física',
      desc: 'Inauguração de um espaço físico com conceito premium, atendimento exclusivo e experiência de marca.',
      status: 'Futuro Projeto',
      icon: Store,
      active: false,
    },
    {
      phase: 'FASE 04',
      title: 'Ecossistema GP Motors',
      desc: 'Plataforma integrada de soluções automotivas, serviços financeiros e expansão nacional.',
      status: 'Visão de Futuro',
      icon: Sparkles,
      active: false,
    },
  ];

  return (
    <section className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-xs font-bold text-[#E50914] uppercase tracking-wider mb-4">
            <Store className="w-3.5 h-3.5" />
            Visão de Expansão
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
            Hoje no digital. <br />
            <span className="metallic-gradient">Amanhã, também perto de você.</span>
          </h2>
          <p className="text-[#C9C9C9] font-light mt-4 text-base leading-relaxed">
            A GP Motors começa online, mas nosso projeto vai além. A próxima etapa é transformar essa experiência digital em uma operação física completa.
          </p>
        </div>

        {/* 4 Phases Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {phases.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`glass-card rounded-2xl p-6 relative flex flex-col justify-between border ${
                  item.active
                    ? 'border-[#E50914] red-glow-text bg-gradient-to-b from-[#E50914]/10 to-transparent'
                    : 'border-white/10 opacity-80 hover:opacity-100'
                }`}
              >
                <div>
                  {/* Status Indicator */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${
                        item.active
                          ? 'bg-[#E50914] text-white border-[#E50914]'
                          : 'bg-white/5 text-[#C9C9C9] border-white/10'
                      }`}
                    >
                      {item.phase}
                    </span>

                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                        item.active
                          ? 'bg-[#E50914] text-white border-[#E50914]'
                          : 'bg-[#151515] text-[#C9C9C9] border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white uppercase mb-2 flex items-center gap-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white/70">{item.status}</span>
                  {item.active ? (
                    <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                  ) : (
                    <CircleDashed className="w-4 h-4 text-white/30" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
