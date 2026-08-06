'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileFloatingCTA } from '@/components/layout/MobileFloatingCTA';
import { Hero } from '@/components/home/Hero';
import { VehicleSearchBox } from '@/components/home/VehicleSearchBox';
import { ValueProps } from '@/components/home/ValueProps';
import { FeaturedVehicles } from '@/components/home/FeaturedVehicles';
import { HowItWorks } from '@/components/home/HowItWorks';
import { LogisticsTransplay } from '@/components/home/LogisticsTransplay';
import { TechCIA } from '@/components/home/TechCIA';
import { StoreRoadmap } from '@/components/home/StoreRoadmap';
import { Testimonials } from '@/components/home/Testimonials';
import { FinalCTA } from '@/components/home/FinalCTA';
import { WhatsAppModal } from '@/components/vehicles/WhatsAppModal';
import { Vehicle } from '@/types/vehicle';

export default function Home() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleInterest = (vehicle?: Vehicle) => {
    setSelectedVehicle(vehicle || null);
    setIsWhatsAppOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onOpenWhatsApp={() => handleInterest()} />

      <main className="flex-grow">
        <Hero />
        <VehicleSearchBox />
        <ValueProps />
        <FeaturedVehicles onInterestClick={(v) => handleInterest(v)} />
        <HowItWorks />
        <LogisticsTransplay />
        <TechCIA />
        <StoreRoadmap />
        <Testimonials />
        <FinalCTA onOpenWhatsApp={() => handleInterest()} />
      </main>

      <Footer />
      <MobileFloatingCTA onOpenWhatsApp={() => handleInterest()} />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => {
          setIsWhatsAppOpen(false);
          setSelectedVehicle(null);
        }}
        selectedVehicle={selectedVehicle}
      />
    </div>
  );
}
