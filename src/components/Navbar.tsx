import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onNavigateSection: (href: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#111111]/92 backdrop-blur-md border-b border-[#F5F4EF]/12'
          : 'bg-[#111111]/82 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & AK Monogram */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#top');
          }}
          className="inline-flex items-center gap-2.5 text-[#F5F4EF] whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF]"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded border border-[#F5F4EF]/25 bg-[#1B1B19] font-display text-xs font-semibold tracking-tight text-[#F5F4EF] group-hover:border-[#C7BFA8] transition-colors">
            {BRAND_PROFILE.monogram}
          </span>
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.06em] uppercase">
            {BRAND_PROFILE.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A3A098]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 hover:text-[#F5F4EF] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#C7BFA8] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Prominent Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#F5F4EF] text-[#111111] rounded-md hover:bg-[#C7BFA8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#F5F4EF]/20 text-[#F5F4EF] hover:bg-[#1E1E1C] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111111] border-b border-[#F5F4EF]/12 px-5 pb-6 pt-2">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#F5F4EF]/10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="py-3.5 text-base font-medium text-[#F5F4EF] hover:text-[#C7BFA8] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="inline-flex w-full items-center justify-center px-5 py-3 text-sm font-semibold bg-[#F5F4EF] text-[#111111] rounded-md hover:bg-[#C7BFA8] transition-colors"
              >
                Let&apos;s Connect
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
