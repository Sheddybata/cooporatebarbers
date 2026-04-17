import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  imageFile: string;
}

interface ServicesProps {
  onBookService: (service: Service) => void;
}

function serviceBackgroundUrl(imageFile: string): string {
  return encodeURI(`/Cooperatebarbersservices/${imageFile}`);
}

const Services: React.FC<ServicesProps> = ({ onBookService }) => {
  const services: Service[] = [
    {
      id: '1',
      name: 'Classic Cut & Style',
      description: 'Traditional haircut with precision styling and finishing touches',
      price: 2500,
      duration: '45 min',
      imageFile: 'Classic Cut & Style.png',
    },
    {
      id: '2',
      name: 'Premium Beard Trim',
      description: 'Expert beard shaping, trimming, and conditioning treatment',
      price: 1500,
      duration: '30 min',
      imageFile: 'Premium Beard Trim.png',
    },
    {
      id: '3',
      name: 'Hot Towel Shave',
      description: 'Luxury straight razor shave with hot towel treatment',
      price: 2500,
      duration: '60 min',
      imageFile: 'Hot Towel Shave.png',
    },
    {
      id: '4',
      name: 'Royal Package',
      description: 'Complete grooming: cut, shave, beard trim, and face treatment',
      price: 5000,
      duration: '90 min',
      imageFile: 'Royal Package.png',
    },
  ];

  return (
    <section id="services" className="scroll-mt-20 bg-gray-50 py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-5">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Cooperate Barbers Services</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl">
            Professional grooming services crafted by master barbers
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service.id}
              className="group relative min-h-[22rem] overflow-hidden border-0 shadow-xl sm:min-h-[24rem]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${serviceBackgroundUrl(service.imageFile)}')`,
                }}
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/25"
                aria-hidden
              />
              <div className="relative flex min-h-[22rem] flex-col justify-end p-5 text-center sm:min-h-[24rem] sm:p-6">
                <h3 className="text-xl font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
                  {service.description}
                </p>
                <div className="mt-4 text-lg font-bold text-brand-accent [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
                  ₦{service.price.toLocaleString('en-NG')}
                  <span className="ml-2 text-base font-semibold text-white/90">• {service.duration}</span>
                </div>
                <Button
                  type="button"
                  onClick={() => onBookService(service)}
                  className="mt-5 h-12 w-full border-2 border-white/30 bg-brand-accent font-semibold text-white shadow-lg hover:bg-brand-accent-hover hover:text-white [&_svg]:text-white"
                >
                  Book now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
