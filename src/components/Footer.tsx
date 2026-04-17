import React from 'react';
import { MapPin, Mail } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { FacebookBrandIcon, InstagramBrandIcon, TikTokBrandIcon } from '@/components/icons/SocialBrandIcons';

const SOCIAL = [
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/CooperateBarbershop',
    Icon: FacebookBrandIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/cooperatebarbersshop/',
    Icon: InstagramBrandIcon,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@cooperatebarbersshop',
    Icon: TikTokBrandIcon,
  },
] as const;

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xl font-bold">Cooperate Barbers</h3>
            <p className="mb-4 text-gray-400">
              Your premier destination for luxury grooming and exceptional barber services.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cooperate Barbers on ${label}`}
                  className="inline-flex items-center justify-center rounded-md p-1 ring-1 ring-white/10 transition hover:scale-105 hover:ring-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  <Icon className="h-7 w-7" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-brand-accent" />
                <span className="text-sm text-gray-400">
                  SHOP NO 12 KAWU PLAZA B, Lagos St, opp. TODAYS SUPERSTORE, ALONG, Maiduguri
                </span>
              </div>
              <div className="flex items-start gap-2">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href="https://wa.me/2347065035245"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-[#25D366]"
                >
                  WhatsApp +234 706 503 5245
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-brand-accent" />
                <span className="text-sm text-gray-400">info@cooperatebarbers.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Hours</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Mon - Fri</span>
                <span className="text-sm text-gray-400">9AM - 8PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Saturday</span>
                <span className="text-sm text-gray-400">8AM - 6PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Sunday</span>
                <span className="text-sm text-gray-400">10AM - 4PM</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <a href="#services" className="block text-sm text-gray-300 hover:text-brand-accent">
                Services
              </a>
              <a href="#gallery" className="block text-sm text-gray-300 hover:text-brand-accent">
                Gallery
              </a>
              <a href="#products" className="block text-sm text-gray-300 hover:text-brand-accent">
                Products
              </a>
              <a href="#team" className="block text-sm text-gray-300 hover:text-brand-accent">
                Our Team
              </a>
              <a href="#reviews" className="block text-sm text-gray-300 hover:text-brand-accent">
                Reviews
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-gray-400">© 2026 Cooperate Barbers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
