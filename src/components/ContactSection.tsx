import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const hasEmail = CONTACT_CONFIG.emailAddress.trim().length > 0;
  const displayEmail = hasEmail
    ? CONTACT_CONFIG.emailAddress
    : CONTACT_CONFIG.emailPlaceholderDisplay;

  const mailtoHref = hasEmail
    ? `mailto:${CONTACT_CONFIG.emailAddress}?subject=${encodeURIComponent(
        CONTACT_CONFIG.emailSubject
      )}`
    : '#contact';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(displayEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[#F5F4EF]/12 bg-[#111111] text-[#F5F4EF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Headline & Email Contact */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#A3A098] mb-4">
                Contact
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F4EF] max-w-[16ch] text-balance">
                {CONTACT_CONFIG.heading}
              </h2>
              <p className="mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-[#C6C3BA]">
                {CONTACT_CONFIG.supportingText}
              </p>
            </div>

            {/* Email Contact Link + Copy Control */}
            <div className="pt-4 space-y-4">
              <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8E8B82]">
                Direct Email
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={mailtoHref}
                  onClick={(e) => {
                    if (!hasEmail) {
                      e.preventDefault();
                      handleCopyEmail();
                    }
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#F5F4EF] text-[#111111] text-sm sm:text-base font-medium hover:bg-[#C7BFA8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{displayEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md border border-[#F5F4EF]/24 text-xs sm:text-sm font-medium text-[#F5F4EF] hover:bg-[#F5F4EF]/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C7BFA8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Social Channels */}
          <div className="lg:col-span-5 lg:pt-8">
            <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8E8B82] mb-4">
              Connect &amp; Socials
            </p>
            <div className="divide-y divide-[#F5F4EF]/14 border-t border-b border-[#F5F4EF]/14">
              {CONTACT_CONFIG.socials.map((social) => {
                const isExternal = social.isConfigured && social.href !== '#contact';
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group py-5 flex items-center justify-between gap-4 hover:bg-[#F5F4EF]/5 px-2 -mx-2 rounded transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-lg font-medium text-[#F5F4EF]">
                          {social.label}
                        </span>
                        <span className="text-[#F5F4EF]/35" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-sm font-mono-tabular text-[#A3A098] group-hover:text-[#F5F4EF] transition-colors">
                          {social.handle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#8E8B82]">
                        {social.note}
                      </p>
                    </div>

                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#A3A098] group-hover:text-[#C7BFA8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
