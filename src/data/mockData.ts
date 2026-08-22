import { Customer, JobCard, InventoryItem, ServiceItem, Technician, Invoice, AppUser } from '../types';

export const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'tech-1',
    name: 'Marcus Vance',
    role: 'PPF Specialist',
    pin: '1234',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 234-5678',
    color: '#3B82F6',
    activeJobsCount: 2,
    completedJobsMonth: 28,
    efficiencyRating: 97
  },
  {
    id: 'tech-2',
    name: 'Tariq Al-Mansoor',
    role: 'Master Detailer',
    pin: '5555',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 345-6789',
    color: '#10B981',
    activeJobsCount: 3,
    completedJobsMonth: 34,
    efficiencyRating: 99
  },
  {
    id: 'tech-3',
    name: 'Leo Santos',
    role: 'Paint Correction Tech',
    pin: '7890',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 456-7890',
    color: '#F59E0B',
    activeJobsCount: 1,
    completedJobsMonth: 24,
    efficiencyRating: 94
  },
  {
    id: 'tech-4',
    name: 'Jin Woo Park',
    role: 'Intake & Wash Specialist',
    pin: '9999',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 567-8901',
    color: '#8B5CF6',
    activeJobsCount: 2,
    completedJobsMonth: 41,
    efficiencyRating: 96
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    name: 'Diamond 5-Year Graphene Ceramic Coating',
    category: 'Ceramic Coating',
    description: '10H hardness dual-layer graphene coating on body, wheels, trim & glass. 5-year certified hydrophobic warranty.',
    basePrice: 1450,
    durationMinutes: 360,
    popular: true,
    inventoryDeductions: [
      { inventoryItemId: 'inv-1', quantity: 1 },
      { inventoryItemId: 'inv-3', quantity: 2 }
    ]
  },
  {
    id: 'srv-2',
    name: 'Full Front Clip XPEL Ultimate Plus PPF',
    category: 'Paint Protection Film (PPF)',
    description: 'Full hood, fenders, front bumper, headlights, and side mirrors with self-healing 8mil polyurethane film.',
    basePrice: 2100,
    durationMinutes: 480,
    popular: true,
    inventoryDeductions: [
      { inventoryItemId: 'inv-5', quantity: 1 }
    ]
  },
  {
    id: 'srv-3',
    name: 'Full Body Stealth / Matte PPF Wrap',
    category: 'Paint Protection Film (PPF)',
    description: 'Complete bumper-to-bumper satin transformation with custom precision plotter edge wrapping.',
    basePrice: 5800,
    durationMinutes: 1440,
    inventoryDeductions: [
      { inventoryItemId: 'inv-5', quantity: 3 }
    ]
  },
  {
    id: 'srv-4',
    name: 'Stage 3 Multi-Cut Paint Correction (Mirror Finish)',
    category: 'Paint Correction',
    description: 'Compound heavy cutting, mid-polish refining, and jewelling ultra-finish to eradicate 90-95% of swirls and orange peel.',
    basePrice: 850,
    durationMinutes: 420,
    popular: true,
    inventoryDeductions: [
      { inventoryItemId: 'inv-2', quantity: 1 },
      { inventoryItemId: 'inv-4', quantity: 4 }
    ]
  },
  {
    id: 'srv-5',
    name: 'Stage 2 Paint Correction & Gloss Enhancement',
    category: 'Paint Correction',
    description: 'Two-step compound and polish removing 75-80% defects with deep wet-look reflective shine.',
    basePrice: 550,
    durationMinutes: 240
  },
  {
    id: 'srv-6',
    name: 'Executive Interior Spa & Steam Antimicrobial',
    category: 'Interior Detailing',
    description: 'Full leather deep extraction, steam sanitized vents, carpet shampoo, alcantara conditioner & ozone air purification.',
    basePrice: 420,
    durationMinutes: 180,
    popular: true,
    inventoryDeductions: [
      { inventoryItemId: 'inv-6', quantity: 1 }
    ]
  },
  {
    id: 'srv-7',
    name: 'Ceramic IR Nano-Tint (All Glass + Sunroof)',
    category: 'Window Tinting',
    description: '99% UV rejection and 88% Infrared heat rejection with crystal optical clarity.',
    basePrice: 650,
    durationMinutes: 150
  },
  {
    id: 'srv-8',
    name: 'Wheels-Off Caliper Ceramic & Undercarriage Decon',
    category: 'Ceramic Coating',
    description: 'Wheels dismounted, iron decontaminated, inner barrels polished & high-temperature caliper ceramic coating.',
    basePrice: 380,
    durationMinutes: 120
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    sku: 'CC-GRAPH-50ML',
    name: 'Apex 10H Graphene Ceramic Matrix (50ml)',
    category: 'Ceramic Coating',
    unit: 'bottles',
    currentStock: 4,
    minThreshold: 6, // Low stock!
    costPerUnit: 110,
    location: 'Aero Vault Cabinet #1',
    supplier: 'Apex Chemical Labs Inc.',
    lastRestocked: '2026-07-28'
  },
  {
    id: 'inv-2',
    sku: 'CMP-CUT-1000ML',
    name: 'Koch Chemie Heavy Cut H9.02 (1000ml)',
    category: 'Polishing Compound',
    unit: 'bottles',
    currentStock: 14,
    minThreshold: 5,
    costPerUnit: 48,
    location: 'Polish Bay Rack B',
    supplier: 'Koch-Chemie GmbH',
    lastRestocked: '2026-08-10'
  },
  {
    id: 'inv-3',
    sku: 'CC-GLAS-30ML',
    name: 'Gtechniq G1 ClearVision Smart Glass (30ml)',
    category: 'Ceramic Coating',
    unit: 'bottles',
    currentStock: 8,
    minThreshold: 4,
    costPerUnit: 32,
    location: 'Aero Vault Cabinet #2',
    supplier: 'Gtechniq North America',
    lastRestocked: '2026-08-01'
  },
  {
    id: 'inv-4',
    sku: 'PAD-RUP-YELLOW',
    name: 'Rupes D-A Fine Yellow Foam Polishing Pad 150mm',
    category: 'Pads & Discs',
    unit: 'pads',
    currentStock: 3,
    minThreshold: 10, // Low stock!
    costPerUnit: 14,
    location: 'Pad Drawer 3',
    supplier: 'Rupes SpA',
    lastRestocked: '2026-07-15'
  },
  {
    id: 'inv-5',
    sku: 'PPF-XPEL-60IN',
    name: 'XPEL Ultimate Plus 8mil Gloss Film (60in x 50ft Roll)',
    category: 'PPF Roll',
    unit: 'rolls',
    currentStock: 2,
    minThreshold: 3, // Low stock!
    costPerUnit: 890,
    location: 'Plotter Bay Room 1',
    supplier: 'XPEL Technologies Corp.',
    lastRestocked: '2026-08-05'
  },
  {
    id: 'inv-6',
    sku: 'CHM-LEATH-GUARD',
    name: 'Colourlock Leather Shield & Nourishing Cream (1L)',
    category: 'Interior Care',
    unit: 'bottles',
    currentStock: 9,
    minThreshold: 4,
    costPerUnit: 38,
    location: 'Interior Detailing Station',
    supplier: 'Colourlock Leather Care',
    lastRestocked: '2026-08-12'
  },
  {
    id: 'inv-7',
    sku: 'CHM-IRON-DECON',
    name: 'CarPro IronX pH Balanced Decontamination Spray (4L)',
    category: 'Chemical & Decon',
    unit: 'bottles',
    currentStock: 7,
    minThreshold: 3,
    costPerUnit: 75,
    location: 'Wash Bay Chemical Bar',
    supplier: 'CarPro Trading',
    lastRestocked: '2026-08-14'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Sheikh Khalid Al-Faisal',
    phone: '+971 50 123 4567',
    email: 'khalid.faisal@heritageholdings.ae',
    address: 'Palm Jumeirah Villa 42, Dubai, UAE',
    vipTier: 'Platinum Enthusiast',
    totalVisits: 14,
    totalSpent: 42800,
    notes: 'Prefers non-scented interior conditioner. Always requests photos sent directly via WhatsApp.',
    createdAt: '2024-03-12',
    vehicles: [
      {
        id: 'veh-1',
        plateNumber: 'DXB - R 99',
        make: 'Porsche',
        model: '911 GT3 RS (992)',
        year: 2024,
        color: 'Python Green / Carbon',
        segment: 'Exotic / Supercar',
        vinChassis: 'WP0AF2A97RS198234',
        istimaraExpiryDate: '2026-09-15', // Near expiry alert!
        lastServiceDate: '2026-08-20'
      },
      {
        id: 'veh-2',
        plateNumber: 'DXB - K 777',
        make: 'Mercedes-AMG',
        model: 'G63 Brabus 800 Widestar',
        year: 2025,
        color: 'Satin Magno Night Black',
        segment: 'SUV',
        vinChassis: 'W1N4633461X891024',
        istimaraExpiryDate: '2027-04-10',
        lastServiceDate: '2026-06-18'
      }
    ]
  },
  {
    id: 'cust-2',
    name: 'Eleanor Sterling',
    phone: '+1 (415) 890-3421',
    email: 'eleanor.sterling@apexventures.io',
    address: '880 Pacific Heights Blvd, San Francisco, CA',
    vipTier: 'Gold VIP',
    totalVisits: 6,
    totalSpent: 16500,
    notes: 'Sensitive to rim curb rash checks. Always needs early 9am morning delivery.',
    createdAt: '2025-01-20',
    vehicles: [
      {
        id: 'veh-3',
        plateNumber: 'CAL - 7EXOTIC',
        make: 'Ferrari',
        model: '296 GTB Assetto Fiorano',
        year: 2024,
        color: 'Rosso Corsa',
        segment: 'Exotic / Supercar',
        vinChassis: 'ZFF98NMA5P0298102',
        istimaraExpiryDate: '2026-08-29', // Imminent expiry in days!
        lastServiceDate: '2026-08-19'
      }
    ]
  },
  {
    id: 'cust-3',
    name: 'Dr. Zayd Al-Husseini',
    phone: '+966 55 987 6543',
    email: 'dr.zayd@medcarecenter.com',
    address: 'Al-Malqa District, Riyadh, KSA',
    vipTier: 'Silver VIP',
    totalVisits: 4,
    totalSpent: 9200,
    notes: 'Wants double coat on front bumper due to desert highway sandblast protection.',
    createdAt: '2025-06-05',
    vehicles: [
      {
        id: 'veh-4',
        plateNumber: 'KSA - 4422 DHR',
        make: 'BMW',
        model: 'M3 Competition xDrive (G80)',
        year: 2023,
        color: 'Isle of Man Green Metallic',
        segment: 'Sedan',
        vinChassis: 'WBA43AZ01PFP34902',
        istimaraExpiryDate: '2027-01-14',
        lastServiceDate: '2026-07-22'
      }
    ]
  },
  {
    id: 'cust-4',
    name: 'Marcus Brody',
    phone: '+1 (310) 555-0199',
    email: 'mbrody@brodydesign.com',
    address: '1440 Ocean Ave, Santa Monica, CA',
    vipTier: 'Standard',
    totalVisits: 2,
    totalSpent: 3100,
    notes: 'Owner of matte-wrapped vehicles. Always request matte specific soaps and detailers.',
    createdAt: '2026-02-14',
    vehicles: [
      {
        id: 'veh-5',
        plateNumber: 'CAL - PLAIDS9',
        make: 'Tesla',
        model: 'Model S Plaid (Track Pack)',
        year: 2023,
        color: 'Solid Black (Stealth Wrapped)',
        segment: 'Sedan',
        vinChassis: '5YJSA1E28PF492810',
        istimaraExpiryDate: '2026-11-20',
        lastServiceDate: '2026-08-15'
      }
    ]
  }
];

