'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { MOCK_VEHICLES } from '@/data/vehicles';
import { Vehicle } from '@/types/vehicle';
import { Search, SlidersHorizontal, RotateCcw, Car } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [yearMin, setYearMin] = useState(searchParams.get('yearMin') || '');
  const [priceMax, setPriceMax] = useState(searchParams.get('priceMax') || '');
  const [transmission, setTransmission] = useState(searchParams.get('transmission') || '');
  const [fuel, setFuel] = useState(searchParams.get('fuel') || '');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'year-desc' | 'km-asc'>('price-asc');

  // Clear Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setBrand('');
    setCategory('');
    setYearMin('');
    setPriceMax('');
    setTransmission('');
    setFuel('');
    setSortBy('price-asc');
  };

  // Filtered & Sorted Dataset
  const filteredVehicles = useMemo(() => {
    return MOCK_VEHICLES.filter((v) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const fullTitle = `${v.brand} ${v.model} ${v.version}`.toLowerCase();
        if (!fullTitle.includes(query)) return false;
      }
      if (brand && v.brand !== brand) return false;
      if (category && v.category !== category) return false;
      if (yearMin && v.year < parseInt(yearMin, 10)) return false;
      if (priceMax && v.price > parseInt(priceMax, 10)) return false;
      if (transmission && v.transmission !== transmission) return false;
      if (fuel && v.fuel !== fuel) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'km-asc') return a.mileage - b.mileage;
      return 0;
    });
  }, [searchQuery, brand, category, yearMin, priceMax, transmission, fuel, sortBy]);

  const handleInterest = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsWhatsAppOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-2 block">
              CATÁLOGO GP MOTORS
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Encontre seu <span className="metallic-gradient">próximo veículo</span>
            </h1>
            <p className="text-[#C9C9C9] font-light mt-2 text-sm max-w-xl">
              Navegue pelo nosso estoque de veículos inspecionados com negociação 100% digital.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Filter Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="glass-card rounded-2xl p-6 border border-white/10 sticky top-28">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase text-white">
                    <SlidersHorizontal className="w-4 h-4 text-[#E50914]" />
                    <span>Filtros</span>
                  </div>

                  <button
                    onClick={handleResetFilters}
                    className="text-[11px] text-[#C9C9C9] hover:text-[#E50914] flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Limpar
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Search Query */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Buscar</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Ex: BMW, Corolla, SUV..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                      />
                      <Search className="w-4 h-4 text-white/40 absolute left-3 top-2.5" />
                    </div>
                  </div>

                  {/* Brand Filter */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Marca</label>
                    <select
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Todas</option>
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
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Categoria</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Todas</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Esportivo">Esportivo</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </div>

                  {/* Year Min */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Ano Mínimo</label>
                    <select
                      value={yearMin}
                      onChange={(e) => setYearMin(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Qualquer Ano</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                      <option value="2022">2022</option>
                    </select>
                  </div>

                  {/* Price Max */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Preço Máximo</label>
                    <select
                      value={priceMax}
                      onChange={(e) => setPriceMax(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Sem limite</option>
                      <option value="150000">Até R$ 150.000</option>
                      <option value="200000">Até R$ 200.000</option>
                      <option value="400000">Até R$ 400.000</option>
                      <option value="1000000">Até R$ 1.000.000</option>
                    </select>
                  </div>

                  {/* Câmbio */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Câmbio</label>
                    <select
                      value={transmission}
                      onChange={(e) => setTransmission(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Todos</option>
                      <option value="Automático">Automático</option>
                      <option value="CVT">CVT</option>
                      <option value="Manual">Manual</option>
                    </select>
                  </div>

                  {/* Fuel */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#C9C9C9] mb-1">Combustível</label>
                    <select
                      value={fuel}
                      onChange={(e) => setFuel(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                    >
                      <option value="">Todos</option>
                      <option value="Flex">Flex</option>
                      <option value="Gasolina">Gasolina</option>
                      <option value="Híbrido">Híbrido</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicles Grid Area */}
            <div className="lg:col-span-3">
              
              {/* Sort Bar */}
              <div className="glass-card rounded-2xl p-4 mb-6 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-[#C9C9C9]">
                  Exibindo <strong className="text-white font-bold">{filteredVehicles.length}</strong> veículos disponíveis
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/50 uppercase tracking-wider">Ordenar:</span>
                  <select
                    value={sortBy}
                    onChange={(e: any) => setSortBy(e.target.value)}
                    className="bg-[#151515] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:border-[#E50914] focus:outline-none"
                  >
                    <option value="price-asc">Menor Preço</option>
                    <option value="price-desc">Maior Preço</option>
                    <option value="year-desc">Mais Novo</option>
                    <option value="km-asc">Menor Quilometragem</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              {filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredVehicles.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      onInterestClick={handleInterest}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-card rounded-3xl p-12 text-center border border-white/10 my-8">
                  <Car className="w-12 h-12 text-[#E50914] mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white uppercase mb-2">Nenhum veículo encontrado</h3>
                  <p className="text-xs text-[#C9C9C9] max-w-sm mx-auto mb-6">
                    Tente ajustar os filtros de busca para encontrar o veículo desejado.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 rounded-xl bg-[#E50914] text-white text-xs font-bold uppercase red-glow"
                  >
                    Limpar todos os filtros
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileFloatingCTA onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        selectedVehicle={selectedVehicle}
      />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505] flex items-center justify-center text-white font-bold">Carregando catálogo...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
