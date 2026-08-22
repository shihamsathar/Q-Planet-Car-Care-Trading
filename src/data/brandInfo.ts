export interface BrandDetails {
  name: string;
  tagline: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  district: string;
  city: string;
  country: string;
  website: string;
  crNumber: string;
  trnNumber: string;
  currency: string;
  currencySymbol: string;
}

export const QPLANET_BRAND: BrandDetails = {
  name: 'QPLANETCAR',
  tagline: 'Car Care // Trading',
  phone1: '+974 4052 1444',
  phone2: '+974 5203 0200',
  email: 'contact@qplanetcar.com',
  address: 'Souq Al-Nayef Souq, Ain Khaled, Opposite to Aspire Medical Center, Shop No. 94-97',
  district: 'Ain Khaled',
  city: 'Doha',
  country: 'Qatar',
  website: 'www.qplanetcar.com',
  crNumber: 'CR-QAT-894102-QC',
  trnNumber: 'TRN-4052144400-QA',
  currency: 'QAR',
  currencySymbol: 'QR'
};

export const BRAND_INFO = {
  name: 'QPLANETCAR',
  legalName: 'QPLANETCAR - Car Care & Trading',
  tagline: 'Car Care // Trading',
  taxRegNo: 'TRN-4052144400-QA',
  crNumber: 'CR-QAT-894102-QC',
  web: 'www.qplanetcar.com',
  currency: 'QAR',
  currencySymbol: 'QR',
  currencyArabic: 'ر.ق',
  contacts: {
    phones: ['+974 4052 1444', '+974 5203 0200'],
    email: 'contact@qplanetcar.com',
    website: 'www.qplanetcar.com'
  },
  address: {
    street: 'Souq Al-Nayef Souq, Shop No. 94-97 (Opposite Aspire Medical Center)',
    area: 'Ain Khaled',
    city: 'Doha',
    country: 'Qatar'
  }
};

