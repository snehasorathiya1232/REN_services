import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/renData';
import { RenLogo } from './RenLogo';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why REN', href: '#why-ren' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_CATEGORIES = [
  'HVAC & Air Conditioning',
  'Water Purification (RO)',
  'Laundry & Appliances',
  'Electrical & IT Infrastructure',
  'Deep Cleaning, Sofa & Carpet',
  'Plumbing, Handyman & Pest Control',
  'Landscape, Lawn & Fleet Care',
  'Facility Management & AMC',
];

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#020712] border-t border-slate-800/80 text-slate-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand Summary */}
          <div className="col-span-2 md:col-span-1 lg:col-span-4 space-y-4 sm:space-y-5">
            <a href="#home" aria-label="REN Service Company Home">
              <RenLogo variant="light" size="md" />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              <strong className="text-slate-200 font-medium">{COMPANY_INFO.brandName}</strong>, a
              brand of <strong className="text-slate-200 font-medium">{COMPANY_INFO.firmName}</strong>
              , delivers full-spectrum facility management, preventive technical maintenance, and
              environmental hygiene for residential, commercial, and industrial properties.
            </p>
            <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-[0.18em]">
              One-Time Services &bull; Annual Maintenance Contracts
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.2em] text-blue-400">
              Navigation
            </h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Service Categories */}
          <div className="col-span-1 lg:col-span-3 space-y-3 sm:space-y-4">
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.2em] text-blue-400">
              Service Divisions
            </h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#services"
                    className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 space-y-4 pt-2 sm:pt-0 border-t border-slate-800/60 sm:border-t-0">
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.2em] text-blue-400">
              Official Contact
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-200 font-semibold">{COMPANY_INFO.firmName}</p>
                <p className="text-xs text-slate-400">Brand: {COMPANY_INFO.brandName}</p>
              </div>
              <div className="space-y-2 pt-1">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.tel}
                    className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors font-mono-tech"
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    {phone.display}
                  </a>
                ))}
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.primaryWhatsApp}?text=${encodeURIComponent(
                  `Hello ${COMPANY_INFO.brandName}, I would like to inquire about facility management services.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 mt-2 text-xs font-semibold text-white bg-emerald-600/90 hover:bg-emerald-500 rounded-sm transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {year} {COMPANY_INFO.firmName} ({COMPANY_INFO.brandName}). All rights reserved.
          </p>
          <p className="font-mono-tech tracking-wider uppercase text-[11px] text-slate-500">
            Complete Facility Management &bull; One Trusted Partner
          </p>
        </div>
      </div>
    </footer>
  );
};
