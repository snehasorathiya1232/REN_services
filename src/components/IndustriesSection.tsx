import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/renData';

interface IndustriesSectionProps {
  onSelectIndustry: (industryTitle: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onSelectIndustry }) => {
  return (
    <section
      id="industries"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#071326] border-t border-slate-800/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl space-y-3 sm:space-y-4 mb-10 sm:mb-14"
        >
          <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
            Sectors We Serve
          </span>
          <h2 className="text-[1.85rem] sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Engineered for Every{' '}
            <span className="text-blue-400">Property Sector.</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
            Delivering measurable operational continuity, environmental hygiene, and asset
            preservation across residential, corporate, and industrial environments.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {INDUSTRIES.map((sector, idx) => (
            <motion.article
              key={sector.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative rounded-sm overflow-hidden border border-slate-700/60 hover:border-blue-400/50 bg-[#040B18] flex flex-col justify-between min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] shadow-2xl transition-colors duration-300"
            >
              {/* Full-Height Photographic Background */}
              <div className="absolute inset-0">
                <img
                  src={sector.image}
                  alt={sector.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-70 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040B18] via-[#040B18]/82 to-[#040B18]/30" />
              </div>

              {/* Top Index */}
              <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between">
                <span className="px-3 py-1 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-blue-200 bg-[#040B18]/75 border border-blue-400/30 backdrop-blur-md rounded-sm">
                  0{idx + 1} &bull; Sector
                </span>
                <button
                  type="button"
                  onClick={() => onSelectIndustry(sector.title)}
                  aria-label={`Request proposal for ${sector.title}`}
                  className="w-10 h-10 rounded-sm bg-[#040B18]/75 border border-slate-600/60 flex items-center justify-center text-slate-200 group-hover:bg-blue-600 group-hover:border-blue-400 group-hover:text-white transition-all cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Overlay Content */}
              <div className="relative z-10 p-5 sm:p-7 pt-10 sm:pt-24 space-y-3.5 sm:space-y-4">
                <div>
                  <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-blue-400 mb-1.5">
                    {sector.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold text-white leading-snug">{sector.title}</h3>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{sector.summary}</p>

                <ul className="space-y-2 pt-3 border-t border-slate-700/60">
                  {sector.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectIndustry(sector.title)}
                  className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                >
                  Discuss Sector Plan
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
