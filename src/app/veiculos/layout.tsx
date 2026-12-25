import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Catálogo demonstrativo de veículos | GP Motors Demo', alternates: { canonical: '/veiculos' } };
export default function Layout({ children }: {children: React.ReactNode}) { return children; }
