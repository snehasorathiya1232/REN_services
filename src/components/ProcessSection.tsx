import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, FileSpreadsheet, MessageSquareText } from 'lucide-react';
import { PROCESS_STEPS } from '../data/renData';

const STEP_ICONS = [MessageSquareText, FileSpreadsheet, ClipboardCheck];

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#071326] border-t border-slate-800/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16"
        >
          <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
            Three-Step Onboarding
          </span>
          <h2 className="text-[1.85rem] sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Simple. Reliable.{' '}
            <span className="text-blue-400">Professional.</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
            From your initial requirement to supervised on-site execution, our onboarding process
            is built for clarity and speed.
          </p>
        </motion.div>

        {/* Timeline: Vertical on mobile, Horizontal on lg+ */}
        <div className="relative">
          {/* Desktop Horizontal Connector Track */}
          <div
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-blue-500/20 via-blue-400/60 to-blue-500/20"
            aria-hidden="true"
          />

          {/* Mobile Vertical Connector Track */}
          <div
            className="lg:hidden absolute top-10 bottom-10 left-6 w-[1px] bg-gradient-to-b from-blue-500/40 via-blue-400/40 to-transparent"
            aria-hidden="true"
          />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6 relative z-10">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative pl-16 lg:pl-0 flex flex-col lg:items-center lg:text-center"
                >
                  {/* Step Badge Node */}
                  <div className="absolute left-0 top-0 lg:static w-12 h-12 lg:w-[88px] lg:h-[88px] rounded-sm bg-[#040B18] border border-blue-400/40 shadow-[0_0_28px_rgba(37,99,235,0.2)] flex items-center justify-center mb-0 lg:mb-6">
                    <div className="flex flex-col items-center">
                      <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-blue-400" />
                      <span className="hidden lg:block text-[10px] font-mono-tech text-slate-400 mt-1">
                        STEP {item.step}
                      </span>
                    </div>
                  </div>

                  {/* Step Card */}
                  <div className="glass-panel glass-panel-hover p-5 sm:p-7 rounded-sm w-full h-full flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center lg:justify-center gap-2.5 mb-2">
                        <span className="text-xs font-mono-tech font-semibold text-blue-400 tracking-[0.2em]">
                          {item.step} &ndash; {item.title}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{item.subtitle}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
