import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Car, 
  Phone, 
  Mail, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  AlertTriangle, 
  ChevronRight, 
  Clock, 
  CheckCircle2,
  FileText,
  X,
  Printer,
  Download,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Customer, VehicleSummary, VehicleSegment } from '../../types';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { QatarPlateSelector } from '../Common/QatarPlateSelector';
import { BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { exportToCSV, printFormattedHtml } from '../../utils/exportAndPrintUtils';

export const CustomerRegistry: React.FC = () => {
  const { 
    customers, 
    addCustomer, 
    setSelectedCustomer, 
    setSelectedJobCard,
    jobCards, 
    isDarkMode 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);

  // New Customer Form State
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustAddress, setNewCustAddress] = useState('');
  const [newCustVip, setNewCustVip] = useState<Customer['vipTier']>('Standard');
  const [newCustNotes, setNewCustNotes] = useState('');
  
  // Initial Vehicle
  const [newPlate, setNewPlate] = useState('');
  const [newMake, setNewMake] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newYear, setNewYear] = useState(2024);
  const [newColor, setNewColor] = useState('');
  const [newSegment, setNewSegment] = useState<VehicleSegment>('Sedan');
  const [newIstimara, setNewIstimara] = useState('2027-01-01');

  const filteredCustomers = customers.filter(c => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      c.name.toLowerCase().includes(query) ||
      c.phone.includes(query) ||
      c.vehicles.some(v => v.plateNumber.toLowerCase().includes(query) || v.make.toLowerCase().includes(query));

    const matchesTier = tierFilter === 'all' || c.vipTier === tierFilter;
    return matchesQuery && matchesTier;
  });

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim() || !newCustPhone.trim()) return;

    const initialVehicles: VehicleSummary[] = newPlate.trim() ? [{
      id: `veh-${Date.now()}`,
      plateNumber: newPlate.trim(),
      make: newMake.trim() || 'Custom Make',
      model: newModel.trim() || 'Vehicle',
      year: newYear,
      color: newColor.trim() || 'Factory Spec',
      segment: newSegment,
      istimaraExpiryDate: newIstimara
    }] : [];

    addCustomer({
      name: newCustName.trim(),
      phone: newCustPhone.trim(),
      email: newCustEmail.trim() || `${newCustName.toLowerCase().replace(/\s+/g, '')}@client.com`,
      address: newCustAddress.trim(),
      vipTier: newCustVip,
      notes: newCustNotes.trim(),
      vehicles: initialVehicles
    });

    setIsAddCustomerOpen(false);
    // Reset
    setNewCustName('');
    setNewCustPhone('');
    setNewPlate('');
    setNewMake('');
    setNewModel('');
  };

  const getDaysUntilExpiry = (expiryDateStr: string) => {
    const expiry = new Date(expiryDateStr).getTime();
    const now = new Date('2026-08-21').getTime();
    return Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
  };

  // 1. Export CRM & Vehicle Fleet to CSV
  const handleExportCustomersCSV = () => {
    const headers = [
      'Customer Name',
      'Contact Phone',
      'Email',
      'VIP Tier',
      'Address',
      'Total Visits',
      'Total Spent (QAR)',
      'Vehicles Count',
      'Vehicles List',
      'Notes'
    ];

    const rows = filteredCustomers.map(c => [
      c.name,
      c.phone,
      c.email,
      c.vipTier,
      c.address || '',
      c.totalVisits,
      c.totalSpent,
      c.vehicles.length,
      c.vehicles.map(v => `${v.plateNumber} (${v.make} ${v.model} ${v.year})`).join('; '),
      c.notes || ''
    ]);

    exportToCSV([headers, ...rows], `qplanet_crm_customers_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // 2. Print Customer & Fleet Directory
  const handlePrintCustomerDirectory = () => {
    const reportHtml = `
      <div class="header">
        <div>
          <div class="brand-title">QPLANETCAR AUTO CARE</div>
          <div class="brand-sub">Client & VIP Vehicle Fleet Directory • State of Qatar</div>
        </div>
        <div style="text-align: right;">
          <span class="badge badge-maroon">CRM Directory</span>
          <div style="font-size: 11px; color: #64748b; margin-top: 4px;">
            Total Records: ${filteredCustomers.length} Clients
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Phone</th>
            <th>VIP Tier</th>
            <th>Registered Vehicles</th>
            <th class="text-right">Visits</th>
            <th class="text-right">Total Spent</th>
          </tr>
        </thead>
        <tbody>
          ${filteredCustomers.map(c => `
            <tr>
              <td style="font-weight: 700;">${c.name}</td>
              <td class="font-mono">${c.phone}</td>
              <td><span class="badge badge-maroon" style="background:#0f172a;">${c.vipTier}</span></td>
              <td>
                ${c.vehicles.map(v => `
                  <div><strong class="font-mono">${v.plateNumber}</strong>: ${v.make} ${v.model} (${v.year})</div>
                `).join('')}
              </td>
              <td class="text-right font-mono">${c.totalVisits}</td>
              <td class="text-right font-mono font-bold" style="color: #15803d;">${formatQAR(c.totalSpent)} QAR</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="footer">
        ${BRAND_INFO.legalName} • Confidential Client Record • State of Qatar
      </div>
    `;
    printFormattedHtml(reportHtml, `QPlanet_Customer_Directory_${new Date().toISOString().split('T')[0]}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <Users className="w-6 h-6 text-cyan-400" />
            <span>CRM & Vehicle Fleet Registry</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Client profiles, multi-car garages, Istimara registration tracker & historical timelines
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrintCustomerDirectory}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow flex items-center space-x-1.5 transition-colors"
            title="Print client and fleet directory"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print Directory</span>
          </button>

          <button
            type="button"
            onClick={handleExportCustomersCSV}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow flex items-center space-x-1.5 transition-colors"
            title="Export CRM database to CSV spreadsheet"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export Fleet (.CSV)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddCustomerOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4" />
            <span>Register New Client</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by client name, mobile (+974), plate (e.g. QAT 8821, QAT-SPL)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center space-x-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase mr-1">VIP Tier:</span>
          {['all', 'Platinum Enthusiast', 'Gold VIP', 'Silver VIP', 'Standard'].map(tier => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                tierFilter === tier
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {tier === 'all' ? 'All' : tier.replace(' VIP', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Customer Directory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCustomers.map(customer => {
          const customerJobs = jobCards.filter(j => j.customerId === customer.id);

          return (
            <div
              key={customer.id}
              className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl space-y-4"
            >
              {/* Header: Name, VIP Tier, Spend */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-extrabold text-base text-white">{customer.name}</h3>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                      customer.vipTier === 'Platinum Enthusiast' 
                        ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                        : customer.vipTier === 'Gold VIP'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-amber-500/10 text-amber-300'
                    }`}>
                      {customer.vipTier}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center space-x-1">
                      <Phone className="w-3 h-3 text-slate-500" />
                      <span>{customer.phone}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Mail className="w-3 h-3 text-slate-500" />
                      <span>{customer.email}</span>
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black font-mono text-amber-400">
                    {formatQAR(customer.totalSpent)}
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-500">
                    {customer.totalVisits} Visits Logged
                  </span>
                </div>
              </div>

              {/* Garaged Vehicles Section with Istimara Warning Badges */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Registered Garage ({customer.vehicles.length} Vehicles)
                </span>

                <div className="space-y-2">
                  {customer.vehicles.map(veh => {
                    const daysLeft = getDaysUntilExpiry(veh.istimaraExpiryDate);
                    const isExpiringSoon = daysLeft <= 30;

                    return (
                      <div
                        key={veh.id}
                        className="p-3 rounded-2xl bg-slate-950 border border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center space-x-3">
                          <QatarPlateBadge plate={veh.plateNumber} size="sm" />
                          <div>
                            <div className="font-bold text-slate-200 text-xs">
                              {veh.make} {veh.model} ({veh.year})
                            </div>
                            <div className="text-[10px] text-slate-500">
                              Finish: {veh.color} • Segment: {veh.segment}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center space-x-1 ${
                            isExpiringSoon 
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                              : 'bg-slate-900 text-slate-400'
                          }`}>
                            {isExpiringSoon && <AlertTriangle className="w-3 h-3 text-amber-400" />}
                            <span>Istimara: {daysLeft}d left</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Customer Notes */}
              {customer.notes && (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs text-slate-400">
                  <span className="font-bold text-slate-300">Preferences: </span>
                  {customer.notes}
                </div>
              )}

              {/* Timeline & Actions Footer */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{customerJobs.length} active/past job cards</span>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={`https://wa.me/${customer.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(customer.name)},%20Apex%20Auto%20Detailing%20team%20is%20at%20your%20service.`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 transition-colors"
                    title="Send WhatsApp message"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>

                  {customerJobs.length > 0 && (
                    <button
                      onClick={() => setSelectedJobCard(customerJobs[0])}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center space-x-1"
                    >
                      <span>Latest Job</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Customer Modal */}
      {isAddCustomerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <Users className="w-5 h-5 text-cyan-400" />
                <span>Register New Client & Vehicle</span>
              </h3>
              <button onClick={() => setIsAddCustomerOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sultan Al-Qasimi"
                    value={newCustName}
                    onChange={(e) => setNewCustName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Mobile / WhatsApp (Qatar) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+974 5500 0000"
                    value={newCustPhone}
                    onChange={(e) => setNewCustPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">VIP Tier</label>
                  <select
                    value={newCustVip}
                    onChange={(e) => setNewCustVip(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option value="Standard">Standard</option>
                    <option value="Silver VIP">Silver VIP</option>
                    <option value="Gold VIP">Gold VIP</option>
                    <option value="Platinum Enthusiast">Platinum Enthusiast</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="client@mail.com"
                    value={newCustEmail}
                    onChange={(e) => setNewCustEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
                  Initial Vehicle Details & Qatar Plate
                </span>
                
                {/* Qatar Plate Selector Component with English Dropdown & Manual Input */}
                <QatarPlateSelector
                  value={newPlate}
                  onChange={(plate) => setNewPlate(plate)}
                  isDarkMode={true}
                  label="Initial Vehicle License Plate *"
                  required={false}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Make</label>
                    <input
                      type="text"
                      placeholder="Porsche / Nissan / Toyota"
                      value={newMake}
                      onChange={(e) => setNewMake(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Model</label>
                    <input
                      type="text"
                      placeholder="911 GT3 RS / Patrol / Land Cruiser"
                      value={newModel}
                      onChange={(e) => setNewModel(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddCustomerOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20"
                >
                  Save Client & Fleet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
