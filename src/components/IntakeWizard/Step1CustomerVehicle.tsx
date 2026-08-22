import React, { useState } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  Car, 
  Calendar, 
  Search, 
  Check, 
  Plus, 
  ShieldCheck,
  Hash
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Customer, VehicleSegment } from '../../types';
import { VehicleMakeModelSelector } from '../Common/VehicleMakeModelSelector';
import { QatarPlateSelector } from '../Common/QatarPlateSelector';

interface Step1Props {
  formData: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    vehicleId: string;
    vehiclePlate: string;
    vehicleMake: string;
    vehicleModel: string;
    vehicleYear: number;
    vehicleColor: string;
    vehicleSegment: VehicleSegment;
    vinChassis: string;
    istimaraExpiryDate: string;
  };
  updateFormData: (fields: Partial<Step1Props['formData']>) => void;
}

const VEHICLE_SEGMENTS: { id: VehicleSegment; label: string; icon: string }[] = [
  { id: 'Sedan', label: 'Sedan', icon: '🚗' },
  { id: 'Coupe', label: 'Coupe / Sport', icon: '🏎️' },
  { id: 'SUV', label: 'SUV / 4x4', icon: '🚙' },
  { id: 'Truck', label: 'Truck / Pickup', icon: '🛻' },
  { id: 'Exotic / Supercar', label: 'Exotic / Supercar', icon: '⚡' },
  { id: 'Van', label: 'Van / MPV', icon: '🚐' },
  { id: 'Motorcycle', label: 'Motorcycle', icon: '🏍️' }
];

export const Step1CustomerVehicle: React.FC<Step1Props> = ({ formData, updateFormData }) => {
  const { customers, isDarkMode } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

  const filteredCustomers = searchTerm.trim() 
    ? customers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone.includes(searchTerm) ||
        c.vehicles.some(v => v.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : [];

  const handleSelectCustomer = (customer: Customer) => {
    const primaryVehicle = customer.vehicles[0];
    updateFormData({
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      vehicleId: primaryVehicle?.id || `veh-${Date.now()}`,
      vehiclePlate: primaryVehicle?.plateNumber || '',
      vehicleMake: primaryVehicle?.make || '',
      vehicleModel: primaryVehicle?.model || '',
      vehicleYear: primaryVehicle?.year || 2024,
      vehicleColor: primaryVehicle?.color || '',
      vehicleSegment: primaryVehicle?.segment || 'Sedan',
      vinChassis: primaryVehicle?.vinChassis || '',
      istimaraExpiryDate: primaryVehicle?.istimaraExpiryDate || '2027-01-01'
    });
    setShowCustomerDropdown(false);
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      {/* Auto-Complete Quick Lookup */}
      <div className="relative">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          Fast Customer / Plate Auto-Complete
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by phone, name, or plate number (e.g. DXB, 911, +971...)"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowCustomerDropdown(true);
            }}
            onFocus={() => setShowCustomerDropdown(true)}
            className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-medium transition-all ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400' 
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-cyan-600'
            }`}
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
        </div>

        {/* Dropdown Suggestions */}
        {showCustomerDropdown && filteredCustomers.length > 0 && (
          <div 
            className={`absolute left-0 right-0 mt-2 rounded-2xl shadow-2xl border p-2 z-30 max-h-60 overflow-y-auto ${
              isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {filteredCustomers.map(c => (
              <button
                key={c.id}
                onClick={() => handleSelectCustomer(c)}
                className="w-full text-left p-2.5 rounded-xl hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition-all flex items-center justify-between mb-1"
              >
                <div>
                  <div className="font-bold text-xs flex items-center space-x-2">
                    <span>{c.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-semibold">
                      {c.vipTier}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {c.phone} • {c.vehicles.map(v => `${v.plateNumber} (${v.make} ${v.model})`).join(', ')}
                  </div>
                </div>
                <Check className="w-4 h-4 text-cyan-400" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Customer Info Fields */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
          <User className="w-4 h-4" />
          <span>Customer Identification</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Customer Full Name *</label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Sheikh / Client Name"
                value={formData.customerName}
                onChange={(e) => updateFormData({ customerName: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Mobile / WhatsApp No. *</label>
            <div className="relative">
              <input
                type="tel"
                required
                placeholder="+971 50 123 4567"
                value={formData.customerPhone}
                onChange={(e) => updateFormData({ customerPhone: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                placeholder="client@domain.com"
                value={formData.customerEmail}
                onChange={(e) => updateFormData({ customerEmail: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Specification Fields */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
          <Car className="w-4 h-4" />
          <span>Vehicle Registry & Details</span>
        </h4>

        {/* Visual Segment Selector */}
        <div>
          <label className="text-[11px] font-semibold text-slate-400 block mb-2">
            Vehicle Category / Segment *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {VEHICLE_SEGMENTS.map(seg => (
              <button
                key={seg.id}
                type="button"
                onClick={() => updateFormData({ vehicleSegment: seg.id })}
                className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                  formData.vehicleSegment === seg.id
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300 ring-2 ring-cyan-500/40 shadow-lg shadow-cyan-500/20'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="text-xl mb-1">{seg.icon}</span>
                <span className="text-[11px] font-bold truncate w-full">{seg.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Searchable Make & Model Dropdown with Add Custom Option */}
        <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
          <VehicleMakeModelSelector
            selectedMake={formData.vehicleMake}
            selectedModel={formData.vehicleModel}
            selectedSegment={formData.vehicleSegment}
            onMakeChange={(make) => updateFormData({ vehicleMake: make })}
            onModelChange={(model) => updateFormData({ vehicleModel: model })}
            onSegmentChange={(segment) => updateFormData({ vehicleSegment: segment })}
            isDarkMode={isDarkMode}
          />
        </div>

        {/* Qatar-Introduced License Plate Selector with Styles & Presets */}
        <QatarPlateSelector
          value={formData.vehiclePlate}
          onChange={(plate) => updateFormData({ vehiclePlate: plate })}
          isDarkMode={isDarkMode}
          label="Qatar License Plate Registration *"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Make Confirmation</label>
            <input
              type="text"
              readOnly
              value={formData.vehicleMake || 'Select make above...'}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-amber-300 font-semibold focus:outline-none cursor-default"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Model Confirmation</label>
            <input
              type="text"
              readOnly
              value={formData.vehicleModel || 'Select model above...'}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-amber-300 font-semibold focus:outline-none cursor-default"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Model Year</label>
            <input
              type="number"
              min="1970"
              max="2027"
              value={formData.vehicleYear}
              onChange={(e) => updateFormData({ vehicleYear: parseInt(e.target.value) || 2024 })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Paint Color / Finish</label>
            <input
              type="text"
              placeholder="e.g. Python Green, Satin Black"
              value={formData.vehicleColor}
              onChange={(e) => updateFormData({ vehicleColor: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">VIN / Chassis No.</label>
            <input
              type="text"
              placeholder="17-Digit VIN"
              value={formData.vinChassis}
              onChange={(e) => updateFormData({ vinChassis: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-amber-400 block mb-1">Istimara / Reg Expiry</label>
            <div className="relative">
              <input
                type="date"
                value={formData.istimaraExpiryDate}
                onChange={(e) => updateFormData({ istimaraExpiryDate: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <Calendar className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
