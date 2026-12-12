export type ServiceCategory =
  | 'all'
  | 'electromechanical'
  | 'hygiene'
  | 'property';

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  fullScope: string;
  highlights: string[];
  image: string;
  iconName:
    | 'Wind'
    | 'Droplets'
    | 'WashingMachine'
    | 'Cpu'
    | 'Sparkles'
    | 'Armchair'
    | 'Zap'
    | 'Wrench'
    | 'ShieldAlert'
    | 'Trees'
    | 'CarFront'
    | 'Building2'
    | 'FileCheck2'
    | 'Car'
    | 'Truck';
}

export const COMPANY_INFO = {
  brandName: 'REN Service Company',
  firmName: 'Rudra Enterprise',
  tagline: 'Complete Facility Management. One Trusted Partner.',
  eyebrow: 'FACILITY MANAGEMENT • MAINTENANCE • PROPERTY CARE',
  phones: [
    { display: '+91 99988 85944', raw: '919998885944', tel: 'tel:+919998885944' },
  ],
  primaryWhatsApp: '919998885944',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'hvac-ac',
    title: 'HVAC & Air Conditioning',
    shortTitle: 'HVAC & AC Systems',
    category: 'electromechanical',
    categoryLabel: 'Electromechanical & Technical',
    description:
      'Wet cleaning, chemical coil washing, refrigerant gas charging, preventive seasonal servicing, and structural or component repairs.',
    fullScope:
      'Comprehensive cooling performance care designed to maintain pathogen-free airflow, restore compressor efficiency, and reduce electricity consumption caused by clogged filters and dirty coils.',
    highlights: [
      'High-pressure wet cleaning & chemical coil washing',
      'Precision refrigerant gas charging & leak checks',
      'Preventive seasonal servicing for split, cassette & commercial HVAC',
      'Structural mounting, drainage & component repairs',
    ],
    image: '/images/service-hvac.jpg',
    iconName: 'Wind',
  },
  {
    id: 'water-ro',
    title: 'Water Purification (RO)',
    shortTitle: 'Water Purification (RO)',
    category: 'electromechanical',
    categoryLabel: 'Electromechanical & Technical',
    description:
      'Multi-stage filter replacement, membrane sanitation, pump diagnostics, and Total Dissolved Solids (TDS) balancing for safe drinking water.',
    fullScope:
      'Calibrated domestic and commercial water purification servicing to eliminate biological contamination risks and ensure consistent water purity across homes, offices, and industrial floors.',
    highlights: [
      'Multi-stage sediment, carbon & post-filter replacement',
      'RO membrane sanitation & pressure pump diagnostics',
      'Precision TDS testing & mineral balancing',
      'Scheduled cartridge & preventive hygiene checkups',
    ],
    image: '/images/service-ro.jpg',
    iconName: 'Droplets',
  },
  {
    id: 'laundry-appliances',
    title: 'Laundry Electronics & Washing Machine Services',
    shortTitle: 'Laundry & Appliances',
    category: 'electromechanical',
    categoryLabel: 'Electromechanical & Technical',
    description:
      'Washing machine drum descaling, mechanical calibration, electrical diagnostics, and multi-brand domestic or commercial appliance repair.',
    fullScope:
      'Preventive descaling and specialist electronic troubleshooting to remove mineral buildup on heating elements, prevent premature mechanical wear, and extend appliance life.',
    highlights: [
      'Deep drum descaling & heating element protection',
      'Spin balancing & mechanical calibration',
      'PCB, motor & electrical fault diagnostics',
      'Multi-brand domestic & commercial appliance repair',
    ],
    image: '/images/service-laundry.jpg',
    iconName: 'WashingMachine',
  },
  {
    id: 'it-infrastructure',
    title: 'IT Infrastructure & Computer Maintenance',
    shortTitle: 'IT & Computer Care',
    category: 'electromechanical',
    categoryLabel: 'Electromechanical & Technical',
    description:
      'Computer and laptop hardware diagnostics, internal dust extraction, thermal paste reapplication, and workstation preventive maintenance.',
    fullScope:
      'Precision thermal management and hardware care that prevents overheating, throttling, and unexpected workstation downtime across corporate offices and personal setups.',
    highlights: [
      'Laptop & desktop hardware-level diagnostics',
      'Internal cooling fan & chassis dust extraction',
      'High-conductivity thermal paste reapplication',
      'Preventive IT asset health checkups for offices',
    ],
    image: '/images/service-it.jpg',
    iconName: 'Cpu',
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning & Soft Furnishings',
    shortTitle: 'Deep Cleaning & Surfaces',
    category: 'hygiene',
    categoryLabel: 'Environmental Hygiene',
    description:
      'Full-premise home, office, and industrial deep cleaning; kitchen and bathroom sanitization; and architectural floor polishing.',
    fullScope:
      'Systematic, audit-ready environmental sanitization protecting interior surfaces, high-touch zones, kitchens, and washrooms with thorough mechanical and chemical cleaning.',
    highlights: [
      'Full-premise residential, office & industrial deep cleaning',
      'Intensive kitchen degreasing & bathroom sanitization',
      'Architectural marble, stone & floor polishing',
      'High-access window washing & common-area hygiene',
    ],
    image: '/images/service-cleaning.jpg',
    iconName: 'Sparkles',
  },
  {
    id: 'sofa-carpet',
    title: 'Sofa & Carpet Cleaning',
    shortTitle: 'Sofa & Carpet Care',
    category: 'hygiene',
    categoryLabel: 'Environmental Hygiene',
    description:
      'High-extraction sofa and upholstery cleaning paired with deep-pile carpet stain removal to preserve fabric and interior asset value.',
    fullScope:
      'Fabric-safe deep extraction treatments that remove embedded dust mites, allergens, and stubborn stains without damaging delicate upholstery or commercial carpeting.',
    highlights: [
      'High-extraction fabric & leatherette sofa cleaning',
      'Deep-pile carpet stain removal & odor neutralization',
      'Allergen, dust & micro-residue extraction',
      'Preserves executive lounge & residential upholstery finish',
    ],
    image: '/images/service-sofa.jpg',
    iconName: 'Armchair',
  },
  {
    id: 'electrical-services',
    title: 'Electrical Services',
    shortTitle: 'Electrical Systems',
    category: 'electromechanical',
    categoryLabel: 'Electromechanical & Technical',
    description:
      'Preventive electrical maintenance, fault troubleshooting, distribution panel checkups, and urgent breakdown repairs.',
    fullScope:
      'Reliable, safety-first electrical diagnostics and preventive inspections conducted by trained electromechanical technicians for residential, corporate, and factory environments.',
    highlights: [
      'Rapid fault troubleshooting & short-circuit resolution',
      'Switchgear, wiring & load safety checkups',
      'Lighting, socket, inverter & fixture installations',
      'Preventive inspections to safeguard facility uptime',
    ],
    image: '/images/service-electrical.jpg',
    iconName: 'Zap',
  },
  {
    id: 'plumbing-handyman',
    title: 'Plumbing & Handyman Services',
    shortTitle: 'Plumbing & Handyman',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Plumbing repairs, carpentry, general handyman tasks, common-area upkeep, high-access window washing, and waste management.',
    fullScope:
      'Dependable multi-trade civil and utility support covering everything from small urgent leak fixes to larger facility restoration and ongoing society upkeep.',
    highlights: [
      'Leak detection, pipework, valve & sanitary plumbing repairs',
      'Carpentry, door hardware, hinges & fixture maintenance',
      'High-access glass & exterior window washing',
      'Systematic waste management & civil handyman support',
    ],
    image: '/images/service-plumbing.jpg',
    iconName: 'Wrench',
  },
  {
    id: 'pest-control',
    title: 'Pest Control',
    shortTitle: 'Pest Control',
    category: 'hygiene',
    categoryLabel: 'Environmental Hygiene',
    description:
      'Targeted, safety-compliant pest eradication and preventive protection programs for residences, corporate offices, and manufacturing plants.',
    fullScope:
      'Discreet, compliance-aligned pest management protocols designed to protect occupant health, stored inventory, and audit readiness across sensitive zones.',
    highlights: [
      'Targeted eradication for cockroaches, termites, rodents & insects',
      'Safety-compliant treatments suitable for homes & offices',
      'Preventive perimeter barriers for manufacturing & storage plants',
      'Scheduled recurring protection under AMC plans',
    ],
    image: '/images/service-pest.jpg',
    iconName: 'ShieldAlert',
  },
  {
    id: 'landscape-lawn',
    title: 'Landscape & Lawn Management',
    shortTitle: 'Landscape & Lawn Care',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Lawn management, grass trimming, weed eradication, soil fertilization, and seasonal grounds upkeep for estates, offices, and societies.',
    fullScope:
      'Structured exterior grounds maintenance that keeps residential complexes, corporate campuses, and industrial perimeters pristine and welcoming year-round.',
    highlights: [
      'Precision lawn mowing, grass trimming & edging',
      'Targeted weed eradication & garden bed clearing',
      'Soil fertilization & plant nutrition scheduling',
      'Seasonal grounds upkeep & green-zone cleaning',
    ],
    image: '/images/service-landscape.jpg',
    iconName: 'Trees',
  },
  {
    id: 'fleet-management',
    title: 'Fleet Management & Vehicle Care',
    shortTitle: 'Fleet & Vehicle Care',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Scheduled fleet pressure washing, thorough interior detailing, and exterior paint protection for corporate and personal vehicles.',
    fullScope:
      'Consistent on-site or scheduled vehicle appearance care ensuring executive fleets, delivery vehicles, and residential cars retain showroom-grade finish.',
    highlights: [
      'Scheduled high-pressure exterior washing',
      'Deep cabin vacuuming & interior detailing',
      'Protective polish & paint surface preservation',
      'Dedicated upkeep plans for multi-vehicle corporate fleets',
    ],
    image: '/images/service-fleet.jpg',
    iconName: 'CarFront',
  },
  {
    id: 'facility-management',
    title: 'Facility Management',
    shortTitle: 'Facility Management',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'End-to-end property operations consolidating electromechanical maintenance, environmental hygiene, and infrastructure care under one partner.',
    fullScope:
      'Single-point accountability for residential societies, corporate offices, and industrial facilities—eliminating fragmented multi-vendor coordination.',
    highlights: [
      'Unified coordination of electromechanical, IT & hygiene teams',
      'Common-area sanitization, waste handling & site upkeep',
      'Audit-ready operational documentation & supervision',
      'Scalable support from single-site offices to large complexes',
    ],
    image: '/images/service-facility.jpg',
    iconName: 'Building2',
  },
  {
    id: 'amc',
    title: 'Annual Maintenance Contracts (AMC)',
    shortTitle: 'Annual Maintenance (AMC)',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Structured preventive maintenance programs featuring scheduled predictive checkups, priority emergency response, and cost-capped repairs.',
    fullScope:
      'Proactive annual contracts built to eliminate surprise equipment breakdowns, cut excessive power bills, and provide predictable maintenance budgeting.',
    highlights: [
      'Scheduled predictive checkups across HVAC, RO, electrical & IT',
      'Priority emergency technician dispatch within defined timelines',
      'Single-point vendor management with dedicated supervision',
      'Cost-capped repairs & transparent standardized pricing',
    ],
    image: '/images/service-amc.jpg',
    iconName: 'FileCheck2',
  },
  {
    id: 'car-washing-contract',
    title: 'Car Washing Contract',
    shortTitle: 'Car Washing Contract',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Recurring daily, weekly, or monthly car washing contracts for residential societies, corporate parking bays, and commercial fleets.',
    fullScope:
      'Dedicated doorstep and bay-side vehicle cleaning contracts combining pressure washing, exterior foam care, and interior vacuuming on a reliable fixed schedule.',
    highlights: [
      'Scheduled daily, alternate-day & weekly car washing plans',
      'Water-efficient high-pressure rinsing & microfiber drying',
      'Interior vacuuming, dashboard wipe-down & glass cleaning',
      'Contract packages for housing societies & office parking',
    ],
    image: '/images/service-carwash.jpg',
    iconName: 'Car',
  },
  {
    id: 'loading-unloading',
    title: 'Loading & Unloading',
    shortTitle: 'Loading & Unloading',
    category: 'property',
    categoryLabel: 'Property & Infrastructure',
    description:
      'Trained manpower and supervised handling for safe loading, unloading, shifting, and placement of commercial goods, equipment, and material.',
    fullScope:
      'Systematic material handling support for warehouses, factories, corporate relocations, and residential shifting—ensuring damage-free movement and timely dispatch.',
    highlights: [
      'Supervised truck, container & warehouse loading/unloading',
      'Safe handling of industrial material, cartons & appliances',
      'On-demand shift teams & recurring contract manpower',
      'Organized staging, stacking & site-to-site shifting support',
    ],
    image: '/images/service-loading.jpg',
    iconName: 'Truck',
  },
];

