import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#footer' },
];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#141414]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a
          href="#home"
          className="font-script text-3xl md:text-4xl text-[#f5f2eb] tracking-wide hover:text-[#c8a97e] transition-colors"
        >
          Steakhouse
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-wide text-[#d4cfc4]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link relative hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenReservation}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Reservations
          </button>
          <span className="inline-flex items-center gap-1 text-[#a09c94] cursor-pointer hover:text-white transition-colors">
            EN <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden text-[#f5f2eb] p-2"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#181818] border-t border-white/10 px-6 py-6 flex flex-col gap-4 text-sm text-[#d4cfc4]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="nav-link relative py-1 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenReservation();
            }}
            className="text-left py-1 text-[#c8a97e] hover:text-white transition-colors"
          >
            Reservations
          </button>
        </div>
      )}
    </header>
  );
}
