import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { openWhatsApp } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const Products: React.FC = () => {
  const products: Product[] = [
    {
      id: '1',
      name: 'Beard Oil Luxury',
      description: 'Nourishing blend for healthy beard growth',
      price: 7000,
      image: '/Beard oil.jpg',
      category: 'Beard Care',
    },
    {
      id: '2',
      name: 'Oriamo Clipper',
      description: 'Professional grade hair clipper for precision cuts',
      price: 20000,
      image: '/Oriamo clipper.jpg',
      category: 'Tools',
    },
    {
      id: '3',
      name: 'Oriamo Clipper',
      description: 'High-quality clipper for professional barbering',
      price: 15000,
      image: '/oriamo clippers.jpg',
      category: 'Tools',
    },
    {
      id: '4',
      name: 'Men Shoes',
      description: 'Stylish and comfortable footwear for the modern gentleman',
      price: 10000,
      image: '/shoes.jpg',
      category: 'Footwear',
    },
  ];

  const buyOnWhatsApp = (product: Product) => {
    openWhatsApp(
      `Hello Cooperate Barbers, I'd like to buy: ${product.name} — ₦${product.price.toLocaleString('en-NG')}. Please confirm availability and payment.`,
    );
  };

  return (
    <section id="products" className="scroll-mt-20 bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-5">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Cooperate Barbers Products</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl">
            Professional-grade grooming products for the modern gentleman
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="text-sm font-medium text-brand-primary">{product.category}</div>
                <CardTitle className="text-lg">{product.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex flex-col gap-3">
                  <span className="text-2xl font-bold text-gray-900">
                    ₦{product.price.toLocaleString('en-NG')}
                  </span>
                  <Button
                    type="button"
                    onClick={() => buyOnWhatsApp(product)}
                    className="h-12 w-full gap-2 bg-[#25D366] text-white hover:bg-[#20BD5A]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Buy now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
