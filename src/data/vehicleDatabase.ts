import { VehicleSegment } from '../types';

export interface VehicleModelInfo {
  name: string;
  segment: VehicleSegment;
  popular?: boolean;
}

export interface VehicleMakeInfo {
  make: string;
  country: string;
  icon?: string;
  models: VehicleModelInfo[];
}

export const POPULAR_VEHICLE_DATABASE: VehicleMakeInfo[] = [
  {
    make: 'Toyota',
    country: 'Japan',
    models: [
      { name: 'Land Cruiser 300 / GR Sport', segment: 'SUV', popular: true },
      { name: 'Land Cruiser Prado', segment: 'SUV', popular: true },
      { name: 'Hilux GR Sport', segment: 'Truck', popular: true },
      { name: 'Camry', segment: 'Sedan', popular: true },
      { name: 'Crown', segment: 'Sedan', popular: true },
      { name: 'GR Supra', segment: 'Coupe', popular: true },
      { name: 'GR Yaris', segment: 'Coupe' },
      { name: 'GR86', segment: 'Coupe' },
      { name: 'RAV4', segment: 'SUV' },
      { name: 'Fortuner', segment: 'SUV' },
      { name: 'Highlander', segment: 'SUV' },
      { name: 'Avalon', segment: 'Sedan' },
      { name: 'Corolla', segment: 'Sedan' },
      { name: 'Innova / Alphard', segment: 'Van' }
    ]
  },
  {
    make: 'Nissan',
    country: 'Japan',
    models: [
      { name: 'Patrol V8 Platinum / Nismo', segment: 'SUV', popular: true },
      { name: 'Patrol Super Safari (Y61)', segment: 'SUV', popular: true },
      { name: 'GT-R (R35 / Nismo)', segment: 'Exotic / Supercar', popular: true },
      { name: 'Z / 400Z', segment: 'Coupe', popular: true },
      { name: 'Navara', segment: 'Truck' },
      { name: 'Pathfinder', segment: 'SUV' },
      { name: 'X-Trail', segment: 'SUV' },
      { name: 'Altima', segment: 'Sedan' },
      { name: 'Maxima', segment: 'Sedan' },
      { name: 'Sunny', segment: 'Sedan' }
    ]
  },
  {
    make: 'Lexus',
    country: 'Japan',
    models: [
      { name: 'LX 600 / LX 570 VIP', segment: 'SUV', popular: true },
      { name: 'GX 550 / GX 460', segment: 'SUV', popular: true },
      { name: 'LC 500 / Convertible', segment: 'Coupe', popular: true },
      { name: 'LFA', segment: 'Exotic / Supercar' },
      { name: 'LS 500', segment: 'Sedan', popular: true },
      { name: 'ES 350 / 300h', segment: 'Sedan', popular: true },
      { name: 'IS 500 / IS 350 F Sport', segment: 'Sedan' },
      { name: 'RX 350 / 500h', segment: 'SUV' },
      { name: 'NX 350', segment: 'SUV' },
      { name: 'RC F', segment: 'Coupe' }
    ]
  },
  {
    make: 'Porsche',
    country: 'Germany',
    models: [
      { name: '911 GT3 RS / GT3', segment: 'Exotic / Supercar', popular: true },
      { name: '911 Turbo S / Carrera', segment: 'Coupe', popular: true },
      { name: '911 Dakar', segment: 'Coupe', popular: true },
      { name: 'Cayenne Turbo GT / GTS', segment: 'SUV', popular: true },
      { name: 'Cayenne Coupe', segment: 'SUV', popular: true },
      { name: 'Panamera GTS / Turbo S', segment: 'Sedan', popular: true },
      { name: 'Taycan Turbo S / Cross Turismo', segment: 'Sedan', popular: true },
      { name: 'Macan GTS / Macan EV', segment: 'SUV' },
      { name: '718 Cayman GT4 RS', segment: 'Coupe', popular: true },
      { name: '718 Boxster Spyder', segment: 'Coupe' },
      { name: 'Carrera GT', segment: 'Exotic / Supercar' },
      { name: '918 Spyder', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Mercedes-Benz',
    country: 'Germany',
    models: [
      { name: 'G 63 AMG / G-Class Stronger Than Diamonds', segment: 'SUV', popular: true },
      { name: 'G 500 4x4²', segment: 'SUV', popular: true },
      { name: 'S 580 / S 680 Maybach', segment: 'Sedan', popular: true },
      { name: 'GLS 600 Maybach / GLS 63', segment: 'SUV', popular: true },
      { name: 'AMG GT Coupe / Black Series', segment: 'Exotic / Supercar', popular: true },
      { name: 'AMG GT 4-Door Coupe 63 S E', segment: 'Sedan', popular: true },
      { name: 'SL 63 AMG Roadster', segment: 'Coupe' },
      { name: 'E 63 S AMG / E-Class', segment: 'Sedan', popular: true },
      { name: 'C 63 AMG / C-Class', segment: 'Sedan' },
      { name: 'GLE 63 S AMG / Coupe', segment: 'SUV', popular: true },
      { name: 'EQS Sedan / SUV', segment: 'Sedan' },
      { name: 'V-Class VIP Van', segment: 'Van' },
      { name: 'Mercedes-AMG ONE / SLR McLaren', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Land Rover',
    country: 'United Kingdom',
    models: [
      { name: 'Range Rover SV / Autobiography (L460)', segment: 'SUV', popular: true },
      { name: 'Range Rover Sport SV / SVR', segment: 'SUV', popular: true },
      { name: 'Defender 110 / 130 V8 Carpathian', segment: 'SUV', popular: true },
      { name: 'Defender 90 V8', segment: 'SUV', popular: true },
      { name: 'Range Rover Velar', segment: 'SUV' },
      { name: 'Range Rover Evoque', segment: 'SUV' },
      { name: 'Discovery', segment: 'SUV' }
    ]
  },
  {
    make: 'BMW',
    country: 'Germany',
    models: [
      { name: 'M3 Competition / CS (G80)', segment: 'Sedan', popular: true },
      { name: 'M4 Competition / CSL (G82)', segment: 'Coupe', popular: true },
      { name: 'M5 / M5 CS (G90 / F90)', segment: 'Sedan', popular: true },
      { name: 'M8 Competition Gran Coupe', segment: 'Coupe', popular: true },
      { name: 'X5 M Competition', segment: 'SUV', popular: true },
      { name: 'X6 M Competition', segment: 'SUV', popular: true },
      { name: 'X7 M60i', segment: 'SUV', popular: true },
      { name: 'XM / XM Label Red', segment: 'SUV', popular: true },
      { name: '7 Series (760i / i7 M70)', segment: 'Sedan', popular: true },
      { name: 'M2 Coupe (G87)', segment: 'Coupe', popular: true },
      { name: '8 Series Gran Coupe', segment: 'Sedan' },
      { name: 'Z4 M40i', segment: 'Coupe' },
      { name: 'X3 M / X4 M', segment: 'SUV' }
    ]
  },
  {
    make: 'Audi',
    country: 'Germany',
    models: [
      { name: 'RS6 Avant', segment: 'Sedan', popular: true },
      { name: 'RS7 Sportback Performance', segment: 'Sedan', popular: true },
      { name: 'RS Q8 Performance', segment: 'SUV', popular: true },
      { name: 'R8 V10 Performance / Decennium', segment: 'Exotic / Supercar', popular: true },
      { name: 'RS3 Sedan', segment: 'Sedan', popular: true },
      { name: 'RS5 Sportback / Coupe', segment: 'Coupe' },
      { name: 'S8 / A8 L', segment: 'Sedan' },
      { name: 'Q7 / SQ7', segment: 'SUV' },
      { name: 'e-tron GT / RS e-tron GT', segment: 'Sedan' }
    ]
  },
  {
    make: 'Ferrari',
    country: 'Italy',
    models: [
      { name: 'Purosangue V12', segment: 'SUV', popular: true },
      { name: 'SF90 Stradale / Spider', segment: 'Exotic / Supercar', popular: true },
      { name: '296 GTB / GTS', segment: 'Exotic / Supercar', popular: true },
      { name: '812 Competizione / Superfast', segment: 'Exotic / Supercar', popular: true },
      { name: '12Cilindri', segment: 'Exotic / Supercar', popular: true },
      { name: 'F8 Tributo / Spider', segment: 'Exotic / Supercar', popular: true },
      { name: 'Roma / Roma Spider', segment: 'Coupe' },
      { name: 'Portofino M', segment: 'Coupe' },
      { name: 'LaFerrari / Aperta', segment: 'Exotic / Supercar' },
      { name: 'Monza SP1 / SP2', segment: 'Exotic / Supercar' },
      { name: 'Daytona SP3', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Lamborghini',
    country: 'Italy',
    models: [
      { name: 'Urus Performante / Urus S / SE', segment: 'SUV', popular: true },
      { name: 'Revuelto V12 Hybrid', segment: 'Exotic / Supercar', popular: true },
      { name: 'Huracán STO / Tecnica / Sterrato', segment: 'Exotic / Supercar', popular: true },
      { name: 'Huracán EVO / Spyder', segment: 'Exotic / Supercar', popular: true },
      { name: 'Aventador SVJ / Ultimae', segment: 'Exotic / Supercar', popular: true },
      { name: 'Countach LPI 800-4', segment: 'Exotic / Supercar' },
      { name: 'Temerario', segment: 'Exotic / Supercar', popular: true },
      { name: 'Sian FKP 37', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Rolls-Royce',
    country: 'United Kingdom',
    models: [
      { name: 'Cullinan / Cullinan Series II / Black Badge', segment: 'SUV', popular: true },
      { name: 'Phantom VIII / Extended Wheelbase', segment: 'Sedan', popular: true },
      { name: 'Ghost / Ghost Black Badge', segment: 'Sedan', popular: true },
      { name: 'Spectre EV Coupe', segment: 'Coupe', popular: true },
      { name: 'Wraith Black Badge', segment: 'Coupe' },
      { name: 'Dawn Black Badge', segment: 'Coupe' }
    ]
  },
  {
    make: 'Bentley',
    country: 'United Kingdom',
    models: [
      { name: 'Continental GT Speed / Mulliner', segment: 'Coupe', popular: true },
      { name: 'Bentayga EWB / Speed / First Edition', segment: 'SUV', popular: true },
      { name: 'Flying Spur W12 / Hybrid', segment: 'Sedan', popular: true },
      { name: 'Batur / Bacalar', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Aston Martin',
    country: 'United Kingdom',
    models: [
      { name: 'DBX 707', segment: 'SUV', popular: true },
      { name: 'Vantage / Vantage F1 Edition', segment: 'Coupe', popular: true },
      { name: 'DB12 / DB11', segment: 'Coupe', popular: true },
      { name: 'DBS 770 Ultimate / Superleggera', segment: 'Coupe', popular: true },
      { name: 'Valkyrie / Valhalla', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'McLaren',
    country: 'United Kingdom',
    models: [
      { name: '750S / 720S Spider', segment: 'Exotic / Supercar', popular: true },
      { name: '765LT / 765LT Spider', segment: 'Exotic / Supercar', popular: true },
      { name: 'Artura Hybrid', segment: 'Exotic / Supercar', popular: true },
      { name: 'GT / GTS', segment: 'Coupe' },
      { name: 'Senna / P1 / Speedtail', segment: 'Exotic / Supercar' },
      { name: 'Elva', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'GMC',
    country: 'United States',
    models: [
      { name: 'Yukon Denali Ultimate / XL', segment: 'SUV', popular: true },
      { name: 'Sierra 1500 Denali / AT4X', segment: 'Truck', popular: true },
      { name: 'Sierra 2500 / 3500 HD', segment: 'Truck' },
      { name: 'Hummer EV SUV / Pickup', segment: 'Truck', popular: true },
      { name: 'Acadia Denali', segment: 'SUV' }
    ]
  },
  {
    make: 'Chevrolet',
    country: 'United States',
    models: [
      { name: 'Corvette Z06 / E-Ray / Stingray (C8)', segment: 'Exotic / Supercar', popular: true },
      { name: 'Corvette ZR1', segment: 'Exotic / Supercar', popular: true },
      { name: 'Tahoe High Country / RST', segment: 'SUV', popular: true },
      { name: 'Suburban Premier', segment: 'SUV', popular: true },
      { name: 'Silverado 1500 Trail Boss / ZR2', segment: 'Truck', popular: true },
      { name: 'Camaro ZL1 1LE', segment: 'Coupe' },
      { name: 'Caprice Classic SS', segment: 'Sedan' }
    ]
  },
  {
    make: 'Ford',
    country: 'United States',
    models: [
      { name: 'F-150 Raptor R / Raptor', segment: 'Truck', popular: true },
      { name: 'Bronco Raptor / Wildtrak', segment: 'SUV', popular: true },
      { name: 'Mustang Dark Horse / GT (S650)', segment: 'Coupe', popular: true },
      { name: 'Mustang Shelby GT500', segment: 'Coupe', popular: true },
      { name: 'Mustang GTD', segment: 'Exotic / Supercar', popular: true },
      { name: 'Expedition Stealth / Platinum', segment: 'SUV', popular: true },
      { name: 'Ranger Raptor', segment: 'Truck', popular: true },
      { name: 'Ford GT', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Dodge',
    country: 'United States',
    models: [
      { name: 'Challenger SRT Hellcat Redeye / Demon 170', segment: 'Coupe', popular: true },
      { name: 'Charger SRT Hellcat / Daytona EV', segment: 'Sedan', popular: true },
      { name: 'Durango SRT Hellcat 392', segment: 'SUV', popular: true },
      { name: 'RAM 1500 TRX / Rebel', segment: 'Truck', popular: true },
      { name: 'Viper ACR / GTS', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Jeep',
    country: 'United States',
    models: [
      { name: 'Wrangler Rubicon 392 V8', segment: 'SUV', popular: true },
      { name: 'Grand Cherokee Trackhawk / L', segment: 'SUV', popular: true },
      { name: 'Gladiator Rubicon', segment: 'Truck' },
      { name: 'Grand Wagoneer Series III', segment: 'SUV' }
    ]
  },
  {
    make: 'Cadillac',
    country: 'United States',
    models: [
      { name: 'Escalade-V / ESV Platinum', segment: 'SUV', popular: true },
      { name: 'CT5-V Blackwing 6.2L Supercharged', segment: 'Sedan', popular: true },
      { name: 'CT4-V Blackwing', segment: 'Sedan' },
      { name: 'Celestiq EV / Lyriq', segment: 'Sedan' }
    ]
  },
  {
    make: 'Genesis',
    country: 'South Korea',
    models: [
      { name: 'GV80 / GV80 Coupe', segment: 'SUV', popular: true },
      { name: 'G90 Long Wheelbase', segment: 'Sedan', popular: true },
      { name: 'G80 / Electrified G80', segment: 'Sedan' },
      { name: 'GV70 / Electrified GV70', segment: 'SUV' },
      { name: 'G70 Sport', segment: 'Sedan' }
    ]
  },
  {
    make: 'Tesla',
    country: 'United States',
    models: [
      { name: 'Cybertruck Cyberbeast / AWD', segment: 'Truck', popular: true },
      { name: 'Model S Plaid', segment: 'Sedan', popular: true },
      { name: 'Model X Plaid', segment: 'SUV', popular: true },
      { name: 'Model 3 Performance (Highland)', segment: 'Sedan', popular: true },
      { name: 'Model Y Performance', segment: 'SUV', popular: true },
      { name: 'Roadster 2.0', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Hyundai',
    country: 'South Korea',
    models: [
      { name: 'Palisade Calligraphy', segment: 'SUV', popular: true },
      { name: 'Santa Fe Calligraphy', segment: 'SUV', popular: true },
      { name: 'Ioniq 5 N', segment: 'SUV', popular: true },
      { name: 'Ioniq 6', segment: 'Sedan' },
      { name: 'Azera / Grandeur', segment: 'Sedan' },
      { name: 'Sonata N-Line', segment: 'Sedan' },
      { name: 'Elantra N / Elantra', segment: 'Sedan' },
      { name: 'Staria VIP Lounge', segment: 'Van' }
    ]
  },
  {
    make: 'Kia',
    country: 'South Korea',
    models: [
      { name: 'Telluride SX Prestige', segment: 'SUV', popular: true },
      { name: 'EV9 GT-Line 3-Row EV', segment: 'SUV', popular: true },
      { name: 'EV6 GT', segment: 'SUV' },
      { name: 'K8 / Cadenza', segment: 'Sedan' },
      { name: 'K5 GT / Optima', segment: 'Sedan' },
      { name: 'Stinger GT V6 Twin Turbo', segment: 'Sedan', popular: true },
      { name: 'Carnival VIP Limousine', segment: 'Van' }
    ]
  },
  {
    make: 'Honda',
    country: 'Japan',
    models: [
      { name: 'Civic Type R (FL5)', segment: 'Coupe', popular: true },
      { name: 'Accord Touring 2.0T', segment: 'Sedan', popular: true },
      { name: 'Pilot Elite / TrailSport', segment: 'SUV' },
      { name: 'CR-V Touring', segment: 'SUV' },
      { name: 'NSX / Type S', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Mazda',
    country: 'Japan',
    models: [
      { name: 'CX-90 Turbo S Premium Plus', segment: 'SUV', popular: true },
      { name: 'CX-60 / CX-50', segment: 'SUV' },
      { name: 'MX-5 Miata / RF', segment: 'Coupe' },
      { name: 'Mazda 6', segment: 'Sedan' },
      { name: 'Mazda 3 Turbo AWD', segment: 'Sedan' },
      { name: 'RX-7 / RX-8', segment: 'Coupe' }
    ]
  },
  {
    make: 'Mitsubishi',
    country: 'Japan',
    models: [
      { name: 'Pajero Signature 3.8L V6', segment: 'SUV', popular: true },
      { name: 'L200 / Triton Athlete', segment: 'Truck' },
      { name: 'Lancer Evolution X (Evo IX)', segment: 'Sedan', popular: true },
      { name: 'Outlander / PHEV', segment: 'SUV' },
      { name: 'Montero Sport', segment: 'SUV' }
    ]
  },
  {
    make: 'Maserati',
    country: 'Italy',
    models: [
      { name: 'MC20 / MC20 Cielo', segment: 'Exotic / Supercar', popular: true },
      { name: 'GranTurismo Trofeo / Folgore', segment: 'Coupe', popular: true },
      { name: 'Grecale Trofeo / Modena', segment: 'SUV', popular: true },
      { name: 'Levante Trofeo V8', segment: 'SUV' },
      { name: 'Ghibli Trofeo', segment: 'Sedan' },
      { name: 'Quattroporte Trofeo', segment: 'Sedan' }
    ]
  },
  {
    make: 'Bugatti',
    country: 'France',
    models: [
      { name: 'Tourbillon V16 Hybrid', segment: 'Exotic / Supercar', popular: true },
      { name: 'Chiron Super Sport / Pur Sport', segment: 'Exotic / Supercar', popular: true },
      { name: 'Bolide Track Hypercar', segment: 'Exotic / Supercar' },
      { name: 'Veyron 16.4 Super Sport', segment: 'Exotic / Supercar' },
      { name: 'Mistral Roadster', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Lucid',
    country: 'United States',
    models: [
      { name: 'Air Sapphire 1,234hp', segment: 'Sedan', popular: true },
      { name: 'Air Grand Touring', segment: 'Sedan' },
      { name: 'Gravity Luxury SUV', segment: 'SUV', popular: true }
    ]
  },
  {
    make: 'Alfa Romeo',
    country: 'Italy',
    models: [
      { name: 'Giulia Quadrifoglio 505hp', segment: 'Sedan', popular: true },
      { name: 'Stelvio Quadrifoglio', segment: 'SUV', popular: true },
      { name: '33 Stradale Supercar', segment: 'Exotic / Supercar' },
      { name: '4C Spider / Coupe', segment: 'Coupe' }
    ]
  },
  {
    make: 'Lotus',
    country: 'United Kingdom',
    models: [
      { name: 'Eletre Hyper-SUV', segment: 'SUV', popular: true },
      { name: 'Emira V6 First Edition', segment: 'Coupe', popular: true },
      { name: 'Evija Electric Hypercar', segment: 'Exotic / Supercar' }
    ]
  },
  {
    make: 'Volvo',
    country: 'Sweden',
    models: [
      { name: 'XC90 Recharge / EX90', segment: 'SUV', popular: true },
      { name: 'XC60 Polestar Engineered', segment: 'SUV' },
      { name: 'S90 Inscription', segment: 'Sedan' }
    ]
  },
  {
    make: 'Volkswagen',
    country: 'Germany',
    models: [
      { name: 'Touareg R V6 Hybrid', segment: 'SUV', popular: true },
      { name: 'Golf R (Mk8.5)', segment: 'Coupe', popular: true },
      { name: 'Golf GTI (Mk8)', segment: 'Coupe' },
      { name: 'Arteon R-Line', segment: 'Sedan' },
      { name: 'Teramont / Atlas', segment: 'SUV' }
    ]
  },
  {
    make: 'Other / Custom Make',
    country: 'Global',
    models: [
      { name: 'Custom Supercar / Hypercar', segment: 'Exotic / Supercar' },
      { name: 'Custom Classic / Restomod', segment: 'Coupe' },
      { name: 'Custom Off-Road 4x4', segment: 'SUV' },
      { name: 'Custom Commercial / Van', segment: 'Van' },
      { name: 'Custom Motorcycle / Trike', segment: 'Motorcycle' }
    ]
  }
];

export const VEHICLE_MAKE_NAMES = POPULAR_VEHICLE_DATABASE.map(m => m.make);

export const findModelsForMake = (makeName: string): VehicleModelInfo[] => {
  const found = POPULAR_VEHICLE_DATABASE.find(m => m.make.toLowerCase() === makeName.trim().toLowerCase());
  return found ? found.models : [];
};

export const suggestSegmentForMakeModel = (makeName: string, modelName: string): VehicleSegment => {
  const models = findModelsForMake(makeName);
  const found = models.find(m => m.name.toLowerCase() === modelName.trim().toLowerCase() || m.name.toLowerCase().includes(modelName.trim().toLowerCase()));
  if (found) return found.segment;
  
  const mLower = modelName.toLowerCase();
  if (mLower.includes('truck') || mLower.includes('raptor') || mLower.includes('hilux') || mLower.includes('sierra') || mLower.includes('silverado') || mLower.includes('ram')) return 'Truck';
  if (mLower.includes('suv') || mLower.includes('patrol') || mLower.includes('cruiser') || mLower.includes('defender') || mLower.includes('g 63') || mLower.includes('cullinan') || mLower.includes('urus') || mLower.includes('cayenne') || mLower.includes('lx')) return 'SUV';
  if (mLower.includes('gt3') || mLower.includes('revuelto') || mLower.includes('chiron') || mLower.includes('sf90') || mLower.includes('corvette') || mLower.includes('svj') || mLower.includes('purosangue') || mLower.includes('mc20') || mLower.includes('750s')) return 'Exotic / Supercar';
  if (mLower.includes('coupe') || mLower.includes('911') || mLower.includes('m4') || mLower.includes('supra') || mLower.includes('mustang') || mLower.includes('challenger') || mLower.includes('amg gt')) return 'Coupe';
  if (mLower.includes('van') || mLower.includes('alphard') || mLower.includes('staria') || mLower.includes('v-class') || mLower.includes('carnival')) return 'Van';
  if (mLower.includes('bike') || mLower.includes('moto') || mLower.includes('harley') || mLower.includes('ducati')) return 'Motorcycle';
  
  return 'Sedan';
};