export const formatQAR = (amount: number | string | undefined | null): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) || 0 : amount || 0;
  return `QR ${num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};

export const formatQARWithSymbol = (amount: number | string | undefined | null): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) || 0 : amount || 0;
  return `${num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} QAR`;
};

export interface QatarPlateType {
  id: string;
  name: string;
  nameAr: string;
  badgeBg: string;
  textColor: string;
  bannerColor: string;
  description: string;
  prefix?: string;
}

export const QATAR_PLATE_TYPES: QatarPlateType[] = [
  {
    id: 'private_standard',
    name: 'Qatar Private (White / Maroon)',
    nameAr: 'قطر - خصوصي',
    badgeBg: 'bg-white',
    textColor: 'text-slate-950',
    bannerColor: 'bg-[#8A1538]', // Authentic Qatar Maroon
    description: 'Standard Qatar Private vehicle plate'
  },
  {
    id: 'special_edition',
    name: 'Qatar Special Maroon / FIFA Edition',
    nameAr: 'قطر - إصدار خاص',
    badgeBg: 'bg-[#8A1538]',
    textColor: 'text-white',
    bannerColor: 'bg-[#D4AF37]', // Gold accent
    description: 'Special Maroon & Gold Edition'
  },
  {
    id: 'classic',
    name: 'Qatar Classic Heritage',
    nameAr: 'قطر - كلاسيك',
    badgeBg: 'bg-[#2A0813]',
    textColor: 'text-amber-300',
    bannerColor: 'bg-amber-500',
    description: 'Classic & Heritage vintage collectors'
  },
  {
    id: 'commercial',
    name: 'Qatar Commercial / Transport',
    nameAr: 'قطر - نقل خاص / تجاري',
    badgeBg: 'bg-slate-100',
    textColor: 'text-slate-900',
    bannerColor: 'bg-blue-700',
    description: 'Commercial & Transport vans/trucks'
  },
  {
    id: 'protocol',
    name: 'Qatar Protocol / Government',
    nameAr: 'قطر - حكومة / تشريفات',
    badgeBg: 'bg-emerald-950',
    textColor: 'text-emerald-300',
    bannerColor: 'bg-emerald-600',
    description: 'Government VIP Protocol'
  },
  {
    id: 'export',
    name: 'Qatar Export / Under Test',
    nameAr: 'قطر - تصدير / فحص',
    badgeBg: 'bg-sky-950',
    textColor: 'text-sky-300',
    bannerColor: 'bg-sky-600',
    description: 'Temporary transit & export'
  },
  {
    id: 'gcc_uae',
    name: 'GCC: UAE (Dubai / Abu Dhabi)',
    nameAr: 'الإمارات - دبي / أبوظبي',
    badgeBg: 'bg-slate-100',
    textColor: 'text-slate-900',
    bannerColor: 'bg-red-700',
    description: 'GCC visitor: UAE'
  },
  {
    id: 'gcc_ksa',
    name: 'GCC: Saudi Arabia (KSA)',
    nameAr: 'السعودية (KSA)',
    badgeBg: 'bg-slate-100',
    textColor: 'text-slate-900',
    bannerColor: 'bg-emerald-800',
    description: 'GCC visitor: Saudi Arabia'
  },
  {
    id: 'gcc_kwt',
    name: 'GCC: Kuwait (KWT)',
    nameAr: 'الكويت (KWT)',
    badgeBg: 'bg-slate-100',
    textColor: 'text-slate-900',
    bannerColor: 'bg-blue-900',
    description: 'GCC visitor: Kuwait'
  }
];

export const POPULAR_QATAR_VIP_PLATES = [
  '8821',
  '123456',
  '7770',
  '99999',
  '5555',
  '1001',
  '334455',
  '60060',
  '44221',
  '7007',
  '112233',
  '8080',
  '9090',
  '1111',
  '3333',
  '2026',
  '5050'
];

export interface QatarEnglishVehicleNumber {
  id: string;
  number: string;
  prefix: string;
  fullPlate: string;
  label: string;
  category: 'VIP 4-Digit' | '5-Digit Doha' | '6-Digit Standard' | 'Quad & Ultra VIP' | 'Classic & Special' | 'Commercial & Fleet';
  typeId: string;
}

export const QATAR_ENGLISH_VEHICLE_NUMBERS: QatarEnglishVehicleNumber[] = [
  // VIP 4-Digit English Numbers
  { id: 'qen-8821', number: '8821', prefix: 'QAT', fullPlate: 'QAT 8821', label: 'QAT 8821 (VIP 4-Digit)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-7770', number: '7770', prefix: 'QAT', fullPlate: 'QAT 7770', label: 'QAT 7770 (VIP 4-Digit)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-1001', number: '1001', prefix: 'QAT', fullPlate: 'QAT 1001', label: 'QAT 1001 (Mirror VIP)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-5050', number: '5050', prefix: 'QAT', fullPlate: 'QAT 5050', label: 'QAT 5050 (Repeater VIP)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-7007', number: '7007', prefix: 'QAT', fullPlate: 'QAT 7007', label: 'QAT 7007 (Bond VIP)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-8080', number: '8080', prefix: 'QAT', fullPlate: 'QAT 8080', label: 'QAT 8080 (Twin VIP)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-9090', number: '9090', prefix: 'QAT', fullPlate: 'QAT 9090', label: 'QAT 9090 (Twin VIP)', category: 'VIP 4-Digit', typeId: 'private_standard' },
  { id: 'qen-2026', number: '2026', prefix: 'QAT', fullPlate: 'QAT 2026', label: 'QAT 2026 (Year Edition)', category: 'VIP 4-Digit', typeId: 'private_standard' },

  // Quad & Ultra VIP English Numbers
  { id: 'qen-5555', number: '5555', prefix: 'QAT', fullPlate: 'QAT 5555', label: 'QAT 5555 (Gold Quad VIP)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-1111', number: '1111', prefix: 'QAT', fullPlate: 'QAT 1111', label: 'QAT 1111 (Ace Quad VIP)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-3333', number: '3333', prefix: 'QAT', fullPlate: 'QAT 3333', label: 'QAT 3333 (Royal Quad VIP)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-7777', number: '7777', prefix: 'QAT', fullPlate: 'QAT 7777', label: 'QAT 7777 (Lucky 7 Quad)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-8888', number: '8888', prefix: 'QAT', fullPlate: 'QAT 8888', label: 'QAT 8888 (Fortune Quad)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-777', number: '777', prefix: 'QAT', fullPlate: 'QAT 777', label: 'QAT 777 (Triple 3-Digit)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-888', number: '888', prefix: 'QAT', fullPlate: 'QAT 888', label: 'QAT 888 (Triple 3-Digit)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },
  { id: 'qen-55', number: '55', prefix: 'QAT', fullPlate: 'QAT 55', label: 'QAT 55 (Double 2-Digit Crown)', category: 'Quad & Ultra VIP', typeId: 'private_standard' },

  // 5-Digit Doha English Numbers
  { id: 'qen-99999', number: '99999', prefix: 'QAT', fullPlate: 'QAT 99999', label: 'QAT 99999 (5-Digit Quintuple)', category: '5-Digit Doha', typeId: 'private_standard' },
  { id: 'qen-60060', number: '60060', prefix: 'QAT', fullPlate: 'QAT 60060', label: 'QAT 60060 (5-Digit Doha)', category: '5-Digit Doha', typeId: 'private_standard' },
  { id: 'qen-44221', number: '44221', prefix: 'QAT', fullPlate: 'QAT 44221', label: 'QAT 44221 (5-Digit Doha)', category: '5-Digit Doha', typeId: 'private_standard' },
  { id: 'qen-51515', number: '51515', prefix: 'QAT', fullPlate: 'QAT 51515', label: 'QAT 51515 (5-Digit Repeater)', category: '5-Digit Doha', typeId: 'private_standard' },
  { id: 'qen-33445', number: '33445', prefix: 'QAT', fullPlate: 'QAT 33445', label: 'QAT 33445 (5-Digit Doha)', category: '5-Digit Doha', typeId: 'private_standard' },
  { id: 'qen-11223', number: '11223', prefix: 'QAT', fullPlate: 'QAT 11223', label: 'QAT 11223 (5-Digit Doha)', category: '5-Digit Doha', typeId: 'private_standard' },

  // 6-Digit Standard English Numbers
  { id: 'qen-123456', number: '123456', prefix: 'QAT', fullPlate: 'QAT 123456', label: 'QAT 123456 (Standard 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },
  { id: 'qen-654321', number: '654321', prefix: 'QAT', fullPlate: 'QAT 654321', label: 'QAT 654321 (Standard 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },
  { id: 'qen-234567', number: '234567', prefix: 'QAT', fullPlate: 'QAT 234567', label: 'QAT 234567 (Standard 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },
  { id: 'qen-334455', number: '334455', prefix: 'QAT', fullPlate: 'QAT 334455', label: 'QAT 334455 (Twin 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },
  { id: 'qen-112233', number: '112233', prefix: 'QAT', fullPlate: 'QAT 112233', label: 'QAT 112233 (Twin 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },
  { id: 'qen-543210', number: '543210', prefix: 'QAT', fullPlate: 'QAT 543210', label: 'QAT 543210 (Standard 6-Digit)', category: '6-Digit Standard', typeId: 'private_standard' },

  // Classic & Special Edition
  { id: 'qen-spl-8821', number: '8821', prefix: 'QAT-SPL', fullPlate: 'QAT-SPL 8821', label: 'QAT-SPL 8821 (Special Maroon)', category: 'Classic & Special', typeId: 'special_edition' },
  { id: 'qen-spl-9999', number: '9999', prefix: 'QAT-SPL', fullPlate: 'QAT-SPL 9999', label: 'QAT-SPL 9999 (Special Maroon)', category: 'Classic & Special', typeId: 'special_edition' },
  { id: 'qen-cls-1970', number: '1970', prefix: 'QAT-CLS', fullPlate: 'QAT-CLS 1970', label: 'QAT-CLS 1970 (Vintage Heritage)', category: 'Classic & Special', typeId: 'classic' },
  { id: 'qen-cls-7777', number: '7777', prefix: 'QAT-CLS', fullPlate: 'QAT-CLS 7777', label: 'QAT-CLS 7777 (Classic Gold)', category: 'Classic & Special', typeId: 'classic' },

  // Commercial & Fleet
  { id: 'qen-com-45012', number: '45012', prefix: 'QAT-COM', fullPlate: 'QAT-COM 45012', label: 'QAT-COM 45012 (Commercial Fleet)', category: 'Commercial & Fleet', typeId: 'commercial' },
  { id: 'qen-com-88990', number: '88990', prefix: 'QAT-COM', fullPlate: 'QAT-COM 88990', label: 'QAT-COM 88990 (Commercial Transport)', category: 'Commercial & Fleet', typeId: 'commercial' }
];

export const QATAR_ENGLISH_PREFIXES = [
  { prefix: 'CAR', label: 'CAR (Private Passenger Car)', typeId: 'private_standard', description: 'Qatar standard private vehicle' },
  { prefix: 'Q', label: 'Q (Qatar Series Q)', typeId: 'private_standard', description: 'Qatar Series Q designation' },
  { prefix: 'S', label: 'S (Qatar Series S / Saloon)', typeId: 'private_standard', description: 'Qatar Saloon & Special Series S' },
  { prefix: 'T', label: 'T (Qatar Series T / Transport)', typeId: 'commercial', description: 'Qatar Commercial / Transport Series T' },
  { prefix: 'QAT', label: 'QAT (Qatar Private)', typeId: 'private_standard', description: 'Qatar Standard Private' },
  { prefix: 'QATAR', label: 'QATAR (State of Qatar Full)', typeId: 'private_standard', description: 'Qatar Full English Registration' },
  { prefix: 'SPL', label: 'SPL (Special Edition Maroon)', typeId: 'special_edition', description: 'Qatar Special Edition Maroon Crest' },
  { prefix: 'CLS', label: 'CLS (Classic & Vintage)', typeId: 'classic', description: 'Qatar Heritage & Classic Plate' },
  { prefix: 'COM', label: 'COM (Commercial / Fleet)', typeId: 'commercial', description: 'Qatar Commercial & Fleet' },
  { prefix: 'GOV', label: 'GOV (Government / Protocol)', typeId: 'protocol', description: 'State Protocol & Government' },
  { prefix: 'EXP', label: 'EXP (Export / Transit)', typeId: 'export', description: 'Temporary Export & Transit' },
  { prefix: 'VIP', label: 'VIP (Ultra VIP Edition)', typeId: 'special_edition', description: 'Ultra VIP Custom Series' },
  { prefix: 'L', label: 'L (Limousine / VIP Fleet)', typeId: 'commercial', description: 'Luxury Limousine Transport' },
  { prefix: 'D', label: 'D (Diplomatic Corps)', typeId: 'protocol', description: 'Embassy & Diplomatic Corps' },
  { prefix: 'MC', label: 'MC (Motorcycle / Trike)', typeId: 'private_standard', description: 'Motorcycle Series' },
  { prefix: 'UAE', label: 'UAE (Dubai / Abu Dhabi)', typeId: 'gcc_uae', description: 'United Arab Emirates' },
  { prefix: 'KSA', label: 'KSA (Saudi Arabia)', typeId: 'gcc_ksa', description: 'Kingdom of Saudi Arabia' },
  { prefix: 'KWT', label: 'KWT (Kuwait)', typeId: 'gcc_kwt', description: 'State of Kuwait' },
  { prefix: 'OMN', label: 'OMN (Oman)', typeId: 'gcc_uae', description: 'Sultanate of Oman' },
  { prefix: 'BAH', label: 'BAH (Bahrain)', typeId: 'gcc_kwt', description: 'Kingdom of Bahrain' }
];

export interface QatarDigitPreset {
  number: string;
  category: 'VIP 1-2 Digits' | 'Triple 3-Digit' | 'VIP 4-Digit' | '5-Digit Doha' | '6-Digit Standard';
  description: string;
}

export const POPULAR_QATAR_DIGIT_PRESETS: QatarDigitPreset[] = [
  // VIP 1-2 Digits
  { number: '1', category: 'VIP 1-2 Digits', description: 'Single Crown VIP' },
  { number: '7', category: 'VIP 1-2 Digits', description: 'Single Lucky 7' },
  { number: '10', category: 'VIP 1-2 Digits', description: 'Decade VIP' },
  { number: '55', category: 'VIP 1-2 Digits', description: 'Double Twin 55' },
  { number: '77', category: 'VIP 1-2 Digits', description: 'Lucky Twin 77' },
  { number: '88', category: 'VIP 1-2 Digits', description: 'Fortune Twin 88' },
  { number: '99', category: 'VIP 1-2 Digits', description: 'Apex Twin 99' },

  // Triple 3-Digit
  { number: '777', category: 'Triple 3-Digit', description: 'Triple Lucky 777' },
  { number: '888', category: 'Triple 3-Digit', description: 'Triple Fortune 888' },
  { number: '999', category: 'Triple 3-Digit', description: 'Triple Apex 999' },
  { number: '111', category: 'Triple 3-Digit', description: 'Triple Ace 111' },
  { number: '333', category: 'Triple 3-Digit', description: 'Triple Royal 333' },
  { number: '100', category: 'Triple 3-Digit', description: 'Century 100' },
  { number: '500', category: 'Triple 3-Digit', description: 'Doha 500' },

  // VIP 4-Digit
  { number: '8821', category: 'VIP 4-Digit', description: 'Doha Prime VIP' },
  { number: '7770', category: 'VIP 4-Digit', description: 'Lucky Zero VIP' },
  { number: '1001', category: 'VIP 4-Digit', description: 'Mirror Symmetry VIP' },
  { number: '5050', category: 'VIP 4-Digit', description: 'Repeater 50-50' },
  { number: '7007', category: 'VIP 4-Digit', description: 'Bond Mirror VIP' },
  { number: '8080', category: 'VIP 4-Digit', description: 'Twin 80-80' },
  { number: '9090', category: 'VIP 4-Digit', description: 'Twin 90-90' },
  { number: '2026', category: 'VIP 4-Digit', description: 'Future Year Edition' },
  { number: '1111', category: 'VIP 4-Digit', description: 'Quad Ace VIP' },
  { number: '3333', category: 'VIP 4-Digit', description: 'Royal Quad 3333' },
  { number: '5555', category: 'VIP 4-Digit', description: 'Gold Quad 5555' },
  { number: '7777', category: 'VIP 4-Digit', description: 'Lucky Quad 7777' },
  { number: '8888', category: 'VIP 4-Digit', description: 'Fortune Quad 8888' },

  // 5-Digit Doha
  { number: '99999', category: '5-Digit Doha', description: 'Quintuple Apex' },
  { number: '60060', category: '5-Digit Doha', description: 'Mirror Doha Series' },
  { number: '44221', category: '5-Digit Doha', description: 'Standard Doha Series' },
  { number: '51515', category: '5-Digit Doha', description: 'Triple Repeater' },
  { number: '33445', category: '5-Digit Doha', description: 'Sequential Doha' },
  { number: '11223', category: '5-Digit Doha', description: 'Step Doha Series' },
  { number: '70007', category: '5-Digit Doha', description: 'Wide Mirror 70007' },

  // 6-Digit Standard
  { number: '123456', category: '6-Digit Standard', description: 'Ascending Standard' },
  { number: '654321', category: '6-Digit Standard', description: 'Descending Standard' },
  { number: '234567', category: '6-Digit Standard', description: 'Standard Doha Fleet' },
  { number: '334455', category: '6-Digit Standard', description: 'Twin Pair 33-44-55' },
  { number: '112233', category: '6-Digit Standard', description: 'Twin Pair 11-22-33' },
  { number: '543210', category: '6-Digit Standard', description: 'Countdown Series' },
  { number: '789012', category: '6-Digit Standard', description: 'Commercial Standard' }
];


