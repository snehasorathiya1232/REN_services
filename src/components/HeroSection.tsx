import React, { Suspense, lazy, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import { COMPANY_INFO, type ServiceCategory } from '../data/renData';

const HeroCanvas = lazy(() =>
  import('./HeroCanvas').then((m) => ({ default: m.HeroCanvas }))
);

interface HeroSectionProps {
  onSelectCategory?: (category: ServiceCategory) => void;
}

const HERO_PILLARS: Array<{
  title: string;
  description: string;
  category: ServiceCategory;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    title: 'Electromechanical & HVAC',
    description: 'HVAC servicing, RO purification, electrical & IT hardware care.',
    category: 'electromechanical',
    icon: Wind,
  },
  {
    title: 'Deep Hygiene & Surfaces',
    description: 'Home, office & industrial sanitization, sofa & carpet extraction.',
    category: 'hygiene',
    icon: Sparkles,
  },
  {
    title: 'Property & Infrastructure',
    description: 'Plumbing, carpentry, handyman, pest control, lawn & fleet care.',
    category: 'property',
    icon: Building2,
  },
  {
    title: 'Annual Maintenance (AMC)',
    description: 'Scheduled predictive checkups, priority response & capped costs.',
    category: 'property',
    icon: FileCheck2,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const buildingY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const buildingScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.35]);

  const handlePillarClick = (category: ServiceCategory) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#040B18] pt-20 sm:pt-24 pb-6 sm:pb-8"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 arch-grid pointer-events-none z-0" aria-hidden="true" />

      {/* Right-Side 3D Architectural Skyscraper Layer with Parallax */}
      <motion.div
        style={{ y: buildingY, scale: buildingScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="relative w-full h-full">
          <img
            src="/images/hero-skyscraper.jpg"
            alt="Modern glass commercial skyscraper reflecting evening city light"
            className="w-full h-full object-cover object-[70%_20%] lg:object-[78%_center] opacity-85 lg:opacity-95"
          />
          {/* Cinematic Midnight Navy Overlays for Crisp Left-Side Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040B18]/85 via-[#040B18]/65 to-[#040B18] lg:bg-gradient-to-r lg:from-[#040B18] lg:via-[#040B18]/62 lg:to-[#040B18]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040B18] via-transparent to-[#040B18]/70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 38%, rgba(37, 99, 235, 0.14) 0%, transparent 55%)',
            }}
          />
        </div>
      </motion.div>

      {/* Interactive Three.js 3D Architectural Wireframe & Depth Layer */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Main Hero Content Container */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6 sm:pt-16 pb-6 sm:pb-10 flex-1 flex flex-col justify-center"
      >
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 xl:col-span-6 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <div className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-400/25 rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse shrink-0" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.11em] sm:tracking-[0.22em] text-blue-300 uppercase">
                  {COMPANY_INFO.brandName}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs font-mono-tech tracking-[0.12em] sm:tracking-[0.24em] text-slate-400 uppercase pt-1">
                {COMPANY_INFO.eyebrow}
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.55rem] xl:text-[3.85rem] font-bold text-white leading-[1.1] tracking-tight"
            >
              Complete Facility Management.{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-sky-400 mt-1">
                One Trusted Partner.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              From residential maintenance to commercial and industrial facility management, REN
              delivers reliable, professional and comprehensive solutions under one roof.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2"
            >
              <a
                href="#services"
                className="shine-sweep inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 border border-blue-400/50 rounded-sm shadow-[0_12px_32px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/65 hover:bg-slate-800/80 border border-slate-600/60 hover:border-blue-400/50 backdrop-blur-md rounded-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Right Side Floating 3D Architectural Glass Panels */}
          <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 justify-end items-end relative min-h-[340px]">
            <div className="relative w-full max-w-md space-y-4 perspective-1200">
              <motion.div
                initial={{ opacity: 0, x: 28, rotateY: -8 }}
                animate={{ opacity: 1, x: 0, rotateY: -4, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.3 },
                  x: { duration: 0.8, delay: 0.3 },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="glass-panel p-5 rounded-sm ml-auto max-w-xs border-l-2 border-l-blue-500"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[10px] font-mono-tech tracking-[0.2em] text-blue-400 uppercase">
                    Single-Point Partner
                  </span>
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                </div>
                <p className="text-sm font-semibold text-white">
                  REN Service Company
                </p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Unified preventive care, electromechanical service, and deep hygiene supervision.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20, rotateY: -6 }}
                animate={{ opacity: 1, x: 0, rotateY: -2, y: [0, 6, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.45 },
                  x: { duration: 0.8, delay: 0.45 },
                  y: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                }}
                className="glass-panel p-5 rounded-sm mr-auto max-w-xs border-l-2 border-l-sky-400"
              >
                <span className="text-[10px] font-mono-tech tracking-[0.2em] text-sky-300 uppercase block mb-1.5">
                  Engagement Flexibility
                </span>
                <p className="text-sm font-semibold text-white">
                  One-Time Dispatch &amp; Annual AMC
                </p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Residential societies, corporate offices, and high-demand industrial plants.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Hero Glassmorphism Pillar Strip (Inspired by Reference Layout) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 mt-2 sm:mt-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5"
        >
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() => handlePillarClick(pillar.category)}
                className="glass-panel glass-panel-hover text-left p-3.5 sm:p-5 rounded-sm group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-1 leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {pillar.description}
                  </p>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Subtle Scroll Indicator */}
        <div className="flex justify-center mt-6">
          <a
            href="#services"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-mono-tech tracking-[0.2em] uppercase text-slate-400 hover:text-blue-400 transition-colors"
            aria-label="Scroll to Services"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
};
