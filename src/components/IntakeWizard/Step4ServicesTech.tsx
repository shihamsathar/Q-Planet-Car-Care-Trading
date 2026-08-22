import React, { useState } from 'react';
import { 
  Sparkles, 
  Wrench, 
  DollarSign, 
  Clock, 
  Check, 
  Plus, 
  Trash2, 
  ShieldAlert, 
  Calendar, 
  Users, 
  Tag, 
  Percent,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ServiceItem, Technician } from '../../types';
import { formatQAR } from '../../data/brandInfo';

interface Step4Props {
  selectedServices: {
    serviceId: string;
    name: string;
    price: number;
    notes?: string;
  }[];
  updateSelectedServices: (services: Step4Props['selectedServices']) => void;
  customAddons: {
    id: string;
    name: string;
    price: number;
  }[];
  updateCustomAddons: (addons: Step4Props['customAddons']) => void;
  assignedTechnicians: string[]; // Technician IDs
  updateAssignedTechnicians: (techIds: string[]) => void;
  priority: 'normal' | 'high' | 'vip_express';
  updatePriority: (p: 'normal' | 'high' | 'vip_express') => void;
  bayNumber: string;
  updateBayNumber: (bay: string) => void;
  estimatedDeliveryDate: string;
  updateEstimatedDeliveryDate: (date: string) => void;
  discount: number;
  updateDiscount: (discount: number) => void;
  taxRate: number;
  updateTaxRate: (rate: number) => void;
}

const BAY_OPTIONS = [
  'Bay 1 - Clean Room (PPF & Coating)',
  'Bay 2 - Polish Studio (Paint Correction)',
  'Bay 3 - QC & Light Tunnel',
  'Wash Bay A - Decon & Foam Station',
  'Wash Bay B - Wheels & Undercarriage',
  'Staging Area VIP Bay'
];

