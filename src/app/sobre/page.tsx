'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { StoreRoadmap } from '@/components/home/StoreRoadmap';
import { TechCIA } from '@/components/home/TechCIA';
import { LogisticsTransplay } from '@/components/home/LogisticsTransplay';
import { ShieldCheck, Cpu, MessageSquare, Truck, Store } from 'lucide-react';

export default function AboutPage() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  const pillars = [
    {
      title: 'Tecnologia',
      desc: 'Infraestrutura digital desenvolvida para tornar a consulta, negociação e atendimento mais fluidos e integrados.',
      icon: Cpu,
    },
    {
      title: 'Transparência',
      desc: 'Clareza total sobre o estado do veículo, histórico, dados técnicos e condições contratuais da negociação.',
      icon: ShieldCheck,
    },
    {
      title: 'Atendimento',
      desc: 'Relacionamento humanizado e atencioso, preparado para responder dúvidas com prontidão nos canais digitais.',
      icon: MessageSquare,
    },
    {
      title: 'Logística',
      desc: 'Conexão com parceiros especializados para levar a operação automotiva além das fronteiras regionais.',
      icon: Truck,
    },
    {
      title: 'Expansão',
      desc: 'Planejamento sólido para evoluir do ambiente digital para o espaço físico com uma visão de ecossistema.',
      icon: Store,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-24">
        
        {/* Main Header Story */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
          <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-4 block">
            SOBRE A GP MOTORS
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
            Nasce uma nova forma de <br />
            <span className="metallic-gradient">fazer negócio automotivo.</span>
          </h1><p className="text-sm mt-3 text-white">Modelo demonstrativo: dados comerciais, parcerias e condições não confirmados.</p>

          <p className="mt-6 text-base sm:text-lg text-[#C9C9C9] font-light leading-relaxed max-w-2xl mx-auto">
            A GP Motors foi criada com o objetivo de aproximar pessoas de boas oportunidades automotivas através de uma operação moderna, digital e orientada ao atendimento.
          </p>
        </section>

        {/* Core Pillars */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
              Os Cinco Pilares da <span className="metallic-gradient">GP Motors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {pillars.map((pilar, idx) => {
              const Icon = pilar.icon;
              return (
                <div key={pilar.title} className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between group hover:border-[#E50914]/40">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#151515] border border-white/10 flex items-center justify-center text-[#E50914] mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white uppercase mb-2 group-hover:text-[#E50914] transition-colors">
                      {pilar.title}
                    </h3>
                    <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                      {pilar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 text-[10px] text-white/40 uppercase tracking-widest font-mono">
                    0{idx + 1} • Pilar
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Embedded Sections */}
        <TechCIA />
        <LogisticsTransplay />
        <StoreRoadmap />

      </main>

      <Footer />
      <MobileFloatingCTA onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />
    </div>
  );
}
