'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Smartphone, Truck, Cpu } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const cards = [
    {
      num: '01',
      title: 'Compra segura',
      desc: 'Processo pensado para tornar sua negociação mais simples e transparente.',
      icon: Shield,
    },
    {
      num: '02',
      title: 'Atendimento digital',
      desc: 'Você pode iniciar sua jornada sem sair de casa.',
      icon: Smartphone,
    },
    {
      num: '03',
      title: 'Logística parceira',
      desc: 'Contamos com parceiros estratégicos para apoiar a operação de transporte e entrega.',
      icon: Truck,
    },
    {
      num: '04',
      title: 'Tecnologia',
      desc: 'Uma operação construída para integrar atendimento, veículos, negociação e relacionamento.',
      icon: Cpu,
    },
  ];

  return (
    <section className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-3 block">
            DIFERENCIAIS GP MOTORS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
            Mais do que comprar um veículo. <br />
            <span className="metallic-gradient">É viver uma experiência GP.</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-8 relative flex flex-col justify-between group"
              >
                <div>
                  {/* Card Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-black tracking-wider text-[#E50914] opacity-80 group-hover:opacity-100 transition-opacity">
                      {card.num}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#151515] border border-white/10 flex items-center justify-center text-white group-hover:border-[#E50914] group-hover:text-[#E50914] transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 group-hover:text-[#E50914] transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#C9C9C9] font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Subtle Accent Line */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 uppercase tracking-widest font-mono">
                  <span>Padrão GP</span>
                  <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#E50914] transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
