'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <Header onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      <main className="flex-grow pt-28 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black tracking-[0.3em] text-[#E50914] uppercase mb-3 block">
              CANAL DE ATENDIMENTO
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Fale com a <span className="metallic-gradient">GP Motors</span>
            </h1>
            <p className="text-[#C9C9C9] font-light mt-3 text-base">
              Demonstração de contato. Use somente dados fictícios; nada será enviado.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Direct Channels (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card rounded-3xl p-8 border border-white/15 space-y-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight pb-4 border-b border-white/10">
                  Canais de Comunicação
                </h3>

                <div className="space-y-4 text-xs">
                  <a
                    href="#contato-demo"
                    onClick={(e) => { e.preventDefault(); setIsWhatsAppOpen(true); }}
                    className="p-4 rounded-2xl bg-[#151515] border border-white/10 hover:border-[#E50914]/50 flex items-center gap-4 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E50914] text-white flex items-center justify-center red-glow shrink-0">
                      <MessageSquare className="w-5 h-5 fill-white" />
                    </div>
                    <div>
                      <span className="text-[10px] text-[#E50914] font-bold uppercase block">WhatsApp demonstrativo</span>
                      <span className="text-sm font-bold text-white group-hover:text-[#E50914] transition-colors">Número não configurado</span>
                    </div>
                  </a>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/10 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#E50914]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-white/50 uppercase block font-mono">E-mail Comercial</span>
                      <span className="text-sm font-bold text-white">E-mail não configurado</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/10 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#E50914]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-white/50 uppercase block font-mono">Localização</span>
                      <span className="text-sm font-bold text-white">Operação Digital / Pátio SP</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#151515] border border-white/10 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#E50914]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-white/50 uppercase block font-mono">Horário de Atendimento</span>
                      <span className="text-sm font-bold text-white">Segunda a Sexta: 08h às 19h</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Form (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-3xl p-8 border border-white/15">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-6 pb-4 border-b border-white/10">
                  Simule uma mensagem
                </h3>

                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[#E50914] mx-auto" />
                    <h4 className="text-xl font-bold text-white uppercase">Simulação concluída!</h4>
                    <p className="text-xs text-[#C9C9C9]">Nenhuma mensagem foi enviada. Este é um exemplo de interface.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold uppercase"
                    >
                      Fazer outra simulação
                    </button>
                  </div>
                ) : (
                  <form id="contato-demo" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Nome Completo *</label>
                        <input
                          type="text"
                          placeholder="Seu nome"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">WhatsApp / Telefone *</label>
                        <input
                          type="tel"
                          placeholder="(11) 99999-9999"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">E-mail *</label>
                      <input
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Como podemos ajudar?</label>
                      <textarea
                        rows={4}
                        placeholder="Digite sua dúvida, interesse em veículo ou proposta..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none resize-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all active:scale-95 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Simular mensagem</span>
                    </button>
                  </form>
                )}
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
      />
    </div>
  );
}
