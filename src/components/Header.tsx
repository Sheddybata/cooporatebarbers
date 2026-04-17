import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#products', label: 'Products' },
  { href: '#booking', label: 'Book now' },
  { href: '#reviews', label: 'Reviews' },
] as const;

const linkClass =
  'rounded-lg px-3 py-2 text-sm md:text-base text-white/90 transition-colors hover:bg-white/10 hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent';

const mobileRowClass =
  'flex min-h-[48px] items-center rounded-lg px-4 py-3 text-base font-medium text-white hover:bg-white/10 active:bg-white/15';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-brand-primary-dark/80 bg-brand-primary/95 text-white shadow-lg backdrop-blur-md',
        'supports-[backdrop-filter]:bg-brand-primary/90',
      )}
    >
      <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 md:flex-none">
          <img
            src="/Cooperate Barbers shop logo.jpg"
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12"
          />
          <h1 className="truncate text-lg font-bold text-brand-accent sm:text-2xl">
            Cooperate Barbers
          </h1>
        </div>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={linkClass}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center md:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-white hover:bg-white/10"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" strokeWidth={2} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100vw-2rem,20rem)] border-brand-primary-dark bg-brand-primary-dark p-6 text-white"
            >
              <SheetHeader className="space-y-1 text-left">
                <SheetTitle className="text-white">Menu</SheetTitle>
                <p className="text-sm font-normal text-zinc-400">Jump to a section</p>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className={mobileRowClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
