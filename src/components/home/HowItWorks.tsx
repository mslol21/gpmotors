'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, Handshake, CheckCircle2, Truck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Você encontra',
      desc: 'Escolha o veículo que mais combina com você no nosso catálogo digital.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Você conversa',
      desc: 'Entre em contato com nossa equipe especialista via atendimento digital.',
      icon: MessageSquare,
    },
    {
      step: '03',
      title: 'Você negocia',
      desc: 'Receba atendimento e informações sobre o veículo com total transparência.',
      icon: Handshake,
    },
    {
      step: '04',
      title: 'Você compra',
      desc: 'Conclua sua negociação de forma ágil e segura com a GP Motors.',
      icon: CheckCircle2,
    },
    {
      step: '05',
      title: 'Você recebe',
      desc: 'A operação logística será organizada conforme as condições da negociação e disponibilidade dos parceiros.',
      icon: Truck,
    },
  ];

  return (
    <section className="py-24 bg-[#0B0B0B] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-3 block">
            JORNADA DE COMPRA
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Como funciona a <span className="metallic-gradient">experiência GP</span>
          </h2>
          <p className="text-[#C9C9C9] font-light mt-3 text-base">
            Um processo direto, seguro e 100% focado no seu comodismo.
          </p>
        </div>

        {/* Timeline Desktop/Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 relative flex flex-col justify-between group hover:border-[#E50914]/40"
              >
                <div>
                  {/* Step Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914]">
                      FASE {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:text-[#E50914] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white uppercase mb-2 group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 text-[10px] text-white/40 uppercase tracking-widest flex items-center justify-between">
                  <span>Etapa {idx + 1} de 5</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
