import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO, SITE_PROFILE } from '../data/portfolioData';

const FOOTER_NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F6F4EF] border-t border-[#F6F4EF]/15 py-10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Copyright & Brand */}
        <div className="text-xs sm:text-sm text-[#F6F4EF]/65">
          <span>
            &copy; {SITE_PROFILE.copyrightYear} {SITE_PROFILE.name}. All rights reserved.
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#F6F4EF]/75"
        >
          {FOOTER_NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F6F4EF] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials & Back to Top */}
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#F6F4EF]/75">
          {CONTACT_INFO.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F6F4EF] transition-colors whitespace-nowrap"
            >
              {social.label}
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[#F6F4EF] hover:text-[#D94E28] transition-colors whitespace-nowrap ml-2"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
