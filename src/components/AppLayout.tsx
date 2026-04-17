import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import StyleGallery from './StyleGallery';
import Products from './Products';
import Reviews from './Reviews';
import Team from './Team';
import Footer from './Footer';
import BookingModal from './BookingModal';
import { openWhatsApp } from '@/lib/whatsapp';

const HOME_SERVICE_MESSAGE =
  "Hello Cooperate Barbers, I'd like to request a home service. Please share availability and pricing.";

const AppLayout: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<'store' | 'home' | null>(null);
  const [selectedService, setSelectedService] = useState(null);

  const handleBookService = (service: any) => {
    setSelectedService(service);
    setBookingType('store');
    setIsBookingOpen(true);
  };

  const handleBookHome = () => {
    openWhatsApp(HOME_SERVICE_MESSAGE);
  };

  return (
    <div className="min-h-screen bg-white pb-[env(safe-area-inset-bottom)]">
      <Header />

      <Hero
        onBookService={() => {
          setSelectedService(null);
          setBookingType('store');
          setIsBookingOpen(true);
        }}
        onBookHome={handleBookHome}
      />

      <Services onBookService={handleBookService} />
      <StyleGallery />
      <Products />
      <Team />
      <Reviews />
      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedService(null);
          setBookingType(null);
        }}
        serviceType={bookingType}
        selectedService={selectedService}
      />
    </div>
  );
};

export default AppLayout;