export const INITIAL_JOB_CARDS: JobCard[] = [
  {
    id: 'job-1',
    jobCode: 'JOB-2026-0842',
    customerId: 'cust-1',
    customerName: 'Sheikh Khalid Al-Faisal',
    customerPhone: '+971 50 123 4567',
    customerEmail: 'khalid.faisal@heritageholdings.ae',
    vehicleId: 'veh-1',
    vehiclePlate: 'DXB - R 99',
    vehicleMake: 'Porsche',
    vehicleModel: '911 GT3 RS (992)',
    vehicleYear: 2024,
    vehicleColor: 'Python Green / Carbon',
    vehicleSegment: 'Exotic / Supercar',
    status: 'coating_ppf',
    priority: 'vip_express',
    bayNumber: 'Bay 1 - Clean Room',
    assignedTechnicianIds: ['tech-1', 'tech-2'],
    assignedTechnicianNames: ['Marcus Vance', 'Tariq Al-Mansoor'],
    inventoryCheck: {
      fuelLevel: 65,
      odometerReading: 3420,
      spareWheel: false,
      toolKitJack: true,
      floorMats: true,
      fragranceClip: false,
      dashcamInstalled: true,
      personalBelongingsRemoved: true,
      keyCount: 2,
      notes: 'Customer provided factory wheel lock key in center console.'
    },
    damageMarkers: [
      {
        id: 'dmg-1',
        x: 28,
        y: 42,
        view: 'exterior_top',
        type: 'Paint Chip',
        severity: 'minor',
        notes: 'Small 2mm stone chip on carbon front splitter edge.',
        createdAt: '2026-08-20T09:30:00Z'
      },
      {
        id: 'dmg-2',
        x: 75,
        y: 35,
        view: 'exterior_side_left',
        type: 'Swirl / Hologram',
        severity: 'moderate',
        notes: 'Track day rubber marks along lower quarter panel.',
        createdAt: '2026-08-20T09:32:00Z'
      }
    ],
    photos: [
      {
        id: 'p-1',
        zone: 'Front Bonnet & Carbon Wing',
        stage: 'before',
        url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80',
        caption: 'Pre-intake paint thickness readings (average 115 microns)',
        timestamp: '2026-08-20T09:40:00Z',
        uploadedBy: 'Tariq Al-Mansoor'
      },
      {
        id: 'p-2',
        zone: 'Left Flank / Rear Arch',
        stage: 'in_progress',
        url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
        caption: 'Applying XPEL Ultimate Plus self-healing film under 5000K inspection lights',
        timestamp: '2026-08-21T11:15:00Z',
        uploadedBy: 'Marcus Vance'
      }
    ],
    checklist: [
      {
        id: 'chk-1',
        title: 'pH Neutral Iron Decon & Citrus Pre-Wash',
        category: 'Wash & Prep',
        isCompleted: true,
        completedBy: 'Jin Woo Park',
        completedAt: '2026-08-20T10:15:00Z'
      },
      {
        id: 'chk-2',
        title: 'Ultra-Fine Clay Bar Treatment & Paint Thickness Gauge Map',
        category: 'Wash & Prep',
        isCompleted: true,
        completedBy: 'Leo Santos',
        completedAt: '2026-08-20T11:30:00Z'
      },
      {
        id: 'chk-3',
        title: 'Stage 3 Multi-Cut Correction on Carbon Hood & Roof',
        category: 'Paint Correction',
        isCompleted: true,
        completedBy: 'Tariq Al-Mansoor',
        completedAt: '2026-08-20T16:00:00Z'
      },
      {
        id: 'chk-4',
        title: 'Full Front Clip XPEL PPF Edge Wrap & Heat Seal',
        category: 'Protection & Coating',
        isCompleted: true,
        completedBy: 'Marcus Vance',
        completedAt: '2026-08-21T12:00:00Z'
      },
      {
        id: 'chk-5',
        title: '10H Graphene Coating Top Coat on Exposed Body & Calipers',
        category: 'Protection & Coating',
        isCompleted: false
      },
      {
        id: 'chk-6',
        title: 'UV IR Cure Lamp Inspection (30 Mins per panel)',
        category: 'QC Inspection',
        isCompleted: false
      }
    ],
    selectedServices: [
      {
        serviceId: 'srv-1',
        name: 'Diamond 5-Year Graphene Ceramic Coating',
        price: 1450,
        notes: 'Double coat on rear carbon wing'
      },
      {
        serviceId: 'srv-2',
        name: 'Full Front Clip XPEL Ultimate Plus PPF',
        price: 2100
      },
      {
        serviceId: 'srv-8',
        name: 'Wheels-Off Caliper Ceramic & Undercarriage Decon',
        price: 380
      }
    ],
    customAddons: [
      {
        id: 'add-1',
        name: 'Alcantara Steering Wheel Rejuvenation',
        price: 120
      }
    ],
    notes: 'Vehicle participating in Yas Marina Track Night on Friday. Absolute mirror finish required.',
    intakeAdvisor: 'Sarah Jenkins (Service Director)',
    createdAt: '2026-08-20T09:15:00Z',
    estimatedDeliveryDate: '2026-08-22T17:00:00Z',
    timerSecondsElapsed: 16420,
    isTimerRunning: true,
    lastTimerStartedAt: '2026-08-21T10:00:00Z',
    subtotal: 4050,
    discount: 200,
    taxAmount: 192.5,
    totalAmount: 4042.5,
    invoiceId: 'inv-1092',
    isPaid: false
  },
  {
    id: 'job-2',
    jobCode: 'JOB-2026-0843',
    customerId: 'cust-2',
    customerName: 'Eleanor Sterling',
    customerPhone: '+1 (415) 890-3421',
    customerEmail: 'eleanor.sterling@apexventures.io',
    vehicleId: 'veh-3',
    vehiclePlate: 'CAL - 7EXOTIC',
    vehicleMake: 'Ferrari',
    vehicleModel: '296 GTB Assetto Fiorano',
    vehicleYear: 2024,
    vehicleColor: 'Rosso Corsa',
    vehicleSegment: 'Exotic / Supercar',
    status: 'paint_correction',
    priority: 'high',
    bayNumber: 'Bay 2 - Polish Studio',
    assignedTechnicianIds: ['tech-3'],
    assignedTechnicianNames: ['Leo Santos'],
    inventoryCheck: {
      fuelLevel: 45,
      odometerReading: 1890,
      spareWheel: false,
      toolKitJack: true,
      floorMats: true,
      fragranceClip: false,
      dashcamInstalled: false,
      personalBelongingsRemoved: true,
      keyCount: 1
    },
    damageMarkers: [
      {
        id: 'dmg-3',
        x: 48,
        y: 65,
        view: 'exterior_side_right',
        type: 'Swirl / Hologram',
        severity: 'moderate',
        notes: 'Dealership wash swirls all over passenger door.',
        createdAt: '2026-08-21T08:30:00Z'
      }
    ],
    photos: [
      {
        id: 'p-3',
        zone: 'Passenger Door',
        stage: 'before',
        url: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&auto=format&fit=crop&q=80',
        caption: 'Swirl pattern under high-CRI inspection penlight',
        timestamp: '2026-08-21T08:45:00Z',
        uploadedBy: 'Leo Santos'
      }
    ],
    checklist: [
      {
        id: 'chk-7',
        title: 'Snow Foam Decon & Wheel Arch Flush',
        category: 'Wash & Prep',
        isCompleted: true,
        completedBy: 'Jin Woo Park',
        completedAt: '2026-08-21T09:00:00Z'
      },
      {
        id: 'chk-8',
        title: 'Stage 3 Multi-Cut Correction with Rupes DA Polisher',
        category: 'Paint Correction',
        isCompleted: false
      },
      {
        id: 'chk-9',
        title: 'Isopropyl Alcohol (IPA) Wipe Down for Zero Residue',
        category: 'Protection & Coating',
        isCompleted: false
      }
    ],
    selectedServices: [
      {
        serviceId: 'srv-4',
        name: 'Stage 3 Multi-Cut Paint Correction (Mirror Finish)',
        price: 850
      },
      {
        serviceId: 'srv-1',
        name: 'Diamond 5-Year Graphene Ceramic Coating',
        price: 1450
      }
    ],
    customAddons: [],
    intakeAdvisor: 'Sarah Jenkins (Service Director)',
    createdAt: '2026-08-21T08:15:00Z',
    estimatedDeliveryDate: '2026-08-23T14:00:00Z',
    timerSecondsElapsed: 7200,
    isTimerRunning: true,
    lastTimerStartedAt: '2026-08-21T11:00:00Z',
    subtotal: 2300,
    discount: 100,
    taxAmount: 110,
    totalAmount: 2310,
    isPaid: true
  },
  {
    id: 'job-3',
    jobCode: 'JOB-2026-0844',
    customerId: 'cust-3',
    customerName: 'Dr. Zayd Al-Husseini',
    customerPhone: '+966 55 987 6543',
    vehicleId: 'veh-4',
    vehiclePlate: 'KSA - 4422 DHR',
    vehicleMake: 'BMW',
    vehicleModel: 'M3 Competition xDrive (G80)',
    vehicleYear: 2023,
    vehicleColor: 'Isle of Man Green Metallic',
    vehicleSegment: 'Sedan',
    status: 'qc_check',
    priority: 'normal',
    bayNumber: 'Bay 3 - QC & Light Tunnel',
    assignedTechnicianIds: ['tech-2'],
    assignedTechnicianNames: ['Tariq Al-Mansoor'],
    inventoryCheck: {
      fuelLevel: 80,
      odometerReading: 12400,
      spareWheel: false,
      toolKitJack: true,
      floorMats: true,
      fragranceClip: true,
      dashcamInstalled: true,
      personalBelongingsRemoved: true,
      keyCount: 2
    },
    damageMarkers: [],
    photos: [
      {
        id: 'p-4',
        zone: 'Full Body Gloss',
        stage: 'after',
        url: 'https://images.unsplash.com/photo-1555353540-64580b51c258?w=800&auto=format&fit=crop&q=80',
        caption: 'Ceramic gloss level 99 GU on gloss meter',
        timestamp: '2026-08-21T13:00:00Z',
        uploadedBy: 'Tariq Al-Mansoor'
      }
    ],
    checklist: [
      {
        id: 'chk-10',
        title: 'Paint Gauge & Gloss Meter 50-Point Audit',
        category: 'QC Inspection',
        isCompleted: true,
        completedBy: 'Tariq Al-Mansoor',
        completedAt: '2026-08-21T13:10:00Z'
      },
      {
        id: 'chk-11',
        title: 'Streak-Free Glass Check & Odorless Interior De-Mist',
        category: 'QC Inspection',
        isCompleted: true,
        completedBy: 'Tariq Al-Mansoor',
        completedAt: '2026-08-21T13:25:00Z'
      },
      {
        id: 'chk-12',
        title: 'Tire Satin Dressing & Wheel Caliper Wipe',
        category: 'QC Inspection',
        isCompleted: false
      }
    ],
    selectedServices: [
      {
        serviceId: 'srv-1',
        name: 'Diamond 5-Year Graphene Ceramic Coating',
        price: 1450
      },
      {
        serviceId: 'srv-6',
        name: 'Executive Interior Spa & Steam Antimicrobial',
        price: 420
      }
    ],
    customAddons: [],
    intakeAdvisor: 'Alex Morgan (Service Advisor)',
    createdAt: '2026-08-20T14:00:00Z',
    estimatedDeliveryDate: '2026-08-21T18:00:00Z',
    timerSecondsElapsed: 22000,
    isTimerRunning: false,
    subtotal: 1870,
    discount: 50,
    taxAmount: 91,
    totalAmount: 1911,
    invoiceId: 'inv-1093',
    isPaid: false
  },
  {
    id: 'job-4',
    jobCode: 'JOB-2026-0845',
    customerId: 'cust-4',
    customerName: 'Marcus Brody',
    customerPhone: '+1 (310) 555-0199',
    vehicleId: 'veh-5',
    vehiclePlate: 'CAL - PLAIDS9',
    vehicleMake: 'Tesla',
    vehicleModel: 'Model S Plaid (Track Pack)',
    vehicleYear: 2023,
    vehicleColor: 'Solid Black (Stealth Wrapped)',
    vehicleSegment: 'Sedan',
    status: 'wash_decon',
    priority: 'normal',
    bayNumber: 'Wash Bay A',
    assignedTechnicianIds: ['tech-4'],
    assignedTechnicianNames: ['Jin Woo Park'],
    inventoryCheck: {
      fuelLevel: 90,
      odometerReading: 8900,
      spareWheel: false,
      toolKitJack: false,
      floorMats: true,
      fragranceClip: false,
      dashcamInstalled: true,
      personalBelongingsRemoved: true,
      keyCount: 1
    },
    damageMarkers: [
      {
        id: 'dmg-4',
        x: 82,
        y: 50,
        view: 'rear',
        type: 'Scratch',
        severity: 'minor',
        notes: 'Rear carbon diffuser scuff.',
        createdAt: '2026-08-21T12:30:00Z'
      }
    ],
    photos: [],
    checklist: [
      {
        id: 'chk-13',
        title: 'Touchless Pre-Soak with pH-9 Matte Safe Foamer',
        category: 'Wash & Prep',
        isCompleted: false
      },
      {
        id: 'chk-14',
        title: 'Two-Bucket Hand Mitt Wash with Grit Guards',
        category: 'Wash & Prep',
        isCompleted: false
      }
    ],
    selectedServices: [
      {
        serviceId: 'srv-6',
        name: 'Executive Interior Spa & Steam Antimicrobial',
        price: 420
      },
      {
        serviceId: 'srv-7',
        name: 'Ceramic IR Nano-Tint (All Glass + Sunroof)',
        price: 650
      }
    ],
    customAddons: [],
    intakeAdvisor: 'Alex Morgan (Service Advisor)',
    createdAt: '2026-08-21T12:00:00Z',
    estimatedDeliveryDate: '2026-08-22T12:00:00Z',
    timerSecondsElapsed: 1800,
    isTimerRunning: true,
    lastTimerStartedAt: '2026-08-21T13:00:00Z',
    subtotal: 1070,
    discount: 0,
    taxAmount: 53.5,
    totalAmount: 1123.5,
    isPaid: false
  },
  {
    id: 'job-5',
    jobCode: 'JOB-2026-0840',
    customerId: 'cust-1',
    customerName: 'Sheikh Khalid Al-Faisal',
    customerPhone: '+971 50 123 4567',
    vehicleId: 'veh-2',
    vehiclePlate: 'DXB - K 777',
    vehicleMake: 'Mercedes-AMG',
    vehicleModel: 'G63 Brabus 800 Widestar',
    vehicleYear: 2025,
    vehicleColor: 'Satin Magno Night Black',
    vehicleSegment: 'SUV',
    status: 'ready',
    priority: 'vip_express',
    bayNumber: 'Staging Area VIP Bay',
    assignedTechnicianIds: ['tech-1', 'tech-3'],
    assignedTechnicianNames: ['Marcus Vance', 'Leo Santos'],
    inventoryCheck: {
      fuelLevel: 75,
      odometerReading: 4100,
      spareWheel: true,
      toolKitJack: true,
      floorMats: true,
      fragranceClip: true,
      dashcamInstalled: true,
      personalBelongingsRemoved: true,
      keyCount: 2
    },
    damageMarkers: [],
    photos: [
      {
        id: 'p-5',
        zone: 'Full 360 Exterior',
        stage: 'after',
        url: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800&auto=format&fit=crop&q=80',
        caption: 'Full body stealth PPF completed. Inspected & sealed.',
        timestamp: '2026-08-21T10:00:00Z',
        uploadedBy: 'Marcus Vance'
      }
    ],
    checklist: [
      {
        id: 'chk-15',
        title: 'Stealth PPF Full Body Installation & Edge Lock',
        category: 'Protection & Coating',
        isCompleted: true,
        completedBy: 'Marcus Vance',
        completedAt: '2026-08-20T18:00:00Z'
      },
      {
        id: 'chk-16',
        title: 'QC 100-Point Inspection Signed Off by Master Detailer',
        category: 'QC Inspection',
        isCompleted: true,
        completedBy: 'Tariq Al-Mansoor',
        completedAt: '2026-08-21T09:30:00Z'
      }
    ],
    selectedServices: [
      {
        serviceId: 'srv-3',
        name: 'Full Body Stealth / Matte PPF Wrap',
        price: 5800
      },
      {
        serviceId: 'srv-8',
        name: 'Wheels-Off Caliper Ceramic & Undercarriage Decon',
        price: 380
      }
    ],
    customAddons: [],
    intakeAdvisor: 'Sarah Jenkins (Service Director)',
    createdAt: '2026-08-18T10:00:00Z',
    estimatedDeliveryDate: '2026-08-21T16:00:00Z',
    timerSecondsElapsed: 48900,
    isTimerRunning: false,
    subtotal: 6180,
    discount: 300,
    taxAmount: 294,
    totalAmount: 6174,
    invoiceId: 'inv-1090',
    isPaid: true
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-1090',
    invoiceNumber: 'INV-2026-1090',
    jobCardId: 'job-5',
    jobCode: 'JOB-2026-0840',
    customerId: 'cust-1',
    customerName: 'Sheikh Khalid Al-Faisal',
    customerPhone: '+971 50 123 4567',
    customerEmail: 'khalid.faisal@heritageholdings.ae',
    vehiclePlate: 'DXB - K 777',
    vehicleMakeModel: 'Mercedes-AMG G63 Brabus 800 (2025)',
    items: [
      {
        id: 'ii-1',
        description: 'Full Body Stealth / Matte PPF Wrap (XPEL Stealth 8mil)',
        quantity: 1,
        unitPrice: 5800,
        total: 5800
      },
      {
        id: 'ii-2',
        description: 'Wheels-Off Caliper Ceramic & Undercarriage Decon',
        quantity: 1,
        unitPrice: 380,
        total: 380
      }
    ],
    subtotal: 6180,
    discountPercentage: 4.85,
    discountAmount: 300,
    taxRatePercentage: 5,
    taxAmount: 294,
    grandTotal: 6174,
    amountPaid: 6174,
    balanceDue: 0,
    status: 'paid',
    paymentRecords: [
      {
        id: 'pay-1',
        invoiceId: 'inv-1090',
        amount: 6174,
        method: 'bank_transfer',
        referenceNumber: 'ENBD-TX-8821903',
        processedBy: 'Sarah Jenkins',
        timestamp: '2026-08-21T09:45:00Z',
        notes: 'Corporate bank wire confirmation received.'
      }
    ],
    issuedDate: '2026-08-21',
    dueDate: '2026-08-21',
    paidDate: '2026-08-21',
    terms: '10-Year XPEL warranty certificate included. Free 1st month maintenance wash.'
  },
  {
    id: 'inv-1092',
    invoiceNumber: 'INV-2026-1092',
    jobCardId: 'job-1',
    jobCode: 'JOB-2026-0842',
    customerId: 'cust-1',
    customerName: 'Sheikh Khalid Al-Faisal',
    customerPhone: '+971 50 123 4567',
    customerEmail: 'khalid.faisal@heritageholdings.ae',
    vehiclePlate: 'DXB - R 99',
    vehicleMakeModel: 'Porsche 911 GT3 RS (992) (2024)',
    items: [
      {
        id: 'ii-3',
        description: 'Full Front Clip XPEL Ultimate Plus PPF',
        quantity: 1,
        unitPrice: 2100,
        total: 2100
      },
      {
        id: 'ii-4',
        description: 'Diamond 5-Year Graphene Ceramic Coating (Dual Layer)',
        quantity: 1,
        unitPrice: 1450,
        total: 1450
      },
      {
        id: 'ii-5',
        description: 'Wheels-Off Caliper Ceramic & Undercarriage Decon',
        quantity: 1,
        unitPrice: 380,
        total: 380
      },
      {
        id: 'ii-6',
        description: 'Alcantara Steering Wheel Rejuvenation (Add-on)',
        quantity: 1,
        unitPrice: 120,
        total: 120
      }
    ],
    subtotal: 4050,
    discountPercentage: 4.93,
    discountAmount: 200,
    taxRatePercentage: 5,
    taxAmount: 192.5,
    grandTotal: 4042.5,
    amountPaid: 2000,
    balanceDue: 2042.5,
    status: 'partially_paid',
    paymentRecords: [
      {
        id: 'pay-2',
        invoiceId: 'inv-1092',
        amount: 2000,
        method: 'credit_card',
        referenceNumber: 'AUTH-CC-99482',
        processedBy: 'Sarah Jenkins',
        timestamp: '2026-08-20T09:30:00Z',
        notes: '50% advance deposit at intake.'
      }
    ],
    issuedDate: '2026-08-20',
    dueDate: '2026-08-22',
    terms: '5-Year ceramic warranty card and PPF care kit provided at handover.'
  },
  {
    id: 'inv-1093',
    invoiceNumber: 'INV-2026-1093',
    jobCardId: 'job-3',
    jobCode: 'JOB-2026-0844',
    customerId: 'cust-3',
    customerName: 'Dr. Zayd Al-Husseini',
    customerPhone: '+966 55 987 6543',
    vehiclePlate: 'KSA - 4422 DHR',
    vehicleMakeModel: 'BMW M3 Competition (2023)',
    items: [
      {
        id: 'ii-7',
        description: 'Diamond 5-Year Graphene Ceramic Coating',
        quantity: 1,
        unitPrice: 1450,
        total: 1450
      },
      {
        id: 'ii-8',
        description: 'Executive Interior Spa & Steam Antimicrobial',
        quantity: 1,
        unitPrice: 420,
        total: 420
      }
    ],
    subtotal: 1870,
    discountPercentage: 2.67,
    discountAmount: 50,
    taxRatePercentage: 5,
    taxAmount: 91,
    grandTotal: 1911,
    amountPaid: 0,
    balanceDue: 1911,
    status: 'issued',
    paymentRecords: [],
    issuedDate: '2026-08-20',
    dueDate: '2026-08-21',
    terms: 'Payment due on vehicle pickup. Cash or Credit Card accepted.'
  }
];

export const CURRENT_APP_USERS: AppUser[] = [
  {
    id: 'user-admin',
    name: 'Sarah Jenkins',
    email: 'sarah@apexautolab.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-advisor',
    name: 'Alex Morgan',
    email: 'alex@apexautolab.com',
    role: 'service_advisor',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-tech-1',
    name: 'Marcus Vance',
    email: 'marcus@apexautolab.com',
    role: 'technician',
    technicianId: 'tech-1',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-tech-2',
    name: 'Tariq Al-Mansoor',
    email: 'tariq@apexautolab.com',
    role: 'technician',
    technicianId: 'tech-2',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  }
];
