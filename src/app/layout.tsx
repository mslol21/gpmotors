import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://motors.konnexy.com.br'),
  title: 'GP Motors — Modelo demonstrativo de loja automotiva',
  description: 'Demonstração Konnexy de catálogo automotivo e fluxos de interesse. Veículos, estoque, preços e condições ilustrativos, sem ofertas reais.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'GP Motors — Modelo demonstrativo de loja automotiva',
    description: 'Catálogo e navegação ilustrativos, sem ofertas de veículos.',
    siteName: 'GP Motors — Demo Konnexy',
    images: [{ url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop', alt: 'Fotografia ilustrativa de automóvel' }],
    locale: 'pt_BR', type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-[#050505] text-[#F5F5F5] selection:bg-[#E50914] selection:text-white min-h-screen flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
