import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyRenSection } from './components/WhyRenSection';
import { PROPERTY_TYPES, SERVICES, type ServiceCategory } from './data/renData';

export function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [selectedProperty, setSelectedProperty] = useState<string>(PROPERTY_TYPES[0]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestServiceQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleSelectIndustry = (industryTitle: string) => {
    const matched = PROPERTY_TYPES.find((p) =>
      p.toLowerCase().includes(industryTitle.split(' ')[0].toLowerCase())
    );
    if (matched) setSelectedProperty(matched);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#040B18] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSelectCategory={setActiveCategory} />
        <ServicesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onRequestServiceQuote={handleRequestServiceQuote}
        />
        <AboutSection />
        <IndustriesSection onSelectIndustry={handleSelectIndustry} />
        <WhyRenSection />
        <ProcessSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          selectedProperty={selectedProperty}
          onPropertyChange={setSelectedProperty}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
