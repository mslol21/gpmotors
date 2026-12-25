'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GPMotorsLogo } from '@/components/brand/GPMotorsLogo';
import { ArrowRight, Car, ShieldCheck, Sparkles, MapPin } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Premium Automotive Dark Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1920&auto=format&fit=crop"
          alt="Fotografia ilustrativa de automóvel"
          className="w-full h-full object-cover object-center scale-105 filter brightness-65 contrast-125"
        />
        {/* Layered Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-black/70" />
        <div className="absolute inset-0 bg-radial-gradient opacity-90" />
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Prominent Official Logo Showcase in Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-8 p-4 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-[0_0_50px_rgba(229,9,20,0.3)]"
        >
          <GPMotorsLogo size="hero" glow={true} />
        </motion.div>

        {/* Small Visual Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/80 border border-white/15 backdrop-blur-xl mb-6 shadow-xl"
        >
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
          <span className="text-[11px] font-black tracking-[0.25em] text-white uppercase">
            MODELO DEMONSTRATIVO · AUTOS
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] uppercase max-w-4xl"
        >
          Seu próximo veículo <br />
          <span className="metallic-gradient">começa aqui.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-base sm:text-xl text-[#C9C9C9] max-w-2xl leading-relaxed font-light"
        >
          Conheça um modelo de catálogo automotivo digital. Veículos, estoque, preços, condições comerciais e fluxos de atendimento são ilustrativos. Não há compra, reserva, venda ou entrega real.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
        >
          <Link
            href="/veiculos"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider text-white bg-[#E50914] hover:bg-[#ff1e27] transition-all duration-300 red-glow flex items-center justify-center gap-3 group active:scale-95"
          >
            <Car className="w-5 h-5 text-white" />
            <span>Ver veículos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/vender"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-black/60 hover:bg-white/10 border border-white/20 hover:border-white/40 backdrop-blur-xl transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
          >
            <span>Quero vender meu veículo</span>
          </Link>
        </motion.div>

        {/* Trust Pill Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left w-full max-w-3xl"
        >
          <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-lg bg-[#E50914]/15 flex items-center justify-center text-[#E50914]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Atendimento Digital</span>
              <span className="text-[11px] text-[#C9C9C9]">Sem complicação presencial</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-lg bg-[#E50914]/15 flex items-center justify-center text-[#E50914]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Transparência 100%</span>
              <span className="text-[11px] text-[#C9C9C9]">Histórico e procedência</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-lg bg-[#E50914]/15 flex items-center justify-center text-[#E50914]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Parceria Logística</span>
              <span className="text-[11px] text-[#C9C9C9]">Entrega com parceiros</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
