import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CONTACT_INFO.emailPlaceholder}?subject=${encodeURIComponent(
    CONTACT_INFO.emailSubject
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[#DFDBD2] bg-[#111111] text-[#F6F4EF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Headline & Primary Email Actions */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#F6F4EF]/60 mb-4">
                05 · Contact
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F6F4EF] max-w-[16ch] text-balance">
                {CONTACT_INFO.headline}
              </h2>
              <p className="mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-[#F6F4EF]/75">
                {CONTACT_INFO.subheadline}
              </p>
            </div>

            {/* Functional Email Contact Link + Copy Control */}
            <div className="pt-4 space-y-4">
              <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#F6F4EF]/55">
                Direct Email
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#F6F4EF] text-[#111111] text-sm sm:text-base font-medium hover:bg-[#EDEAE2] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F4EF]"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{CONTACT_INFO.emailPlaceholder}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md border border-[#F6F4EF]/25 text-xs sm:text-sm font-medium text-[#F6F4EF] hover:bg-[#F6F4EF]/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F4EF]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#D94E28]" />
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
            <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#F6F4EF]/55 mb-4">
              Social &amp; Messaging
            </p>
            <div className="divide-y divide-[#F6F4EF]/15 border-t border-b border-[#F6F4EF]/15">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-5 flex items-center justify-between gap-4 hover:bg-[#F6F4EF]/5 px-2 -mx-2 rounded transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F4EF]"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-medium text-[#F6F4EF]">
                        {social.label}
                      </span>
                      <span className="text-[#F6F4EF]/35" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-sm font-mono-tabular text-[#F6F4EF]/75 group-hover:text-[#F6F4EF] transition-colors">
                        {social.handlePlaceholder}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#F6F4EF]/55">
                      {social.description}
                    </p>
                  </div>

                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#F6F4EF]/60 group-hover:text-[#D94E28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
