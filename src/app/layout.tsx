import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'GP Motors | Veículos, Compra e Venda de Automóveis',
  description:
    'GP Motors — encontre seu próximo veículo, venda seu automóvel e conte com uma experiência automotiva digital, moderna e transparente.',
  keywords: [
    'GP Motors',
    'loja automotiva digital',
    'compra de carros',
    'venda de carros',
    'veículos seminovos',
    'Transplay logística',
    'carros premium',
  ],
  authors: [{ name: 'GP Motors' }],
  openGraph: {
    title: 'GP Motors | Veículos, Compra e Venda de Automóveis',
    description:
      'Uma nova geração de loja automotiva, começando no digital e preparada para crescer no mundo físico.',
    url: 'https://gpmotors.com.br',
    siteName: 'GP Motors',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'GP Motors Automotive Experience',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GP Motors | Veículos, Compra e Venda de Automóveis',
    description: 'A nova geração da negociação automotiva digital.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    name: 'GP Motors',
    description: 'Loja automotiva digital de nova geração.',
    url: 'https://gpmotors.com.br',
    currenciesAccepted: 'BRL',
    openingHours: 'Mo-Fr 09:00-18:00',
    areaServed: 'BR',
    brand: {
      '@type': 'Brand',
      name: 'GP Motors',
    },
  };

  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#050505] text-[#F5F5F5] selection:bg-[#E50914] selection:text-white min-h-screen flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
