import type { Metadata } from 'next';
export async function generateMetadata({ params }: {params: Promise<{slug: string}>}): Promise<Metadata> { const { slug } = await params; return { title: 'Veículo ilustrativo | GP Motors Demo', alternates: { canonical: '/veiculos/' + encodeURIComponent(slug) } }; }
export default function Layout({ children }: {children: React.ReactNode}) { return children; }
