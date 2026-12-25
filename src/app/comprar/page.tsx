'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { Car, ShieldCheck, Calculator, ArrowRight, MessageSquare, CreditCard } from 'lucide-react';

export default function BuyPage() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [vehicleValue, setVehicleValue] = useState(150000);
  const [downPayment, setDownPayment] = useState(40000);
  const [installments, setInstallments] = useState(48);

  const financedAmount = Math.max(0, vehicleValue - downPayment);
  const estimatedMonthly = Math.round((financedAmount * 1.35) / installments);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-3 block">
              EXPERIÊNCIA DE COMPRA
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Compre seu veículo com <span className="metallic-gradient">facilidade e segurança</span>
            </h1>
            <p className="text-[#C9C9C9] font-light mt-3 text-base">
              Atendimento digital humanizado, transparência na documentação e suporte em todas as etapas da negociação.
            </p>
          </div>

          {/* Interactive Financing Simulator Widget */}
          <div className="glass-card rounded-3xl p-8 border border-white/15 mb-16 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 text-[#E50914] flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Simulador de Financiamento</h3>
                <p className="text-xs text-[#C9C9C9]">Simulação fictícia — não constitui oferta de crédito nem condições de financiamento.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-2">
                  Valor do Veículo: R$ {vehicleValue.toLocaleString('pt-BR')}
                </label>
                <input
                  type="range"
                  min={50000}
                  max={500000}
                  step={10000}
                  value={vehicleValue}
                  onChange={(e) => setVehicleValue(Number(e.target.value))}
                  className="w-full accent-[#E50914]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-2">
                  Entrada: R$ {downPayment.toLocaleString('pt-BR')}
                </label>
                <input
                  type="range"
                  min={0}
                  max={vehicleValue * 0.8}
                  step={5000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-[#E50914]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-2">
                  Prazo: {installments} Meses
                </label>
                <select
                  value={installments}
                  onChange={(e) => setInstallments(Number(e.target.value))}
                  className="w-full bg-[#151515] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
                >
                  <option value={12}>12x</option>
                  <option value={24}>24x</option>
                  <option value={36}>36x</option>
                  <option value={48}>48x</option>
                  <option value={60}>60x</option>
                </select>
              </div>
            </div>

            {/* Result Display Box */}
            <div className="p-6 rounded-2xl bg-[#151515] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-white/50 uppercase tracking-widest block">Estimativa da Parcela Mensal</span>
                <span className="text-3xl font-black text-white metallic-gradient">
                  R$ {estimatedMonthly.toLocaleString('pt-BR')} <span className="text-xs text-[#C9C9C9] font-normal">/mês</span>
                </span>
                <span className="text-[10px] text-white/40 block mt-1">Valor financiado: R$ {financedAmount.toLocaleString('pt-BR')} (Simulação ilustrativa)</span>
              </div>

              <button
                onClick={() => setIsWhatsAppOpen(true)}
                className="py-3 px-6 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 red-glow cursor-pointer active:scale-95"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Simular com Consultor</span>
              </button>
            </div>
          </div>

          {/* Core Advantages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <ShieldCheck className="w-8 h-8 text-[#E50914] mb-4" />
              <h3 className="text-lg font-bold text-white uppercase mb-2">Procedência ilustrativa</h3>
              <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                Todos os veículos passam por verificação de histórico e checagem de documentação antes de integrarem o catálogo.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <CreditCard className="w-8 h-8 text-[#E50914] mb-4" />
              <h3 className="text-lg font-bold text-white uppercase mb-2">Condições de Pagamento</h3>
              <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                Suporte para financiamentos com parceiros bancários, carta de crédito e possibilidade de veículo na troca.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <Car className="w-8 h-8 text-[#E50914] mb-4" />
              <h3 className="text-lg font-bold text-white uppercase mb-2">Entrega com Parceiros</h3>
              <p className="text-xs text-[#C9C9C9] font-light leading-relaxed">
                Organizamos a entrega logística em conjunto com parceiros autorizados para que seu veículo chegue em segurança.
              </p>
            </div>
          </div>

          {/* CTA Box */}
          <div className="text-center pt-8">
            <Link
              href="/veiculos"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#E50914] text-white font-black text-xs uppercase tracking-wider red-glow"
            >
              <span>Explorar exemplos de veículos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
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
