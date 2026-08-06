export type FuelType = 'Flex' | 'Gasolina' | 'Diesel' | 'Híbrido' | 'Elétrico';
export type TransmissionType = 'Automático' | 'Manual' | 'CVT' | 'Automatizado';
export type VehicleCategory = 'SUV' | 'Sedan' | 'Hatchback' | 'Esportivo' | 'Pickup' | 'Premium';
export type VehicleStatus = 'Disponível' | 'Reservado' | 'Vendido';

export interface VehicleSpec {
  engine: string;
  power: string; // e.g. "184 cv"
  acceleration: string; // e.g. "7.1s (0-100 km/h)"
  color: string;
  plateEnd: string;
  doorCount: number;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  mileage: number;
  transmission: TransmissionType;
  fuel: FuelType;
  category: VehicleCategory;
  featured: boolean;
  status: VehicleStatus;
  mainImage: string;
  images: string[];
  description: string;
  highlights: string[];
  specs: VehicleSpec;
  createdAt: string;
}

export interface VehicleFilterState {
  searchQuery: string;
  brand: string;
  category: string;
  yearMin: string;
  yearMax: string;
  priceMin: string;
  priceMax: string;
  transmission: string;
  fuel: string;
  sortBy: 'price-asc' | 'price-desc' | 'year-desc' | 'km-asc';
}

export interface SellVehicleFormData {
  name: string;
  whatsapp: string;
  brand: string;
  model: string;
  year: string;
  mileage: string;
  city: string;
  notes: string;
  photosUploaded: number;
}

export interface LeadItem {
  id: string;
  type: 'Compra' | 'Venda' | 'Contato';
  clientName: string;
  whatsapp: string;
  vehicleInterest?: string;
  date: string;
  status: 'Novo' | 'Em Atendimento' | 'Concluído';
}
