'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GPMotorsLogo } from '@/components/brand/GPMotorsLogo';
import { Menu, X, MessageSquare, PhoneCall, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenWhatsApp?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenWhatsApp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Veículos', href: '/veiculos' },
    { name: 'Comprar', href: '/comprar' },
    { name: 'Vender', href: '/vender' },
    { name: 'Sobre a GP Motors', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  const handleCtaClick = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      window.alert("Contato demonstrativo. Nenhuma mensagem foi enviada.");
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-header py-3 shadow-2xl border-b border-white/10'
            : 'bg-gradient-to-b from-black/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div><GPMotorsLogo size="md" /><span className="block text-[10px] uppercase tracking-wider text-white font-bold">Modelo demonstrativo</span></div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/10 border border-white/15'
                      : 'text-[#C9C9C9] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Button & Admin Link */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/admin"
              className="text-xs text-[#C9C9C9] hover:text-white px-2 py-1 rounded border border-white/10 hover:border-white/20 transition-all"
              title="Acessar Área Administrativa"
            >
              Área Admin
            </Link>

            <button
              onClick={handleCtaClick}
              className="relative group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#E50914] hover:bg-[#ff1e27] transition-all duration-300 red-glow active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Falar com a GP Motors</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 focus:outline-none"
              aria-label="Abrir menu de navegação"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-black/95 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8 animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'text-white bg-[#E50914]/20 border border-[#E50914]/40'
                      : 'text-[#C9C9C9] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-5 h-5 text-[#E50914]" />
                </Link>
              );
            })}
          </div>

          <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleCtaClick();
              }}
              className="w-full py-3.5 rounded-xl bg-[#E50914] text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 red-glow active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              Falar com a GP Motors
            </button>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center text-xs text-[#C9C9C9] hover:text-white py-2"
            >
              Painel Administrativo (Demo)
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
