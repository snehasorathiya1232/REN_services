import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Armchair,
  ArrowRight,
  Building2,
  Car,
  CarFront,
  CheckCircle2,
  Cpu,
  Droplets,
  FileCheck2,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Trees,
  Truck,
  WashingMachine,
  Wind,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/renData';

const ICON_MAP = {
  Wind,
  Droplets,
  WashingMachine,
  Cpu,
  Sparkles,
  Armchair,
  Zap,
  Wrench,
  ShieldAlert,
  Trees,
  CarFront,
  Building2,
  FileCheck2,
  Car,
  Truck,
};

const CATEGORIES: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All 15 Services' },
  { id: 'electromechanical', label: 'Electromechanical & IT' },
  { id: 'hygiene', label: 'Cleaning & Hygiene' },
  { id: 'property', label: 'Property, Grounds & AMC' },
];

interface ServicesSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (cat: ServiceCategory) => void;
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onRequestServiceQuote,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const buildWhatsAppLink = (serviceTitle: string) => {
    const text = encodeURIComponent(
      `Hello REN Service Company (Rudra Enterprise),\nI would like to inquire about: ${serviceTitle}.\nPlease share details and availability.`
    );
    return `https://wa.me/${COMPANY_INFO.primaryWhatsApp}?text=${text}`;
  };

  return (
    <section
      id="services"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#061124] border-t border-slate-800/70 overflow-hidden"
    >
      {/* Atmospheric Lighting Accents */}
      <div
        className="absolute -top-40 right-0 w-[620px] h-[620px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 arch-grid opacity-55 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl space-y-3 sm:space-y-4">
            <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
              Service Portfolio
            </span>
            <h2 className="text-[1.85rem] sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Complete Solutions.{' '}
              <span className="text-blue-400">One Roof.</span>
            </h2>
            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              From electromechanical systems to environmental services, we cover every maintenance
              need.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 sm:pb-0 gap-2"
            role="tablist"
            aria-label="Filter services by division"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium rounded-sm border transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-400/60 shadow-[0_8px_24px_rgba(37,99,235,0.3)]'
                      : 'bg-slate-900/60 text-slate-300 border-slate-700/70 hover:border-blue-400/40 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 13 Services Glassmorphism Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 perspective-1200"
        >
          {filteredServices.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28) }}
                whileHover={{ y: -6, rotateX: 1.5, rotateY: -1.5 }}
                className="glass-panel glass-panel-hover rounded-sm overflow-hidden flex flex-col group preserve-3d"
              >
                {/* Visual Header */}
                <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061124] via-[#061124]/35 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-[0.16em] text-blue-200 bg-[#040B18]/80 border border-blue-400/25 backdrop-blur-md rounded-sm">
                      {service.categoryLabel}
                    </span>
                    <div className="w-9 h-9 rounded-sm bg-[#040B18]/85 border border-slate-600/60 backdrop-blur-md flex items-center justify-center text-blue-400 group-hover:border-blue-400/60 group-hover:text-blue-300 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-300/90 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer group/btn"
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestServiceQuote(service.title)}
                      className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020611]/85 backdrop-blur-md"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-2xl w-full rounded-sm overflow-hidden border border-blue-400/30 shadow-2xl"
            >
              <div className="relative h-56 bg-slate-950">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061124] via-[#061124]/45 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-sm bg-[#040B18]/85 text-slate-200 hover:text-white border border-slate-700 cursor-pointer"
                  aria-label="Close service details"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-blue-300 bg-blue-500/15 border border-blue-400/30 rounded-sm mb-2">
                    {selectedService.categoryLabel}
                  </span>
                  <h3 id="service-modal-title" className="text-2xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedService.fullScope}
                </p>

                <div>
                  <h4 className="text-xs font-mono-tech uppercase tracking-[0.2em] text-blue-400 mb-3">
                    Scope of Work &amp; Capabilities
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {selectedService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onRequestServiceQuote(title);
                    }}
                    className="shine-sweep inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-sm cursor-pointer"
                  >
                    Request Quotation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={buildWhatsAppLink(selectedService.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-100 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600 rounded-sm"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    WhatsApp Inquiry
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