export const PROPERTY_TYPES = [
  'Residential Home / Apartment',
  'Housing Society',
  'Commercial / Corporate Office',
  'Factory / Industrial Facility',
  'Other Property',
];

export const INDUSTRIES = [
  {
    id: 'residential',
    title: 'Residential & Housing Societies',
    subtitle: 'Homes, Villas & Gated Communities',
    summary:
      'Safeguards family health through pathogen-free air and calibrated water systems, reduces monthly electricity bills, and protects household appliances and common society infrastructure from premature wear.',
    highlights: [
      'Pathogen-free AC & balanced RO drinking water',
      'Lower utility bills via clean filters & descaled elements',
      'Common-area sanitization, pest control & society lawn care',
    ],
    image: '/images/industry-residential.jpg',
  },
  {
    id: 'commercial',
    title: 'Commercial & Corporate Offices',
    subtitle: 'Business Parks, Workspaces & Retail',
    summary:
      'Maintains clean, hygienic workspaces that reduce employee sick leave, preserves interior furnishings and IT assets, and upholds a polished corporate brand image.',
    highlights: [
      'Upholstery, carpet & architectural floor preservation',
      'Preventive IT hardware & cooling maintenance',
      'Zero-disruption scheduled hygiene & electrical care',
    ],
    image: '/images/industry-commercial.jpg',
  },
  {
    id: 'industrial',
    title: 'Factories & Industrial Facilities',
    subtitle: 'Manufacturing Plants & Warehouses',
    summary:
      'Consolidates multiple maintenance vendors into a single accountable partner, keeps electromechanical systems and shop floors audit-ready, and supports high-volume operational demands.',
    highlights: [
      'Single-point vendor consolidation under Rudra Enterprise',
      'Audit-ready shop floor hygiene & safety compliance',
      'Preventive electromechanical & fleet maintenance',
    ],
    image: '/images/industry-industrial.jpg',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    tag: 'Flexible Dispatch',
    title: 'One-Time & On-Demand Services',
    scale: 'Small to Large Scale',
    description:
      'Immediate, transparent dispatch for single-appliance servicing, urgent electrical or mechanical breakdowns, intensive deep-cleaning drives, pest control, and large-scale facility restoration or civil handyman projects.',
    bullets: [
      'Single-unit AC, RO, washing machine or laptop repair',
      'Intensive move-in, post-renovation or seasonal deep cleaning',
      'Standardized menu pricing with zero hidden fees',
    ],
  },
  {
    tag: 'Comprehensive Care',
    title: 'Annual Maintenance Contracts (AMC)',
    scale: 'Residential, Commercial & Industrial',
    description:
      'Structured preventive maintenance programs featuring scheduled predictive checkups, priority emergency response within defined timelines, single-point vendor management, and cost-capped repairs to prevent unexpected downtime.',
    bullets: [
      'Scheduled predictive checkups before failures occur',
      'Priority emergency response & dedicated quality supervision',
      'Single-point billing & predictable annual maintenance costs',
    ],
  },
];

