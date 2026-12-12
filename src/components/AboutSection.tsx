import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building, Check, Layers, Shield } from 'lucide-react';
import { COMPANY_INFO, ENGAGEMENT_MODELS } from '../data/renData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#040B18] border-t border-slate-800/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Split Layout */}
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Architectural Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-sm overflow-hidden border border-slate-700/60 shadow-2xl">
              <img
                src="/images/about-facility.jpg"
                alt="Modern corporate facility engineering atrium managed by REN Service Company"
                loading="lazy"
                className="w-full h-[280px] sm:h-[380px] lg:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#040B18]/85 via-transparent to-blue-900/20" />

              {/* Bottom Architectural Tag */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 glass-panel p-3.5 sm:p-5 rounded-sm border-l-2 border-l-blue-500">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.15em] sm:tracking-[0.2em] text-blue-400">
                      Registered Firm
                    </p>
                    <p className="text-sm sm:text-lg font-bold text-white mt-0.5">
                      {COMPANY_INFO.firmName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.15em] sm:tracking-[0.2em] text-slate-400">
                      Brand Identity
                    </p>
                    <p className="text-xs sm:text-base font-semibold text-slate-100 mt-0.5">
                      {COMPANY_INFO.brandName}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle 3D Architectural Offset Frame */}
            <div
              className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-blue-500/20 rounded-sm -z-10 pointer-events-none"
              aria-hidden="true"
            />
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
              About REN Service Company
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
              Your Complete{' '}
              <span className="text-blue-400">Facility Care Partner.</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              <strong className="text-white font-semibold">REN Service Company</strong>, a brand of{' '}
              <strong className="text-white font-semibold">Rudra Enterprise</strong>, is a
              full-spectrum facility management and technical maintenance provider. We deliver
              systematic preventive care, deep environmental hygiene, and rapid repair solutions
              for modern residential, commercial, and industrial properties—protecting your
              high-value assets under one accountable roof.
            </p>

            {/* Core Pillar Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#071326] border border-slate-800 rounded-sm space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400">
                  <Shield className="w-4 h-4" />
                  <h3 className="text-sm font-semibold text-white">Preventive &amp; Technical Care</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Scheduled diagnostics for HVAC, RO systems, electrical panels, laundry
                  appliances, and IT workstations.
                </p>
              </div>
              <div className="p-4 bg-[#071326] border border-slate-800 rounded-sm space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400">
                  <Building className="w-4 h-4" />
                  <h3 className="text-sm font-semibold text-white">Residential to Industrial</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Scalable facility operations spanning housing societies, corporate offices, and
                  manufacturing plants.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
              >
                Schedule a Property Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Flexible Engagement Models: One-Time vs AMC */}
        <div className="mt-14 sm:mt-20 pt-12 sm:pt-16 border-t border-slate-800/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-blue-400">
                Flexible Engagement Models
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2">
                Tailored to Single Jobs &amp; Year-Round Operations
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-400 font-mono-tech">
              <Layers className="w-4 h-4 text-blue-400" />
              One-Time Dispatch &bull; Annual Maintenance Contracts
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-panel glass-panel-hover p-5 sm:p-7 lg:p-8 rounded-sm flex flex-col justify-between ${
                  idx === 1 ? 'border-blue-500/35' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-3 py-1 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-blue-300 bg-blue-500/12 border border-blue-400/25 rounded-sm">
                      {model.tag}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{model.scale}</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-white">{model.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{model.description}</p>
                  <ul className="space-y-2.5 pt-2">
                    {model.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Inquire About {idx === 0 ? 'One-Time Services' : 'AMC Proposals'}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
