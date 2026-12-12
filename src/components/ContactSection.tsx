import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  PhoneCall,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, PROPERTY_TYPES, SERVICES } from '../data/renData';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  selectedProperty: string;
  onPropertyChange: (propertyType: string) => void;
}

interface FormState {
  fullName: string;
  mobile: string;
  city: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  city?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  onServiceChange,
  selectedProperty,
  onPropertyChange,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    city: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [targetWhatsApp, setTargetWhatsApp] = useState<string>(COMPANY_INFO.phones[0].raw);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    if (!form.city.trim() || form.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city or location.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppInquiryUrl = (phoneRaw: string) => {
    const lines = [
      `*New Service Inquiry — ${COMPANY_INFO.brandName}*`,
      `Firm: ${COMPANY_INFO.firmName}`,
      ``,
      `*Name:* ${form.fullName.trim()}`,
      `*Mobile:* ${form.mobile.trim()}`,
      `*Service Required:* ${selectedService}`,
      `*Property Type:* ${selectedProperty}`,
      `*City / Location:* ${form.city.trim()}`,
      form.message.trim() ? `*Requirement Details:* ${form.message.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildWhatsAppInquiryUrl(targetWhatsApp);
    setGeneratedWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const quickWhatsAppUrl = `https://wa.me/${COMPANY_INFO.primaryWhatsApp}?text=${encodeURIComponent(
    `Hello ${COMPANY_INFO.brandName} (${COMPANY_INFO.firmName}),\nI would like to discuss facility management / maintenance services for my property.`
  )}`;

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#040B18] border-t border-slate-800/70 overflow-hidden"
    >
      <div
        className="absolute bottom-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Call, WhatsApp & Business Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-block text-xs font-mono-tech tracking-[0.25em] uppercase text-blue-400">
                Contact &amp; Inquiries
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
                Let&apos;s Take Care of{' '}
                <span className="text-blue-400">Your Property.</span>
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Reach out for immediate one-time service dispatch or request a tailored Annual
                Maintenance Contract (AMC) proposal for your building, office, or facility.
              </p>
            </div>

            {/* Official Business Entity Card */}
            <div className="glass-panel p-5 sm:p-6 rounded-sm space-y-5 border-l-2 border-l-blue-500">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-sm bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-slate-400">
                    Registered Firm &amp; Brand
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    Firm: {COMPANY_INFO.firmName}
                  </p>
                  <p className="text-sm text-blue-300 font-medium">
                    Brand: {COMPANY_INFO.brandName}
                  </p>
                </div>
              </div>

              {/* Official Contact Number */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-slate-400">
                  Direct Contact Number
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.tel}
                      className="flex items-center justify-between gap-3 px-4 py-3 bg-[#071326] hover:bg-blue-600/15 border border-slate-700/70 hover:border-blue-400/50 rounded-sm transition-all group"
                    >
                      <span className="flex items-center gap-3">
                        <PhoneCall className="w-4 h-4 text-blue-400" />
                        <span className="font-mono-tech text-sm sm:text-base font-semibold text-white">
                          {phone.display}
                        </span>
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 group-hover:text-blue-300">
                        Call Now
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick WhatsApp Action */}
              <div className="pt-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine-sweep w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 rounded-sm shadow-[0_10px_28px_rgba(16,185,129,0.22)] transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat Directly on WhatsApp
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated WhatsApp Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel p-5 sm:p-8 lg:p-10 rounded-sm space-y-5 sm:space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white">Request Service or AMC Quote</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Submit your requirements to send a formatted inquiry directly via WhatsApp.
                  </p>
                </div>
                <span className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-blue-400">
                  Direct Dispatch
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Full Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 bg-[#040B18]/80 border rounded-sm text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      errors.fullName ? 'border-rose-500' : 'border-slate-700/80'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-400" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label htmlFor="mobile" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Mobile Number <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => {
                      setForm({ ...form, mobile: e.target.value });
                      if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                    }}
                    placeholder="Enter your mobile number"
                    className={`w-full px-4 py-3 bg-[#040B18]/80 border rounded-sm text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      errors.mobile ? 'border-rose-500' : 'border-slate-700/80'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="text-xs text-rose-400" role="alert">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div className="space-y-1.5">
                  <label htmlFor="service" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Service Required <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="service"
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#040B18] border border-slate-700/80 rounded-sm text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Multiple Services / Custom AMC">
                      Multiple Services / Custom AMC
                    </option>
                  </select>
                </div>

                {/* Property Type */}
                <div className="space-y-1.5">
                  <label htmlFor="propertyType" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Property Type <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="propertyType"
                    value={selectedProperty}
                    onChange={(e) => onPropertyChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#040B18] border border-slate-700/80 rounded-sm text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* City / Location */}
              <div className="space-y-1.5">
                <label htmlFor="city" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  City / Location <span className="text-blue-400">*</span>
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => {
                    setForm({ ...form, city: e.target.value });
                    if (errors.city) setErrors({ ...errors, city: undefined });
                  }}
                  placeholder="Area, city or industrial zone"
                  className={`w-full px-4 py-3 bg-[#040B18]/80 border rounded-sm text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                    errors.city ? 'border-rose-500' : 'border-slate-700/80'
                  }`}
                />
                {errors.city && (
                  <p className="text-xs text-rose-400" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Message &amp; Requirement Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share unit count, approximate area, preferred schedule, or whether you need a One-Time visit or AMC proposal..."
                  className="w-full px-4 py-3 bg-[#040B18]/80 border border-slate-700/80 rounded-sm text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Select Recipient WhatsApp Desk */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-400">Send inquiry via WhatsApp to:</span>
                <div className="flex flex-wrap gap-2">
                  {COMPANY_INFO.phones.map((phone) => (
                    <button
                      key={phone.raw}
                      type="button"
                      onClick={() => setTargetWhatsApp(phone.raw)}
                      className={`px-3 py-1.5 text-xs font-mono-tech rounded-sm border transition-colors cursor-pointer ${
                        targetWhatsApp === phone.raw
                          ? 'bg-blue-600/20 border-blue-400 text-blue-200'
                          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      {phone.display}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="shine-sweep w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 border border-blue-400/50 rounded-sm shadow-[0_12px_32px_rgba(37,99,235,0.35)] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Inquiry via WhatsApp
              </button>

              {generatedWhatsAppUrl && (
                <div
                  className="p-4 bg-emerald-500/10 border border-emerald-400/30 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  role="status"
                >
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Your inquiry message is prepared. If WhatsApp did not open automatically, click
                      the button to launch it now.
                    </span>
                  </div>
                  <a
                    href={generatedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-sm shrink-0"
                  >
                    Open WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
