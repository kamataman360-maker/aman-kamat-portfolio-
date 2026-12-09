import { ArrowUp } from 'lucide-react';
import { BRAND_PROFILE, CONTACT_CONFIG } from '../data/portfolioData';

const FOOTER_NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onNavigateSection?: (href: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const handleLink = (href: string) => {
    if (onNavigateSection) {
      onNavigateSection(href);
    }
  };

  return (
    <footer className="bg-[#111111] text-[#F5F4EF] border-t border-[#F5F4EF]/12 py-10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Copyright & Brand */}
        <div className="text-xs sm:text-sm text-[#A3A098]">
          <span>
            &copy; {BRAND_PROFILE.copyrightYear} {BRAND_PROFILE.name}. All rights reserved.
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#A3A098]"
        >
          {FOOTER_NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault();
                  handleLink(link.href);
                }
              }}
              className="hover:text-[#F5F4EF] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials & Back to Top */}
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#A3A098]">
          {CONTACT_CONFIG.socials.map((social) => {
            const isExternal = social.isConfigured && social.href !== '#contact';
            return (
              <a
                key={social.label}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!isExternal && onNavigateSection) {
                    e.preventDefault();
                    handleLink('#contact');
                  }
                }}
                className="hover:text-[#F5F4EF] transition-colors whitespace-nowrap"
              >
                {social.label}
              </a>
            );
          })}

          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                handleLink('#top');
              }
            }}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[#F5F4EF] hover:text-[#C7BFA8] transition-colors whitespace-nowrap ml-2"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
