import { Vehicle } from '@/types/vehicle';

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'gpm-001',
    slug: 'bmw-320i-m-sport-2023',
    brand: 'BMW',
    model: '320i',
    version: 'M Sport 2.0 Turbo',
    year: 2023,
    price: 189900,
    mileage: 35000,
    transmission: 'Automático',
    fuel: 'Flex',
    category: 'Sedan',
    featured: true,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'BMW 320i M Sport impecável, com pacote visual M completo, rodas aro 19, painel digital BMW Live Cockpit Professional e sistema de som de alta fidelidade. Veículo revisado em concessionária, sem histórico de acidentes.',
    highlights: [
      'Pacote Aerodinâmico M Sport',
      'Teto Solar Elétrico',
      'Faróis Full LED Adaptativos',
      'Bancos Esportivos em Couro Vernasca',
      'Driving Assistant & Park Assist'
    ],
    specs: {
      engine: '2.0 TwinPower Turbo 4 Cilindros',
      power: '184 cv @ 5.000 rpm',
      acceleration: '7.1s (0-100 km/h)',
      color: 'Preto Sapphire Metálico',
      plateEnd: '9',
      doorCount: 4
    },
    createdAt: '2026-08-01'
  },
  {
    id: 'gpm-002',
    slug: 'toyota-corolla-xei-2022',
    brand: 'Toyota',
    model: 'Corolla',
    version: 'XEi 2.0 Direct Shift',
    year: 2022,
    price: 139900,
    mileage: 42000,
    transmission: 'CVT',
    fuel: 'Flex',
    category: 'Sedan',
    featured: true,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Toyota Corolla XEi de segundo dono, altíssima durabilidade e conforto de rodagem. Equipado com Toyota Safety Sense (frenagem autônoma, piloto automático adaptativo e alerta de mudança de faixa).',
    highlights: [
      'Toyota Safety Sense',
      'Central Multimídia 8" com CarPlay/Android Auto',
      'Chave Presencial com Start/Stop',
      'Ar Condicionado Digital Automático',
      'Rodas em Liga Leve Aro 17'
    ],
    specs: {
      engine: '2.0 Dual VVT-iE Direct Shift',
      power: '177 cv @ 6.600 rpm',
      acceleration: '9.2s (0-100 km/h)',
      color: 'Prata Celestial',
      plateEnd: '4',
      doorCount: 4
    },
    createdAt: '2026-08-02'
  },
  {
    id: 'gpm-003',
    slug: 'jeep-compass-limited-2023',
    brand: 'Jeep',
    model: 'Compass',
    version: 'Limited T270 1.3 Turbo',
    year: 2023,
    price: 159900,
    mileage: 31000,
    transmission: 'Automático',
    fuel: 'Flex',
    category: 'SUV',
    featured: true,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Jeep Compass Limited em excelente estado. Conta com o eficiente motor T270 Turbo Flex, painel de instrumentos full digital de 10.25", central multimidia flutuante de 10.1" com conexão sem fio e carregador por indução.',
    highlights: [
      'Painel Full Digital 10.25"',
      'Som Premium Beats com Subwoofer',
      'Bancos em Couro Cinza Titanium com Ajuste Elétrico',
      'Park Assist e Alerta de Ponto Cego',
      'Rodas Diamantadas Aro 19'
    ],
    specs: {
      engine: '1.3 T270 Turbo Flex',
      power: '185 cv @ 5.750 rpm',
      acceleration: '8.8s (0-100 km/h)',
      color: 'Cinza Granite Crystal',
      plateEnd: '7',
      doorCount: 4
    },
    createdAt: '2026-08-03'
  },
  {
    id: 'gpm-004',
    slug: 'porsche-911-carrera-s-2022',
    brand: 'Porsche',
    model: '911',
    version: 'Carrera S 3.0 Bi-Turbo',
    year: 2022,
    price: 980000,
    mileage: 12500,
    transmission: 'Automático',
    fuel: 'Gasolina',
    category: 'Esportivo',
    featured: true,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Um ícone de performance automotiva. Porsche 911 Carrera S (geração 992) com Pacote Sport Chrono, escapamento esportivo original de fábrica, freios Porsche Ceramic Composite Brake (PCCB) e interior integral em couro Nappa.',
    highlights: [
      'Pacote Sport Chrono com Seletor no Volante',
      'Câmbio PDK de 8 Velocidades',
      'Escapamento Esportivo Seletivo',
      'Sistema de Som Burmester High-End',
      'Eixo Traseiro Esterçante'
    ],
    specs: {
      engine: '3.0 Boxer 6 Cilindros Bi-Turbo',
      power: '450 cv @ 6.500 rpm',
      acceleration: '3.5s (0-100 km/h)',
      color: 'Vermelho Carmine / Detalhes Carbono',
      plateEnd: '1',
      doorCount: 2
    },
    createdAt: '2026-08-04'
  },
  {
    id: 'gpm-005',
    slug: 'audi-rs3-sportback-2023',
    brand: 'Audi',
    model: 'RS3',
    version: 'Sportback 2.5 TFSI Quattro',
    year: 2023,
    price: 549000,
    mileage: 18000,
    transmission: 'Automático',
    fuel: 'Gasolina',
    category: 'Premium',
    featured: false,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Audi RS3 Sportback com o inconfundível motor 5 cilindros Turbo. Sistema Quattro com Torque Splitter ativo para máxima aderência em curvas, faróis Matrix LED com animação de boas-vindas e interior RS em alcântara.',
    highlights: [
      'Motor 2.5 Turbo 5 Cilindros Ronco Inconfundível',
      'Tração Integral Quattro com RS Torque Splitter',
      'Audi Virtual Cockpit Plus com Layout RS',
      'Faróis Audi Matrix LED',
      'Acabamento em Carbono Matte'
    ],
    specs: {
      engine: '2.5 TFSI 5 Cilindros Turbo',
      power: '400 cv @ 5.600 rpm',
      acceleration: '3.8s (0-100 km/h)',
      color: 'Cinza Nardo',
      plateEnd: '3',
      doorCount: 4
    },
    createdAt: '2026-08-04'
  },
  {
    id: 'gpm-006',
    slug: 'mercedes-benz-c300-amg-line-2023',
    brand: 'Mercedes-Benz',
    model: 'Classe C',
    version: 'C 300 AMG Line Mild Hybrid',
    year: 2023,
    price: 349900,
    mileage: 22000,
    transmission: 'Automático',
    fuel: 'Híbrido',
    category: 'Premium',
    featured: false,
    status: 'Disponível',
    mainImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Mercedes-Benz C 300 AMG Line com tecnologia Mild Hybrid 48V (EQ Boost). Tela central flutuante MBUX de 11.9 polegadas, faróis Digital Light com projeção e acabamento interno esportivo AMG.',
    highlights: [
      'Tecnologia Híbrida Leve EQ Boost 48V',
      'Central MBUX Touch Vertical 11.9"',
      'Faróis Digital Light de Altíssima Definição',
      'Teto Solar Panorâmico Elétrico',
      'Iluminação Ambiente 64 Cores'
    ],
    specs: {
      engine: '2.0 Turbo 4 Cilindros + Motor Elétrico 48V',
      power: '258 cv + 23 cv EQ Boost',
      acceleration: '6.0s (0-100 km/h)',
      color: 'Branco Polar / Detalhes Gloss Black',
      plateEnd: '8',
      doorCount: 4
    },
    createdAt: '2026-08-05'
  }
];