export const Step4ServicesTech: React.FC<Step4Props> = ({
  selectedServices,
  updateSelectedServices,
  customAddons,
  updateCustomAddons,
  assignedTechnicians,
  updateAssignedTechnicians,
  priority,
  updatePriority,
  bayNumber,
  updateBayNumber,
  estimatedDeliveryDate,
  updateEstimatedDeliveryDate,
  discount,
  updateDiscount,
  taxRate,
  updateTaxRate
}) => {
  const { services, technicians, isDarkMode } = useApp();

  const [addonName, setAddonName] = useState('');
  const [addonPrice, setAddonPrice] = useState<number>(50);

  const toggleService = (service: ServiceItem) => {
    const exists = selectedServices.some(s => s.serviceId === service.id);
    if (exists) {
      updateSelectedServices(selectedServices.filter(s => s.serviceId !== service.id));
    } else {
      updateSelectedServices([
        ...selectedServices,
        {
          serviceId: service.id,
          name: service.name,
          price: service.basePrice
        }
      ]);
    }
  };

  const handleAddCustomAddon = () => {
    if (addonName.trim() && addonPrice > 0) {
      updateCustomAddons([
        ...customAddons,
        {
          id: `addon-${Date.now()}`,
          name: addonName.trim(),
          price: addonPrice
        }
      ]);
      setAddonName('');
      setAddonPrice(50);
    }
  };

  const removeAddon = (id: string) => {
    updateCustomAddons(customAddons.filter(a => a.id !== id));
  };

  const toggleTechnician = (techId: string) => {
    if (assignedTechnicians.includes(techId)) {
      updateAssignedTechnicians(assignedTechnicians.filter(id => id !== techId));
    } else {
      updateAssignedTechnicians([...assignedTechnicians, techId]);
    }
  };

  // Calculations
  const servicesSubtotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const addonsSubtotal = customAddons.reduce((sum, a) => sum + a.price, 0);
  const subtotal = servicesSubtotal + addonsSubtotal;
  const taxableAmount = Math.max(0, subtotal - discount);
  const taxAmount = (taxableAmount * taxRate) / 100;
  const totalAmount = taxableAmount + taxAmount;

  return (
    <div className="space-y-6">
      {/* 1. Service Packages Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Select Detailing & Protection Packages</span>
          </label>
          <span className="text-xs text-cyan-400 font-semibold">
            {selectedServices.length} Selected
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {services.map(srv => {
            const isSelected = selectedServices.some(s => s.serviceId === srv.id);
            return (
              <div
                key={srv.id}
                onClick={() => toggleService(srv)}
                className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyan-500/10 border-cyan-500/50 ring-1 ring-cyan-500/30 text-slate-100 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-xs">{srv.name}</span>
                      {srv.popular && (
                        <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                          Popular
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">{srv.category}</span>
                  </div>

                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    isSelected ? 'bg-cyan-500 text-white' : 'border border-slate-700 bg-slate-800'
                  }`}>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mb-3 line-clamp-2">
                  {srv.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
                  <span className="font-semibold text-slate-400 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>~{Math.round(srv.durationMinutes / 60)} hrs</span>
                  </span>
                  <span className="text-sm font-extrabold text-amber-400 font-mono">
                    {formatQAR(srv.basePrice)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Add-ons Creator */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
          <Tag className="w-4 h-4 text-amber-400" />
          <span>Custom Add-ons & Extra Requests</span>
        </h4>

        {/* Existing Add-ons List */}
        {customAddons.length > 0 && (
          <div className="space-y-2 mb-3">
            {customAddons.map(addon => (
              <div 
                key={addon.id}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-200">{addon.name}</span>
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-amber-400">{formatQAR(addon.price)}</span>
                  <button
                    type="button"
                    onClick={() => removeAddon(addon.id)}
                    className="p-1 rounded text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Input line */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add-on item (e.g., Alcantara Seat Treatment, Pet Hair Decon)"
            value={addonName}
            onChange={(e) => setAddonName(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
          <div className="relative w-32">
            <span className="absolute left-2.5 top-2 text-xs font-bold text-slate-500">QR</span>
            <input
              type="number"
              min="0"
              placeholder="Price"
              value={addonPrice || ''}
              onChange={(e) => setAddonPrice(parseFloat(e.target.value) || 0)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>
          <button
            type="button"
            onClick={handleAddCustomAddon}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold flex items-center space-x-1 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* 3. Priority, Bay & Technician Dispatch */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
          <Wrench className="w-4 h-4 text-cyan-400" />
          <span>Workshop Dispatch & Bay Routing</span>
        </h4>

        {/* Priority Selector */}
        <div>
          <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">Priority Level</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'normal', label: 'Normal Floor', color: 'border-slate-700 text-slate-300' },
              { id: 'high', label: 'High Priority', color: 'border-amber-500 text-amber-400' },
              { id: 'vip_express', label: 'VIP Express (Fast-Track)', color: 'border-purple-500 text-purple-300 font-bold' }
            ].map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => updatePriority(p.id as any)}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  priority === p.id
                    ? p.id === 'vip_express'
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 ring-2 ring-purple-500/30'
                      : p.id === 'high'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-800 border-slate-600 text-slate-100'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Assigned Work Bay</label>
            <select
              value={bayNumber}
              onChange={(e) => updateBayNumber(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
            >
              {BAY_OPTIONS.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Target Delivery Date</label>
            <div className="relative">
              <input
                type="date"
                value={estimatedDeliveryDate.split('T')[0] || ''}
                onChange={(e) => updateEstimatedDeliveryDate(`${e.target.value}T18:00:00Z`)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
              <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            </div>
          </div>
        </div>

        {/* Assigned Technicians */}
        <div>
          <label className="text-[11px] font-semibold text-slate-400 block mb-2">
            Assign Floor Technicians (Multi-Select)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {technicians.map(tech => {
              const isAssigned = assignedTechnicians.includes(tech.id);
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => toggleTechnician(tech.id)}
                  className={`p-2.5 rounded-xl border flex items-center space-x-2.5 transition-all text-left ${
                    isAssigned
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={tech.avatar}
                    alt={tech.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-700"
                  />
                  <div className="truncate">
                    <div className="font-bold text-xs text-slate-200 truncate">{tech.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{tech.role}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Financial Summary & Live Quotation */}
      <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30 shadow-2xl space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center justify-between">
          <span className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4" />
            <span>Instant Quotation & Cost Summary (QAR)</span>
          </span>
          <span className="text-[11px] font-mono text-slate-400">Live POS Calculator</span>
        </h4>

        <div className="space-y-2 pt-2 text-xs">
          <div className="flex justify-between text-slate-400">
            <span>Services & Add-ons Subtotal</span>
            <span className="font-mono font-bold text-slate-200">{formatQAR(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between text-slate-400">
            <div className="flex items-center space-x-2">
              <span>VIP Discount (QR)</span>
              <input
                type="number"
                min="0"
                value={discount || 0}
                onChange={(e) => updateDiscount(parseFloat(e.target.value) || 0)}
                className="w-24 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-right text-xs text-amber-400 font-mono"
              />
            </div>
            <span className="font-mono text-amber-400">-{formatQAR(discount)}</span>
          </div>

          <div className="flex items-center justify-between text-slate-400">
            <div className="flex items-center space-x-2">
              <span>VAT / Regional Tax (%)</span>
              <input
                type="number"
                min="0"
                max="30"
                value={taxRate}
                onChange={(e) => updateTaxRate(parseFloat(e.target.value) || 0)}
                className="w-14 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-right text-xs text-slate-200 font-mono"
              />
            </div>
            <span className="font-mono text-slate-300">{formatQAR(taxAmount)}</span>
          </div>

          <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
            <span className="font-bold text-sm text-white">Grand Total Estimated</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-amber-400">
              {formatQAR(totalAmount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