export const WHY_CHOOSE_REN = [
  {
    title: 'Background-Verified Technicians',
    description:
      'Trained, background-verified specialists skilled in electromechanical systems, cleaning protocols, and workplace safety.',
    iconName: 'UserCheck' as const,
  },
  {
    title: 'Preventive Maintenance Solutions',
    description:
      'Systematic checkups protect capital equipment from premature degradation and prevent energy waste across cooling and heating systems.',
    iconName: 'Activity' as const,
  },
  {
    title: 'Transparent Pricing',
    description:
      'Clear, itemized quotations and standardized menu pricing with zero hidden handling or surprise service fees.',
    iconName: 'Receipt' as const,
  },
  {
    title: 'Reliable Service Response',
    description:
      'Prompt dispatch for urgent breakdowns backed by defined response timelines for AMC partners.',
    iconName: 'Clock' as const,
  },
  {
    title: 'Complete Care Under One Roof',
    description:
      'Consolidate HVAC, RO, electrical, IT, deep cleaning, pest control, landscaping, and handyman teams into one accountable partner.',
    iconName: 'Layers' as const,
  },
  {
    title: 'One-Time & AMC Flexibility',
    description:
      'Engage us for a single targeted service call or lock in year-round predictive protection with a customized AMC plan.',
    iconName: 'ShieldCheck' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'CONSULT',
    subtitle: 'Share Your Requirements',
    description:
      'Share your property type, one-time job requirements, or ongoing facility maintenance goals with our team.',
  },
  {
    step: '02',
    title: 'CUSTOMIZE',
    subtitle: 'Tailored Proposal & Pricing',
    description:
      'Receive a clear, itemized quotation for one-time work or a tailored AMC proposal aligned with your schedule and budget.',
  },
  {
    step: '03',
    title: 'DEPLOY',
    subtitle: 'Supervised Execution',
    description:
      'Our technicians execute the work on schedule with dedicated quality supervision and ongoing reliability.',
  },
];
