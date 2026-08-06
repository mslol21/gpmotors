import React from 'react';
import { Truck, ShieldCheck, MapPin } from 'lucide-react';

interface TransplayBadgeProps {
  customLogoUrl?: string;
  compact?: boolean;
}

export const TransplayBadge: React.FC<TransplayBadgeProps> = ({
  customLogoUrl,
  compact = false,
}) => {
  return (
    <div className={`glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-[#E50914]/40 transition-all duration-300 ${compact ? 'max-w-md' : 'w-full'}`}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/10 rounded-full blur-3xl group-hover:bg-[#E50914]/20 transition-all pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Co-Branding Badges */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
            GP Motors
          </div>

          <span className="text-[#E50914] font-bold text-lg">+</span>

          {/* Transplay Logistics Partner Space */}
          <div className="px-3.5 py-1.5 rounded-lg bg-[#151515] border border-white/15 text-xs font-bold text-[#C9C9C9] tracking-wider flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#E50914]" />
            {customLogoUrl ? (
              <img src={customLogoUrl} alt="Transplay Logo" className="h-5 object-contain" />
            ) : (
              <span className="text-white font-extrabold tracking-widest">
                TRANS<span className="text-[#C9C9C9]">PLAY</span>
              </span>
            )}
          </div>
        </div>

        {/* Partner Status Label */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-[11px] font-semibold text-[#E50914]">
          <ShieldCheck className="w-3.5 h-3.5" />
          Parceiro Logístico Oficial
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#C9C9C9]">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#E50914]" /> Cobertura em todo o território nacional
        </span>
        <span className="text-[10px] text-white/50 uppercase tracking-widest">Transporte Seguro</span>
      </div>
    </div>
  );
};
