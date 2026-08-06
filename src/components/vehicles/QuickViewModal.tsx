'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Vehicle } from '@/types/vehicle';
import { X, MessageSquare, Gauge, Cog, Fuel, Calendar, ArrowUpRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface QuickViewModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  onInterestClick: (vehicle: Vehicle) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  vehicle,
  isOpen,
  onClose,
  onInterestClick,
}) => {
  if (!isOpen || !vehicle) return null;

  const [activeImg, setActiveImg] = useState(vehicle.mainImage);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="glass-card rounded-3xl max-w-4xl w-full border border-white/20 relative overflow-hidden bg-[#0B0B0B] max-h-[90vh] flex flex-col md:flex-row shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-xl bg-black/80 border border-white/10 text-[#C9C9C9] hover:text-white hover:bg-[#E50914] transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Photo Gallery */}
        <div className="md:w-1/2 bg-black relative flex flex-col justify-between">
          <div className="aspect-[4/3] w-full relative overflow-hidden">
            <img
              src={activeImg}
              alt={vehicle.model}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/15 text-xs font-bold text-white uppercase">
                {vehicle.category}
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          {vehicle.images.length > 1 && (
            <div className="p-3 bg-[#050505] border-t border-white/10 flex items-center gap-2 overflow-x-auto">
              {vehicle.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(img)}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    activeImg === img ? 'border-[#E50914] scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Vehicle Specs & CTA */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto">
          <div>
            <span className="text-xs font-black tracking-wider text-[#E50914] uppercase block">
              {vehicle.brand}
            </span>
            <h2 className="text-2xl font-black text-white uppercase mt-1 leading-tight">
              {vehicle.model}
            </h2>
            <span className="text-xs text-[#C9C9C9] block mt-0.5">{vehicle.version}</span>

            {/* Price Box */}
            <div className="my-4 py-3 border-y border-white/10">
              <span className="text-[10px] text-white/50 uppercase tracking-widest block">Valor de Venda</span>
              <span className="text-3xl font-black text-white metallic-gradient">
                {formatCurrency(vehicle.price)}
              </span>
            </div>

            {/* Specs Breakdown */}
            <div className="grid grid-cols-2 gap-2 text-xs mb-4">
              <div className="p-2.5 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E50914]" />
                <div>
                  <span className="text-[9px] text-white/50 block">Ano</span>
                  <span className="font-bold text-white">{vehicle.year}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#E50914]" />
                <div>
                  <span className="text-[9px] text-white/50 block">KM</span>
                  <span className="font-bold text-white">{vehicle.mileage.toLocaleString('pt-BR')}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                <Cog className="w-4 h-4 text-[#E50914]" />
                <div>
                  <span className="text-[9px] text-white/50 block">Câmbio</span>
                  <span className="font-bold text-white">{vehicle.transmission}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#151515] border border-white/5 flex items-center gap-2">
                <Fuel className="w-4 h-4 text-[#E50914]" />
                <div>
                  <span className="text-[9px] text-white/50 block">Combustível</span>
                  <span className="font-bold text-white">{vehicle.fuel}</span>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-1.5 mb-4">
              <span className="text-[10px] text-white/50 font-bold uppercase block">Destaques do modelo:</span>
              {vehicle.highlights.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#C9C9C9]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2">
            <button
              onClick={() => {
                onClose();
                onInterestClick(vehicle);
              }}
              className="w-full py-3.5 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Tenho interesse neste veículo</span>
            </button>

            <Link
              href={`/veiculos/${vehicle.slug}`}
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-white/10"
            >
              <span>Ver ficha técnica completa</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
