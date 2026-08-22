export type UserRole = 'admin' | 'service_advisor' | 'technician';

export type VehicleSegment = 'Sedan' | 'Coupe' | 'SUV' | 'Truck' | 'Exotic / Supercar' | 'Van' | 'Motorcycle';

export type JobStatus = 
  | 'intake' 
  | 'wash_decon' 
  | 'paint_correction' 
  | 'coating_ppf' 
  | 'qc_check' 
  | 'ready' 
  | 'delivered';

export type DamageType = 'Scratch' | 'Deep Scratch' | 'Dent' | 'Paint Chip' | 'Repaint Required' | 'Swirl / Hologram' | 'Cracked Glass';

export type ViewAngle = 'exterior_top' | 'exterior_side_left' | 'exterior_side_right' | 'front' | 'rear' | 'interior';

export interface DamageMarker {
  id: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  view: ViewAngle;
  type: DamageType;
  severity: 'minor' | 'moderate' | 'severe';
  notes?: string;
  photoUrl?: string;
  createdAt: string;
}

export interface VehicleInventoryCheck {
  fuelLevel: number; // 0 to 100 percentage
  odometerReading?: number;
  spareWheel: boolean;
  toolKitJack: boolean;
  floorMats: boolean;
  fragranceClip: boolean;
  dashcamInstalled: boolean;
  personalBelongingsRemoved: boolean;
  keyCount: number;
  customerSignatureUrl?: string;
  notes?: string;
}

export interface JobPhoto {
  id: string;
  zone: string; // 'Bonnet/Hood' | 'Roof' | 'Left Flank' | 'Right Flank' | 'Trunk/Rear' | 'Front Bumper' | 'Interior Cluster' | 'Wheels' | 'Paint Meter'
  stage: 'before' | 'in_progress' | 'after';
  url: string;
  caption?: string;
  timestamp: string;
  uploadedBy: string;
}

export interface JobChecklistItem {
  id: string;
  title: string;
  category: 'Wash & Prep' | 'Paint Correction' | 'Protection & Coating' | 'Interior Detail' | 'QC Inspection';
  isCompleted: boolean;
  completedBy?: string;
  completedAt?: string;
  photoRequired?: boolean;
  photoUrl?: string;
  notes?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'Ceramic Coating' | 'Paint Protection Film (PPF)' | 'Paint Correction' | 'Interior Detailing' | 'Window Tinting' | 'Maintenance Wash';
  description: string;
  basePrice: number;
  durationMinutes: number;
  inventoryDeductions?: {
    inventoryItemId: string;
    quantity: number;
  }[];
  popular?: boolean;
}

export interface JobCard {
  id: string;
  jobCode: string; // e.g. "JOB-2026-0842"
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  vehicleId: string;
  vehiclePlate: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: number;
  vehicleColor: string;
  vehicleSegment: VehicleSegment;
  
  status: JobStatus;
  priority: 'normal' | 'high' | 'vip_express';
  bayNumber?: string;
  
  assignedTechnicianIds: string[];
  assignedTechnicianNames: string[];
  
  inventoryCheck: VehicleInventoryCheck;
  damageMarkers: DamageMarker[];
  photos: JobPhoto[];
  checklist: JobChecklistItem[];
  
  selectedServices: {
    serviceId: string;
    name: string;
    price: number;
    notes?: string;
  }[];
  customAddons: {
    id: string;
    name: string;
    price: number;
  }[];
  
  notes?: string;
  intakeAdvisor: string;
  createdAt: string;
  estimatedDeliveryDate: string;
  actualDeliveryDate?: string;
  
  // Timer for active technician tracking
  timerSecondsElapsed: number;
  isTimerRunning: boolean;
  lastTimerStartedAt?: string;
  
  subtotal: number;
  discount: number;
  taxAmount: number;
  totalAmount: number;
  invoiceId?: string;
  isPaid: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  vipTier: 'Standard' | 'Silver VIP' | 'Gold VIP' | 'Platinum Enthusiast';
  totalVisits: number;
  totalSpent: number;
  notes?: string;
  vehicles: VehicleSummary[];
  createdAt: string;
}

export interface VehicleSummary {
  id: string;
  plateNumber: string;
  make: string;
  model: string;
  year: number;
  color: string;
  segment: VehicleSegment;
  vinChassis?: string;
  istimaraExpiryDate: string; // Registration expiry
  lastServiceDate?: string;
}

export interface Vehicle extends VehicleSummary {
  customerId: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  pastJobCardIds: string[];
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: 'Ceramic Coating' | 'Polishing Compound' | 'PPF Roll' | 'Pads & Discs' | 'Chemical & Decon' | 'Interior Care' | 'Accessories';
  unit: 'bottles' | 'ml' | 'rolls' | 'pads' | 'liters' | 'pieces';
  currentStock: number;
  minThreshold: number;
  costPerUnit: number;
  location: string; // e.g. "Cabinet A-2", "PPF Bay Roll Rack"
  supplier: string;
  lastRestocked: string;
}

export type PaymentMethod = 'cash' | 'credit_card' | 'bank_transfer' | 'online_link' | 'split';

export interface PaymentRecord {
  id: string;
  invoiceId: string;
  amount: number;
  method: PaymentMethod;
  referenceNumber?: string;
  processedBy: string;
  timestamp: string;
  notes?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // "INV-2026-1092"
  jobCardId: string;
  jobCode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  vehiclePlate: string;
  vehicleMakeModel: string;
  
  items: {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  taxRatePercentage: number; // e.g. 5% or 15% VAT
  taxAmount: number;
  grandTotal: number;
  
  amountPaid: number;
  balanceDue: number;
  status: 'draft' | 'issued' | 'partially_paid' | 'paid' | 'cancelled';
  
  paymentRecords: PaymentRecord[];
  
  issuedDate: string;
  dueDate: string;
  paidDate?: string;
  notes?: string;
  terms: string;
}

export interface Technician {
  id: string;
  name: string;
  role: 'Master Detailer' | 'PPF Specialist' | 'Paint Correction Tech' | 'Intake & Wash Specialist' | 'QC Inspector';
  pin: string; // 4-digit quick floor pin
  avatar: string;
  phone: string;
  color: string;
  activeJobsCount: number;
  completedJobsMonth: number;
  efficiencyRating: number; // e.g. 98%
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  technicianId?: string;
}
