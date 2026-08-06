import React from 'react';
import Link from 'next/link';
import { GPMotorsLogo } from '@/components/brand/GPMotorsLogo';
import { Instagram, Facebook, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-24 md:pb-12 text-[#C9C9C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <GPMotorsLogo size="xl" />
            <p className="text-sm text-[#C9C9C9]/80 leading-relaxed max-w-sm mt-3">
              Loja automotiva digital de nova geração. Conectando você aos melhores veículos com atendimento inteligente, transparência total e logística integrada.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C9C9C9] hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-all"
                aria-label="Instagram GP Motors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C9C9C9] hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-all"
                aria-label="Facebook GP Motors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black tracking-wider text-[#C9C9C9] hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-all"
                aria-label="TikTok GP Motors"
              >
                TK
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C9C9C9] hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-all"
                aria-label="WhatsApp GP Motors"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navegação</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Início</Link>
              </li>
              <li>
                <Link href="/veiculos" className="hover:text-white transition-colors">Veículos em Destaque</Link>
              </li>
              <li>
                <Link href="/comprar" className="hover:text-white transition-colors">Comprar Veículo</Link>
              </li>
              <li>
                <Link href="/vender" className="hover:text-white transition-colors">Vender meu Veículo</Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-white transition-colors">Sobre a GP Motors</Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-white transition-colors">Fale Conosco</Link>
              </li>
            </ul>
          </div>

          {/* Platform & Partner Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Ecossistema Digital</h4>
            <ul className="space-y-2.5 text-sm text-[#C9C9C9]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                Atendimento Digital
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                Logística Transplay
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                Estrutura Digital C.IA
              </li>
              <li className="flex items-center gap-2 text-white/50">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9C9C9]" />
                Expansão Física em Breve
              </li>
            </ul>
          </div>

          {/* Official Information Placeholders */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Informações da Empresa</h4>
            <div className="space-y-3 text-xs text-[#C9C9C9]">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">CNPJ:</span>
                  <span className="text-white/60">00.000.000/0001-00 (Aguardando Registro)</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Endereço:</span>
                  <span className="text-white/60">Operação Digital / Pátio de Logística (São Paulo, SP)</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Telefone / WhatsApp:</span>
                  <span className="text-white/60">+55 (11) 99999-9999</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">E-mail Oficial:</span>
                  <span className="text-white/60">contato@gpmotors.com.br</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} GP Motors. Todos os direitos reservados. Operação digital em fase de expansão.</p>
          <div className="flex items-center gap-4">
            <Link href="/sobre" className="hover:text-white">Termos de Uso</Link>
            <span>•</span>
            <Link href="/sobre" className="hover:text-white">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
