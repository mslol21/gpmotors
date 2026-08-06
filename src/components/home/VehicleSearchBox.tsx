'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';

export const VehicleSearchBox: React.FC = () => {
  const router = useRouter();
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [yearMin, setYearMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [transmission, setTransmission] = useState('');
  const [fuel, setFuel] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (category) params.set('category', category);
    if (yearMin) params.set('yearMin', yearMin);
    if (priceMax) params.set('priceMax', priceMax);
    if (transmission) params.set('transmission', transmission);
    if (fuel) params.set('fuel', fuel);

    router.push(`/veiculos?${params.toString()}`);
  };

  return (
    <section className="py-12 bg-[#050505] relative z-20 -mt-10 sm:-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Widget Header */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 flex items-center justify-center text-[#E50914]">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Buscador GP</h3>
                <p className="text-xs text-[#C9C9C9]">Encontre o veículo ideal para o seu perfil</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#C9C9C9] bg-black/60 px-3 py-1.5 rounded-lg border border-white/10">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E50914]" />
              Filtro de Precisão
            </div>
          </div>

          {/* Form Controls */}
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C9C9C9] mb-1.5">
                Marca
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E50914] focus:outline-none transition-colors"
              >
                <option value="">Todas as Marcas</option>
                <option value="BMW">BMW</option>
                <option value="Toyota">Toyota</option>
                <option value="Jeep">Jeep</option>
                <option value="Porsche">Porsche</option>
                <option value="Audi">Audi</option>
                <option value="Mercedes-Benz">Mercedes-Benz</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C9C9C9] mb-1.5">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E50914] focus:outline-none transition-colors"
              >
                <option value="">Todas</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Esportivo">Esportivo</option>
                <option value="Premium">Premium</option>
              </select>
            </div>

            {/* Year Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C9C9C9] mb-1.5">
                Ano Mínimo
              </label>
              <select
                value={yearMin}
                onChange={(e) => setYearMin(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E50914] focus:outline-none transition-colors"
              >
                <option value="">Qualquer Ano</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
              </select>
            </div>

            {/* Price Max Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C9C9C9] mb-1.5">
                Preço Máximo
              </label>
              <select
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E50914] focus:outline-none transition-colors"
              >
                <option value="">Qualquer Valor</option>
                <option value="150000">Até R$ 150.000</option>
                <option value="200000">Até R$ 200.000</option>
                <option value="400000">Até R$ 400.000</option>
                <option value="1000000">Até R$ 1.000.000</option>
              </select>
            </div>

            {/* Câmbio */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C9C9C9] mb-1.5">
                Câmbio
              </label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E50914] focus:outline-none transition-colors"
              >
                <option value="">Todos</option>
                <option value="Automático">Automático</option>
                <option value="CVT">CVT</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all active:scale-95 cursor-pointer"
              >
                <span>Encontrar meu veículo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
