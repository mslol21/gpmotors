'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Vehicle } from '@/types/vehicle';
import {
  Gauge,
  Cog,
  ArrowUpRight,
  MessageSquare,
  ShieldCheck,
  Zap,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
} from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onInterestClick?: (vehicle: Vehicle) => void;
  onQuickView?: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onInterestClick,
  onQuickView,
}) => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const images = vehicle.images.length > 0 ? vehicle.images : [vehicle.mainImage];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const formatKm = (km: number) => {
    return `${km.toLocaleString('pt-BR')} km`;
  };

  // Estimated monthly financing installment (48x with ~30% down)
  const estimatedMonthly = Math.round(((vehicle.price * 0.7) * 1.32) / 48);

  const handleInterest = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onInterestClick) {
      onInterestClick(vehicle);
    } else {
      const msg = encodeURIComponent(
        `Olá, GP Motors! Tenho interesse no veículo ${vehicle.brand} ${vehicle.model} ${vehicle.version} (${vehicle.year}). Gostaria de receber mais informações.`
      );
      window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIdx((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group border border-white/10 hover:border-[#E50914]/60 transition-all duration-300 relative bg-[#0B0B0B]">
      
      {/* Top Overlays */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 flex-wrap">
        <span className="px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-white/15 text-[10px] font-extrabold tracking-wider text-white uppercase">
          {vehicle.category}
        </span>

        <span className="px-2.5 py-1 rounded-md bg-[#E50914]/20 backdrop-blur-md border border-[#E50914]/40 text-[10px] font-bold tracking-wider text-[#E50914] flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" />
          Laudo 100%
        </span>
      </div>

      {/* Status Tag */}
      <div className="absolute top-3 right-3 z-20">
        <span
          className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5 ${
            vehicle.status === 'Disponível'
              ? 'bg-[#E50914] text-white shadow-[0_0_12px_rgba(229,9,20,0.5)]'
              : 'bg-yellow-500/90 text-black'
          }`}
        >
          {vehicle.status === 'Disponível' && (
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          )}
          {vehicle.status}
        </span>
      </div>

      {/* Interactive Photo Carousel Image Header */}
      <div className="relative block aspect-[16/10] overflow-hidden bg-black group/img">
        <Link href={`/veiculos/${vehicle.slug}`}>
          <img
            src={images[currentImageIdx]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-black/30 opacity-90" />

        {/* Carousel Arrow Controls (Visible on Image Hover) */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 hover:bg-[#E50914] text-white opacity-0 group-hover/img:opacity-100 transition-all z-20"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 hover:bg-[#E50914] text-white opacity-0 group-hover/img:opacity-100 transition-all z-20"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentImageIdx(i);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    currentImageIdx === i ? 'bg-[#E50914] w-3' : 'bg-white/40 hover:bg-white'
                  }`}
                  aria-label={`Ver foto ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Quick View Button Overlay */}
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView(vehicle);
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-xl bg-black/80 hover:bg-[#E50914] text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/20 opacity-0 group-hover/img:opacity-100 transition-all z-20 flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            Visualização Rápida
          </button>
        )}
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Brand & Model */}
          <div className="mb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#E50914] uppercase tracking-wider">
                {vehicle.brand}
              </span>
              <span className="text-[11px] font-mono text-white/50">{vehicle.year}</span>
            </div>
            <h3 className="text-lg font-black text-white group-hover:text-[#E50914] transition-colors leading-tight mt-0.5">
              {vehicle.model} <span className="text-xs font-normal text-[#C9C9C9]">{vehicle.version}</span>
            </h3>
          </div>

          {/* Performance Pill Highlights */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-[#C9C9C9] font-medium flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#E50914]" />
              {vehicle.specs.power}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-[#C9C9C9] font-medium">
              {vehicle.specs.acceleration}
            </span>
          </div>

          {/* Quick Specifications Grid */}
          <div className="grid grid-cols-2 gap-2 my-3 py-2.5 border-y border-white/5 text-xs text-[#C9C9C9]">
            <div className="flex items-center gap-1.5" title="Quilometragem">
              <Gauge className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
              <span className="truncate">{formatKm(vehicle.mileage)}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Câmbio">
              <Cog className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
              <span className="truncate">{vehicle.transmission}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div>
          <div className="mb-4 bg-[#151515] p-3 rounded-xl border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[9px] text-white/50 uppercase tracking-widest block">À vista por</span>
              <span className="text-2xl font-black text-white metallic-gradient tracking-tight">
                {formatCurrency(vehicle.price)}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[9px] text-[#E50914] font-bold block uppercase">Financiamento</span>
              <span className="text-[11px] font-bold text-white">48x ~ R$ {estimatedMonthly.toLocaleString('pt-BR')}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/veiculos/${vehicle.slug}`}
              className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Detalhes</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleInterest}
              className="py-2.5 px-3 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 red-glow transition-all active:scale-95 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
              <span>Tenho interesse</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
