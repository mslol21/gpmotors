'use client';

import React, { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { MOCK_VEHICLES } from '@/data/vehicles';
import { TransplayBadge } from '@/components/brand/TransplayBadge';
import {
  Gauge,
  Fuel,
  Cog,
  Calendar,
  CheckCircle2,
  MessageSquare,
  ChevronLeft,
  Share2,
  ShieldCheck,
  Zap,
  Info,
  Car,
} from 'lucide-react';

export default function VehicleDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const vehicle = MOCK_VEHICLES.find((v) => v.slug === slug);

  if (!vehicle) {
    // If vehicle slug not found, fallback to first vehicle for demo or trigger notFound
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Veículo não encontrado</h1>
        <p className="text-xs text-[#C9C9C9] mb-6">O exemplo solicitado não existe no catálogo demonstrativo.</p>
        <Link href="/veiculos" className="px-6 py-3 rounded-xl bg-[#E50914] text-white font-bold text-xs uppercase red-glow">
          Voltar ao Catálogo
        </Link>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(vehicle.mainImage);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${vehicle.brand} ${vehicle.model} - GP Motors`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link do veículo copiado para a área de transferência!');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb & Navigation */}
          <div className="flex items-center justify-between mb-6 text-xs">
            <Link
              href="/veiculos"
              className="inline-flex items-center gap-1.5 text-[#C9C9C9] hover:text-white transition-colors font-semibold"
            >
              <ChevronLeft className="w-4 h-4 text-[#E50914]" />
              <span>Voltar para o catálogo</span>
            </Link>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[#C9C9C9] hover:text-white text-xs font-semibold transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartilhar
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Gallery & Descriptions (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Main Photo Gallery View */}
              <div className="glass-card rounded-3xl overflow-hidden border border-white/15 relative bg-black">
                <div className="aspect-[16/10] relative w-full overflow-hidden">
                  <img
                    src={activeImage}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover object-center transition-all duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/15 text-xs font-bold text-white uppercase">
                      {vehicle.category} • Demo
                    </span>
                  </div>
                </div>

                {/* Thumbnails Row */}
                {vehicle.images.length > 1 && (
                  <div className="p-4 bg-[#0B0B0B] border-t border-white/10 flex items-center gap-3 overflow-x-auto">
                    {vehicle.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                          activeImage === img
                            ? 'border-[#E50914] scale-105 shadow-[0_0_10px_rgba(229,9,20,0.5)]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Description Box */}
              <div className="glass-card rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-[#E50914]" />
                  Descrição do Veículo
                </h3>
                <p className="text-sm text-[#C9C9C9] font-light leading-relaxed whitespace-pre-line">
                  {vehicle.description} (descrição ilustrativa, sem comprovação de estado, revisões ou histórico)
                </p>
              </div>

              {/* Highlights & Options */}
              <div className="glass-card rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#E50914]" />
                  Itens e Opcionais de Destaque
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {vehicle.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-[#151515] border border-white/5">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0" />
                      <span className="text-xs font-semibold text-white">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications Sheet */}
              <div className="glass-card rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-6 flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#E50914]" />
                  Dados técnicos ilustrativos
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Motorização</span>
                    <span className="text-white font-bold text-sm mt-1 block">{vehicle.specs.engine}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Potência</span>
                    <span className="text-white font-bold text-sm mt-1 block">{vehicle.specs.power}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Aceleração</span>
                    <span className="text-white font-bold text-sm mt-1 block">{vehicle.specs.acceleration}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Cor Externa</span>
                    <span className="text-white font-bold text-sm mt-1 block">{vehicle.specs.color}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Final de Placa</span>
                    <span className="text-white font-bold text-sm mt-1 block">Final {vehicle.specs.plateEnd}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase font-mono">Nº de Portas</span>
                    <span className="text-white font-bold text-sm mt-1 block">{vehicle.specs.doorCount} Portas</span>
                  </div>
                </div>
              </div>

              {/* Logistics Transplay Badge Component */}
              <TransplayBadge />

            </div>

            {/* Right Column: Price Box & CTA (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card rounded-3xl p-8 border border-white/15 sticky top-28 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                
                <div>
                  <span className="text-xs font-bold text-[#E50914] uppercase tracking-wider block">
                    {vehicle.brand}
                  </span>
                  <h1 className="text-2xl font-black text-white leading-tight uppercase mt-1">
                    {vehicle.model}
                  </h1>
                  <span className="text-xs text-[#C9C9C9] block mt-1">{vehicle.version}</span>
                </div>

                {/* Main Price Tag */}
                <div className="py-4 border-y border-white/10">
                  <span className="text-[10px] text-white/50 uppercase tracking-widest block">Valor de Venda</span>
                  <span className="text-3xl font-black text-white metallic-gradient tracking-tight">
                    {formatCurrency(vehicle.price)} (exemplo)
                  </span>
                </div>

                {/* Key Quick Attributes Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#E50914]" />
                    <div>
                      <span className="text-[10px] text-white/50 block">Ano</span>
                      <span className="font-bold text-white">{vehicle.year}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-[#E50914]" />
                    <div>
                      <span className="text-[10px] text-white/50 block">KM</span>
                      <span className="font-bold text-white">{vehicle.mileage.toLocaleString('pt-BR')}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                    <Cog className="w-4 h-4 text-[#E50914]" />
                    <div>
                      <span className="text-[10px] text-white/50 block">Câmbio</span>
                      <span className="font-bold text-white">{vehicle.transmission}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-[#E50914]" />
                    <div>
                      <span className="text-[10px] text-white/50 block">Combustível</span>
                      <span className="font-bold text-white">{vehicle.fuel}</span>
                    </div>
                  </div>
                </div>

                {/* Main Action Button */}
                <button
                  onClick={() => setIsWhatsAppOpen(true)}
                  className="w-full py-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Tenho interesse</span>
                </button>

                <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-[#C9C9C9]">
                  <ShieldCheck className="w-4 h-4 text-[#E50914]" />
                  <span>Atendimento 100% digital e transparente</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
      <MobileFloatingCTA onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        selectedVehicle={vehicle}
      />
    </div>
  );
}
