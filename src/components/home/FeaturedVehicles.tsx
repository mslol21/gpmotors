'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MOCK_VEHICLES } from '@/data/vehicles';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { QuickViewModal } from '@/components/vehicles/QuickViewModal';
import { Vehicle } from '@/types/vehicle';
import { ArrowRight, Sparkles, SlidersHorizontal, ShieldCheck } from 'lucide-react';

interface FeaturedVehiclesProps {
  onInterestClick?: (vehicle: Vehicle) => void;
}

export const FeaturedVehicles: React.FC<FeaturedVehiclesProps> = ({ onInterestClick }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [quickViewVehicle, setQuickViewVehicle] = useState<Vehicle | null>(null);

  const categories = ['Todos', 'Sedan', 'SUV', 'Esportivo', 'Premium'];

  const filteredVehicles = MOCK_VEHICLES.filter((v) => {
    if (activeCategory === 'Todos') return true;
    return v.category === activeCategory;
  });

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Radial Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-xs font-extrabold text-[#E50914] mb-3 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Estoque Selecionado GP Motors
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Veículos em <span className="metallic-gradient">destaque</span>
            </h2>
            <p className="text-sm text-[#C9C9C9] font-light mt-2 max-w-xl">
              Explore exemplos de veículos do catálogo. Fotos, dados, preços e condições são ilustrativos, sem laudo ou oferta real.
            </p>
          </div>

          <Link
            href="/veiculos"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-wider text-white transition-all group"
          >
            <span>Ver estoque completo</span>
            <ArrowRight className="w-4 h-4 text-[#E50914] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#E50914] text-white red-glow shadow-lg'
                  : 'bg-[#151515] text-[#C9C9C9] hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat === 'Todos' ? 'Todos os Veículos' : cat}
            </button>
          ))}
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onInterestClick={onInterestClick}
              onQuickView={(v) => setQuickViewVehicle(v)}
            />
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-14 glass-card p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#E50914] shrink-0" />
            <div>
              <span className="text-xs font-bold text-white uppercase block">
                Dados meramente ilustrativos
              </span>
              <span className="text-xs text-[#C9C9C9]">
                Todos os veículos passam por rigorosa inspeção técnica e verificação de histórico.
              </span>
            </div>
          </div>

          <Link
            href="/comprar"
            className="text-xs font-bold text-[#E50914] hover:underline uppercase tracking-wider shrink-0"
          >
            Entenda o processo de compra →
          </Link>
        </div>

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        vehicle={quickViewVehicle}
        isOpen={!!quickViewVehicle}
        onClose={() => setQuickViewVehicle(null)}
        onInterestClick={(v) => {
          if (onInterestClick) onInterestClick(v);
        }}
      />
    </section>
  );
};
