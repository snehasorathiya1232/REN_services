import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/renData';
import { RenLogo } from './RenLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why REN', href: '#why-ren' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3'
          : 'bg-gradient-to-b from-[#040B18]/85 via-[#040B18]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          aria-label="REN Service Company Home"
        >
          <RenLogo variant="light" size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={COMPANY_INFO.phones[0].tel}
            className="text-xs font-mono-tech text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-blue-400" />
            {COMPANY_INFO.phones[0].display}
          </a>
          <a
            href="#contact"
            className="shine-sweep inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 border border-blue-400/40 rounded-sm shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-all duration-200"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Quick Call + Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href={COMPANY_INFO.phones[0].tel}
            className="p-2 text-blue-400 hover:text-blue-300 border border-blue-500/30 bg-blue-500/10 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={`Call ${COMPANY_INFO.phones[0].display}`}
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-slate-200 hover:text-white border border-slate-700/70 bg-slate-900/60 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden glass-nav border-t border-slate-800/80"
          >
            <nav className="px-5 py-6 flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-2.5 px-3 text-base font-medium text-slate-200 hover:text-white hover:bg-blue-500/10 border-l-2 border-transparent hover:border-blue-500 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-slate-800/80 flex flex-col gap-3">
                <a
                  href={COMPANY_INFO.phones[0].tel}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-mono-tech text-slate-200 border border-slate-700/80 bg-slate-900/60 rounded-sm"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  {COMPANY_INFO.phones[0].display}
                </a>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-sm"
                >
                  Get a Quote
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
