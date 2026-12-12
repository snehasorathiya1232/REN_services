import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Clock,
  Layers,
  Receipt,
  ShieldCheck,
  UserCheck,
  Zap,
} from 'lucide-react';
import { WHY_CHOOSE_REN } from '../data/renData';

const WHY_ICONS = {
  UserCheck,
  Activity,
  Receipt,
  Clock,
  Layers,
  ShieldCheck,
};

export const WhyRenSection: React.FC = () => {
  return (
    <section
      id="why-ren"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#040B18] border-t border-slate-800/70 overflow-hidden"
    >
      <div className="absolute inset-0 arch-grid opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Why Choose REN + PDF Maintenance Impact Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
              Why Partner With REN
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
              Reliability Built on{' '}
              <span className="text-blue-400">Preventive Discipline.</span>
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Waiting for systems to fail costs more than structured upkeep. REN combines
              background-verified specialists, transparent menu pricing, and systematic
              preventive maintenance to protect your property and operational budget.
            </p>

            {/* Verified Maintenance Impact Insights directly from REN Profile PDF */}
            <div className="space-y-4 pt-2">
              <div className="glass-panel p-5 rounded-sm border-l-2 border-l-blue-500">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0 text-blue-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl sm:text-3xl font-bold font-mono-tech text-white">
                        50%
                      </span>
                      <span className="text-sm font-semibold text-blue-300">
                        Faster Equipment Degradation
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                      Neglected machinery degrades up to 50% faster, causing premature capital
                      replacement costs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-5 rounded-sm border-l-2 border-l-sky-400">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl sm:text-3xl font-bold font-mono-tech text-white">
                        30%
                      </span>
                      <span className="text-sm font-semibold text-sky-300">
                        Higher Power Consumption
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                      Clogged HVAC filters and scaled heating elements drive up electricity bills
                      by as much as 30%.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 6 Business Advantages Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
            {WHY_CHOOSE_REN.map((advantage, idx) => {
              const Icon = WHY_ICONS[advantage.iconName];
              return (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover p-5 sm:p-6 rounded-sm space-y-3 sm:space-y-3.5"
                >
                  <div className="w-10 h-10 rounded-sm bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{advantage.title}</h3>
                  <p className="text-sm text-slate-300/90 leading-relaxed">
                    {advantage.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
