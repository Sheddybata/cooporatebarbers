import React, { useState } from 'react';
import { africanHairstyles } from '@/data/africanHairstyles';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { openWhatsApp } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

const FALLBACK_IMG = '/placeholder.svg';

const StyleGallery: React.FC = () => {
  const [lightbox, setLightbox] = useState<(typeof africanHairstyles)[0] | null>(null);

  const requestStyle = (title: string) => {
    openWhatsApp(
      `Hello Cooperate Barbers, I'm interested in this style: "${title}". When can I book?`,
    );
  };

  return (
    <section id="gallery" className="scroll-mt-20 bg-white py-12 md:py-16" aria-label="Hairstyle gallery">
      <div className="container mx-auto px-4 sm:px-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {africanHairstyles.map((style) => (
            <Card
              key={style.id}
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => setLightbox(style)}
            >
              <div className="aspect-[4/5] bg-gray-100 overflow-hidden rounded-t-lg">
                <img
                  src={style.image}
                  alt={style.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    const el = e.currentTarget;
                    if (el.src.endsWith(FALLBACK_IMG)) return;
                    el.src = FALLBACK_IMG;
                  }}
                />
              </div>
              <CardContent className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-5">
                <Button
                  type="button"
                  size="sm"
                  className="h-11 w-full gap-2 bg-[#25D366] text-white hover:bg-[#20BD5A]"
                  onClick={(ev) => {
                    ev.stopPropagation();
                    requestStyle(style.title);
                  }}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Love to try this
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!lightbox} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-2xl p-0 gap-0 overflow-hidden bg-black border-gray-800">
          {lightbox && (
            <>
              <DialogHeader className="sr-only">
                <DialogTitle>{lightbox.title}</DialogTitle>
              </DialogHeader>
              <div className="aspect-[4/5] sm:aspect-video max-h-[70vh] bg-gray-900">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const el = e.currentTarget;
                    if (el.src.endsWith(FALLBACK_IMG)) return;
                    el.src = FALLBACK_IMG;
                  }}
                />
              </div>
              <div className="border-t border-zinc-800 bg-gray-950 px-4 pb-5 pt-5 text-white sm:px-6 sm:pb-6 sm:pt-6">
                <Button
                  type="button"
                  className="h-12 w-full gap-2 bg-[#25D366] text-white hover:bg-[#20BD5A]"
                  onClick={() => requestStyle(lightbox.title)}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Love to try this
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default StyleGallery;
