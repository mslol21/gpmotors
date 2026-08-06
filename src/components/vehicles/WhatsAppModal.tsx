'use client';

import React, { useState } from 'react';
import { X, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Vehicle } from '@/types/vehicle';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVehicle?: Vehicle | null;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  selectedVehicle,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [userMsg, setUserMsg] = useState(
    selectedVehicle
      ? `Olá, GP Motors! Tenho interesse no veículo ${selectedVehicle.brand} ${selectedVehicle.model} ${selectedVehicle.version} (${selectedVehicle.year}). Gostaria de receber mais informações.`
      : 'Olá, GP Motors! Gostaria de conversar com a equipe de atendimento.'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalContent = `Nome: ${name || 'Cliente'}\nTelefone: ${phone || 'Não informado'}\nMensagem: ${userMsg}`;
    const encoded = encodeURIComponent(finalContent);
    window.open(`https://wa.me/5511999999999?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-white/20 relative shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/10 text-[#C9C9C9] hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#E50914] text-white flex items-center justify-center red-glow shrink-0">
            <MessageSquare className="w-6 h-6 fill-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight">Atendimento WhatsApp</h3>
            <p className="text-xs text-[#C9C9C9]">Canal direto com a equipe GP Motors</p>
          </div>
        </div>

        {/* Vehicle Summary preview if selected */}
        {selectedVehicle && (
          <div className="mb-5 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
            <img
              src={selectedVehicle.mainImage}
              alt={selectedVehicle.model}
              className="w-14 h-14 rounded-lg object-cover"
            />
            <div>
              <span className="text-[10px] text-[#E50914] font-bold uppercase">{selectedVehicle.brand}</span>
              <h4 className="text-xs font-bold text-white">{selectedVehicle.model} {selectedVehicle.version}</h4>
              <span className="text-xs font-extrabold text-[#C9C9C9]">
                R$ {selectedVehicle.price.toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Seu Nome</label>
            <input
              type="text"
              placeholder="Digite seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Seu WhatsApp</label>
            <input
              type="tel"
              placeholder="(11) 99999-9999"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#C9C9C9] mb-1">Mensagem Automática</label>
            <textarea
              rows={3}
              value={userMsg}
              onChange={(e) => setUserMsg(e.target.value)}
              className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#E50914] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#E50914] hover:bg-[#ff1e27] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 red-glow transition-all active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Iniciar Conversa no WhatsApp</span>
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-white/50 text-center flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914]" />
          <span>Atendimento digital transparente GP Motors</span>
        </div>
      </div>
    </div>
  );
};
