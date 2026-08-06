'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { Car, UploadCloud, CheckCircle2, ShieldAlert, ArrowRight, Sparkles } from 'lucide-react';

export default function SellPage() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    brand: '',
    model: '',
    year: '',
    mileage: '',
    city: '',
    notes: '',
  });

  const [simulatedPhotos, setSimulatedPhotos] = useState<string[]>([]);

  const handleSimulatePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesCount = e.target.files.length;
      const fakeUrls = Array.from({ length: filesCount }).map(
        (_, i) => `Foto ${i + 1} Carregada`
      );
      setSimulatedPhotos(fakeUrls);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Format message to send directly to WhatsApp or show confirmation state
    const msg = encodeURIComponent(
      `*AVALIAÇÃO DE VEÍCULO - GP MOTORS*\n` +
      `Nome: ${formData.name}\n` +
      `WhatsApp: ${formData.whatsapp}\n` +
      `Veículo: ${formData.brand} ${formData.model} (${formData.year})\n` +
      `KM: ${formData.mileage} km\n` +
      `Cidade: ${formData.city}\n` +
      `Observações: ${formData.notes || 'Nenhuma'}\n` +
      `Fotos enviadas: ${simulatedPhotos.length} fotos anexadas.`
    );

    window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/10 border border-[#E50914]/30 text-xs font-bold text-[#E50914] uppercase tracking-wider mb-4">
              <Car className="w-3.5 h-3.5" />
              Avaliação de Veículo
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
              Seu veículo pode valer mais <br />
              <span className="metallic-gradient">do que você imagina.</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#C9C9C9] font-light leading-relaxed">
              Quer vender seu veículo? Envie algumas informações e nossa equipe poderá analisar sua oportunidade.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative">
            
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#E50914]/20 border border-[#E50914] text-[#E50914] flex items-center justify-center mx-auto red-glow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white uppercase">Informações Enviadas!</h3>
                <p className="text-sm text-[#C9C9C9] max-w-md mx-auto">
                  Nossa equipe de avaliação analisará os dados do seu veículo e retornará via WhatsApp em breve.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold uppercase hover:bg-white/20 transition-all"
                >
                  Enviar Outra Oportunidade
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Personal Contact */}
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
                    1. Dados de Contato
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Seu Nome *</label>
                      <input
                        type="text"
                        placeholder="Nome completo"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Seu WhatsApp *</label>
                      <input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Vehicle Specs */}
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
                    2. Dados do Veículo
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Marca *</label>
                      <input
                        type="text"
                        placeholder="Ex: BMW, Toyota, Honda"
                        value={formData.brand}
                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Modelo / Versão *</label>
                      <input
                        type="text"
                        placeholder="Ex: 320i M Sport 2.0"
                        value={formData.model}
                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Ano *</label>
                      <input
                        type="number"
                        placeholder="Ex: 2022"
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Quilometragem (KM) *</label>
                      <input
                        type="number"
                        placeholder="Ex: 35000"
                        value={formData.mileage}
                        onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Cidade / Estado *</label>
                      <input
                        type="text"
                        placeholder="Ex: São Paulo, SP"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Photos & Notes */}
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
                    3. Fotos e Observações
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Observações Gerais</label>
                      <textarea
                        rows={3}
                        placeholder="Informe detalhes sobre estado de conservação, opcionais ou histórico de revisões..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none resize-none"
                      />
                    </div>

                    {/* File Upload simulation */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-2">Fotos do Veículo</label>
                      <div className="relative border-2 border-dashed border-white/15 rounded-2xl p-6 text-center hover:border-[#E50914]/50 transition-colors bg-[#151515]/50">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleSimulatePhotoUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <UploadCloud className="w-8 h-8 text-[#E50914] mx-auto mb-2" />
                        <span className="text-xs font-bold text-white block">Clique ou arraste fotos aqui</span>
                        <span className="text-[10px] text-[#C9C9C9] block mt-1">Formatos suportados: JPG, PNG (Até 10 fotos)</span>
                      </div>

                      {simulatedPhotos.length > 0 && (
                        <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-[#E50914] font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{simulatedPhotos.length} fotos selecionadas para envio.</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Enviar veículo para avaliação</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#C9C9C9] pt-2">
                  <ShieldAlert className="w-4 h-4 text-white/50" />
                  <span>A análise será realizada pela equipe GP Motors sem compromisso.</span>
                </div>

              </form>
            )}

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
