import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

interface HeroProps {
  onBookService: () => void;
  onBookHome: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookService, onBookHome }) => {
  return (
    <section
      id="booking"
      className="scroll-mt-20 border-b-4 border-brand-accent bg-gradient-to-br from-brand-primary via-brand-primary-dark to-brand-primary py-12 text-white sm:py-16 md:py-20"
    >
      <div className="container mx-auto max-w-4xl px-4 text-center sm:px-5">
        <h1 className="mb-5 text-3xl font-bold leading-tight text-brand-accent sm:text-5xl md:mb-6 md:text-6xl">
          Cooperate Barbers Experience
        </h1>
        <p className="mx-auto mb-8 max-w-3xl text-base text-gray-300 sm:text-lg md:text-2xl">
          Where style meets precision. Experience the finest grooming services with master barbers who understand the art of perfection at Cooperate Barbers.
        </p>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button
            size="lg"
            onClick={onBookService}
            className="h-12 min-h-[48px] w-full bg-brand-accent px-6 font-semibold text-white shadow-md hover:bg-brand-accent-hover hover:text-white [&_svg]:text-white sm:h-auto sm:w-auto sm:px-8"
          >
            <Calendar className="mr-2 h-5 w-5 shrink-0" />
            Book in-store
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onBookHome}
            className="h-12 min-h-[48px] w-full border-[#25D366] bg-[#25D366]/10 px-6 font-semibold text-white hover:bg-[#25D366] hover:text-white sm:h-auto sm:w-auto sm:px-8"
          >
            <WhatsAppIcon className="mr-2 h-5 w-5 shrink-0" />
            Home service on WhatsApp
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 text-center sm:mt-12 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="mb-2 text-3xl font-bold text-brand-accent">15+</h3>
            <p className="text-gray-300">Years Experience</p>
          </div>
          <div>
            <h3 className="mb-2 text-3xl font-bold text-brand-accent">500+</h3>
            <p className="text-gray-300">Happy Clients</p>
          </div>
          <div>
            <h3 className="mb-2 text-3xl font-bold text-brand-accent">24/7</h3>
            <p className="text-gray-300">Home Service</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;