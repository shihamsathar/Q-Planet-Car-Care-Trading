import React, { useState } from 'react';
import { 
  X, 
  Car, 
  User, 
  Phone, 
  Calendar, 
  DollarSign, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  Camera, 
  Layers, 
  Fuel, 
  ShieldCheck, 
  Sparkles, 
  Printer, 
  Share2, 
  MessageSquare, 
  AlertTriangle,
  Play,
  Pause,
  FileText,
  Plus,
  Download,
  FileSpreadsheet,
  KeyRound
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CarBlueprintCanvas } from '../IntakeWizard/CarBlueprintCanvas';
import { JobStatus } from '../../types';
import { CameraCaptureModal } from '../Common/CameraCaptureModal';
import { QPlanetLogo } from '../Common/QPlanetLogo';
import { BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { 
  printFormattedHtml, 
  generateJobCardHtml, 
  downloadFile, 
  exportToCSV 
} from '../../utils/exportAndPrintUtils';

export const JobCardDetailModal: React.FC = () => {
  const { 
    selectedJobCard, 
    setSelectedJobCard, 
    updateJobStatus, 
    toggleJobTimer, 
    toggleChecklistItem, 
    addDamageMarker, 
    removeDamageMarker, 
    addJobPhoto,
    createInvoiceForJob,
    setSelectedInvoice,
    setActiveTab,
    isDarkMode 
  } = useApp();

  const [activeTabName, setActiveTabName] = useState<'blueprint' | 'photos' | 'checklist' | 'inventory' | 'billing' | 'print'>('blueprint');
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

  if (!selectedJobCard) return null;

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleGenerateInvoice = () => {
    const invoice = createInvoiceForJob(selectedJobCard);
    setSelectedJobCard(null);
    setSelectedInvoice(invoice);
    setActiveTab('invoicing');
  };

  const handleWhatsAppUpdate = () => {
    const text = encodeURIComponent(
      `Hello ${selectedJobCard.customerName}, this is QPlanetCar Auto Care Qatar. Your vehicle ${selectedJobCard.vehicleMake} ${selectedJobCard.vehicleModel} (${selectedJobCard.vehiclePlate}) is currently in stage: [${selectedJobCard.status.toUpperCase().replace('_', ' ')}]. Estimated completion: ${new Date(selectedJobCard.estimatedDeliveryDate).toLocaleDateString()}. Thank you!`
    );
    window.open(`https://wa.me/${selectedJobCard.customerPhone.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  // 1. Direct formatted print for Job Card
  const handlePrintJobCard = () => {
    if (!selectedJobCard) return;
    printFormattedHtml(generateJobCardHtml(selectedJobCard), `JobCard_${selectedJobCard.jobCode}`);
  };

  // 2. Download Job Card as HTML Document
  const handleDownloadJobCardHtml = () => {
    if (!selectedJobCard) return;
    downloadFile(
      generateJobCardHtml(selectedJobCard),
      `QPlanetCar_JobCard_${selectedJobCard.jobCode}.html`,
      'text/html;charset=utf-8'
    );
  };

  // 3. Download Job Card JSON data
  const handleDownloadJobCardJson = () => {
    if (!selectedJobCard) return;
    downloadFile(
      JSON.stringify(selectedJobCard, null, 2),
      `QPlanetCar_JobCard_${selectedJobCard.jobCode}.json`,
      'application/json;charset=utf-8'
    );
  };

  // 4. Export Defect Markers & Scope to CSV
  const handleExportDamageCSV = () => {
    if (!selectedJobCard) return;
    const headers = ['Job Code', 'Plate', 'Defect Type', 'Severity', 'Vehicle View', 'Notes', 'Reported At'];
    const rows = (selectedJobCard.damageMarkers || []).map(m => [
      selectedJobCard.jobCode,
      selectedJobCard.vehiclePlate,
      m.type,
      m.severity,
      m.view,
      m.notes || '',
      m.createdAt || selectedJobCard.createdAt
    ]);
    exportToCSV([headers, ...rows], `job_defects_${selectedJobCard.jobCode}.csv`);
  };

  // 5. Print Quick Gate Pass Slip & Key Tag
  const handlePrintGatePass = () => {
    if (!selectedJobCard) return;
    const slipHtml = `
      <div style="width: 80mm; margin: 0 auto; padding: 10px; border: 2px solid #8A1538; border-radius: 8px; font-family: sans-serif; text-align: center;">
        <div style="font-weight: 900; font-size: 16px; color: #8A1538;">QPLANETCAR AUTO CARE</div>
        <div style="font-size: 10px; color: #475569; font-weight: 700; text-transform: uppercase; margin-bottom: 6px;">Workshop Bay & Gate Security Pass</div>
        
        <div style="background: #f1f5f9; padding: 6px; border-radius: 4px; margin: 6px 0;">
          <div style="font-size: 9px; color: #64748b; font-weight: 700;">REGISTRATION PLATE</div>
          <div style="font-size: 18px; font-weight: 900; color: #0f172a;">${selectedJobCard.vehiclePlate}</div>
          <div style="font-size: 11px; font-weight: 700; color: #334155;">${selectedJobCard.vehicleMake} ${selectedJobCard.vehicleModel} (${selectedJobCard.vehicleYear})</div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 10px; text-align: left; margin: 8px 0;">
          <div><strong>JOB CODE:</strong> ${selectedJobCard.jobCode}</div>
          <div><strong>BAY:</strong> ${selectedJobCard.bayNumber || 'Bay 01'}</div>
          <div><strong>CLIENT:</strong> ${selectedJobCard.customerName}</div>
          <div><strong>PHONE:</strong> ${selectedJobCard.customerPhone}</div>
          <div><strong>STATUS:</strong> ${selectedJobCard.status.toUpperCase()}</div>
          <div><strong>DATE:</strong> ${new Date().toLocaleDateString()}</div>
        </div>

        <div style="border-top: 1px dashed #cbd5e1; margin-top: 8px; padding-top: 6px; font-size: 9px; color: #64748b;">
          Authorized Vehicle Release / Workshop Movement Tag
        </div>
      </div>
    `;
    printFormattedHtml(slipHtml, `GatePass_${selectedJobCard.vehiclePlate}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-lg animate-in fade-in duration-150">
      <div 
        className={`w-full max-w-5xl h-[94vh] sm:h-[90vh] rounded-3xl shadow-2xl border flex flex-col overflow-hidden ${
          isDarkMode 
            ? 'bg-slate-950 border-slate-800 text-slate-100' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Modal Top Header */}
        <div className="px-5 py-4 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-amber-400 font-bold">{selectedJobCard.jobCode}</span>
                <QatarPlateBadge plate={selectedJobCard.vehiclePlate} size="sm" />
                {selectedJobCard.priority === 'vip_express' && (
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/40">
                    VIP Express
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedJobCard.vehicleMake} {selectedJobCard.vehicleModel} ({selectedJobCard.vehicleYear}) • Client: {selectedJobCard.customerName}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* WhatsApp Share Button */}
            <button
              onClick={handleWhatsAppUpdate}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center space-x-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp Update</span>
            </button>

            <button
              onClick={() => setSelectedJobCard(null)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Operations Bar (Stage Switcher & Stopwatch) */}
        <div className="px-5 py-3 bg-slate-900/90 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-400">Stage:</span>
            <select
              value={selectedJobCard.status}
              onChange={(e) => updateJobStatus(selectedJobCard.id, e.target.value as JobStatus)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-cyan-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="intake">1. Intake & Check</option>
              <option value="wash_decon">2. Wash & Decon</option>
              <option value="paint_correction">3. Paint Correction</option>
              <option value="coating_ppf">4. Coating / PPF</option>
              <option value="qc_check">5. QC & Final Inspection</option>
              <option value="ready">6. Ready for Delivery</option>
              <option value="delivered">7. Delivered & Archived</option>
            </select>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-400">Floor Timer:</span>
              <button
                onClick={() => toggleJobTimer(selectedJobCard.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center space-x-1.5 ${
                  selectedJobCard.isTimerRunning
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {selectedJobCard.isTimerRunning ? <Pause className="w-3.5 h-3.5 text-emerald-400" /> : <Play className="w-3.5 h-3.5" />}
                <span>{formatTimer(selectedJobCard.timerSecondsElapsed)}</span>
              </button>
            </div>

            <button
              onClick={handleGenerateInvoice}
              className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center space-x-1.5 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{selectedJobCard.invoiceId ? 'View Invoice' : 'Generate Invoice'}</span>
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-5 border-b border-slate-800/80 bg-slate-950 flex space-x-2 overflow-x-auto">
          {[
            { id: 'blueprint', label: 'Damage Blueprint', icon: Layers, count: selectedJobCard.damageMarkers.length },
            { id: 'photos', label: 'Before/After Photos', icon: Camera, count: selectedJobCard.photos.length },
            { id: 'checklist', label: 'Quality Checkpoints', icon: CheckCircle2, count: selectedJobCard.checklist.filter(c => c.isCompleted).length },
            { id: 'inventory', label: 'Fuel & Custody', icon: Fuel },
            { id: 'billing', label: 'Services & POS Total', icon: DollarSign },
            { id: 'print', label: 'Printable Job Sheet', icon: Printer }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabName(tab.id as any)}
                className={`py-3 px-3 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition-all ${
                  activeTabName === tab.id
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          
          {/* 1. DAMAGE BLUEPRINT */}
          {activeTabName === 'blueprint' && (
            <div className="space-y-4">
              <CarBlueprintCanvas
                markers={selectedJobCard.damageMarkers}
                onAddMarker={(marker) => addDamageMarker(selectedJobCard.id, marker)}
                onRemoveMarker={(id) => removeDamageMarker(selectedJobCard.id, id)}
              />

              {/* Tagged List */}
              {selectedJobCard.damageMarkers.length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Recorded Defect Logs ({selectedJobCard.damageMarkers.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedJobCard.damageMarkers.map((marker, idx) => (
                      <div key={marker.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start justify-between text-xs">
                        <div>
                          <div className="font-bold text-slate-200">
                            #{idx + 1} • {marker.type} ({marker.severity})
                          </div>
                          <p className="text-slate-400 text-[11px] mt-0.5">
                            {marker.notes || 'No extra notes'} • View: {marker.view}
                          </p>
                        </div>
                        <button
                          onClick={() => removeDamageMarker(selectedJobCard.id, marker.id)}
                          className="text-red-400 hover:text-red-300 text-xs p-1"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. PHOTOS GALLERY */}
          {activeTabName === 'photos' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-2">
                    <Camera className="w-4 h-4" />
                    <span>Visual Detailing & Repair Media ({selectedJobCard.photos.length} Captured)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Use your phone or tablet camera or upload high-res images to log polishing and PPF milestones.
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => setIsCameraModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 active:scale-95 transition-transform"
                >
                  <Camera className="w-4 h-4" />
                  <span>Snap Live Photo / Upload</span>
                </button>
              </div>

              {selectedJobCard.photos.length === 0 ? (
                <div className="py-16 text-center text-slate-500 bg-slate-900/40 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-300">No Inspection Photos Logged</p>
                    <p className="text-xs text-slate-500 mt-1">Tap the button above to launch camera or upload photos from your phone or tablet.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCameraModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold transition-colors"
                  >
                    Open Live Camera
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedJobCard.photos.map(p => (
                    <div key={p.id} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg group">
                      <div className="relative aspect-[16/10] bg-slate-950">
                        <img src={p.url} alt={p.zone} className="w-full h-full object-cover" />
                        <span className={`absolute top-2 left-2 text-[10px] uppercase font-black px-2 py-0.5 rounded-md ${
                          p.stage === 'before' ? 'bg-amber-500 text-slate-950' : p.stage === 'after' ? 'bg-emerald-500 text-slate-950' : 'bg-cyan-500 text-slate-950'
                        }`}>
                          {p.stage.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="p-3">
                        <div className="font-bold text-xs text-white">{p.zone}</div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{p.caption || 'No caption provided'}</p>
                        <div className="text-[10px] text-slate-500 mt-2">
                          Captured by {p.uploadedBy} • {new Date(p.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. CHECKPOINTS */}
          {activeTabName === 'checklist' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Quality Inspection Checkpoints
              </h4>
              <div className="space-y-2">
                {selectedJobCard.checklist.map(item => (
                  <div
                    key={item.id}
                    onClick={() => toggleChecklistItem(selectedJobCard.id, item.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
                      item.isCompleted
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                        item.isCompleted ? 'bg-emerald-500 text-slate-950' : 'border border-slate-700 bg-slate-800'
                      }`}>
                        {item.isCompleted && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className={`text-xs font-bold ${item.isCompleted ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                          {item.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {item.category} {item.completedBy && `• Completed by ${item.completedBy}`}
                        </div>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      item.isCompleted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {item.isCompleted ? 'Passed' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. FUEL & INVENTORY */}
          {activeTabName === 'inventory' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                  <Fuel className="w-4 h-4 text-cyan-400" />
                  <span>Intake Fuel Level: {selectedJobCard.inventoryCheck.fuelLevel}%</span>
                </h4>
                <div className="h-4 w-full rounded-xl bg-slate-950 p-0.5 border border-slate-800 overflow-hidden">
                  <div 
                    className="h-full rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-500"
                    style={{ width: `${selectedJobCard.inventoryCheck.fuelLevel}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Vehicle Belongings Check</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {[
                    { label: 'Spare Wheel', val: selectedJobCard.inventoryCheck.spareWheel },
                    { label: 'Tool Kit & Jack', val: selectedJobCard.inventoryCheck.toolKitJack },
                    { label: 'Floor Mats', val: selectedJobCard.inventoryCheck.floorMats },
                    { label: 'Fragrance Clip', val: selectedJobCard.inventoryCheck.fragranceClip },
                    { label: 'Dashcam Installed', val: selectedJobCard.inventoryCheck.dashcamInstalled },
                    { label: 'Personal Belongings Cleared', val: selectedJobCard.inventoryCheck.personalBelongingsRemoved }
                  ].map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-300">{item.label}</span>
                      <span className={`font-bold ${item.val ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {item.val ? 'YES' : 'NO'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. SERVICES & BILLING */}
          {activeTabName === 'billing' && (
            <div className="space-y-4">
              <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Itemized Detailing Packages & Add-ons (QAR)
                </h4>
                
                <div className="divide-y divide-slate-800 space-y-2 text-xs">
                  {selectedJobCard.selectedServices.map(s => (
                    <div key={s.serviceId} className="pt-2 flex justify-between">
                      <span className="font-semibold text-slate-200">{s.name}</span>
                      <span className="font-mono font-bold text-amber-400">{formatQAR(s.price)}</span>
                    </div>
                  ))}
                  {selectedJobCard.customAddons.map(a => (
                    <div key={a.id} className="pt-2 flex justify-between">
                      <span className="font-semibold text-slate-200">{a.name} (Add-on)</span>
                      <span className="font-mono font-bold text-amber-400">{formatQAR(a.price)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatQAR(selectedJobCard.subtotal)}</span>
                  </div>
                  {selectedJobCard.discount > 0 && (
                    <div className="flex justify-between text-amber-400">
                      <span>Discount</span>
                      <span className="font-mono">-{formatQAR(selectedJobCard.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>VAT / Regional Tax</span>
                    <span className="font-mono">{formatQAR(selectedJobCard.taxAmount)}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                    <span className="font-bold text-sm text-white">Grand Total</span>
                    <span className="text-xl font-black font-mono text-amber-400">
                      {formatQAR(selectedJobCard.totalAmount)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleGenerateInvoice}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/25 flex items-center justify-center space-x-2 transition-all mt-3"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Open Billing / Process Payment</span>
                </button>
              </div>
            </div>
          )}

          {/* 6. PRINTABLE JOB SHEET */}
          {activeTabName === 'print' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800 gap-3">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Official Workshop Job Card Sheet & Export Tools
                  </h4>
                  <p className="text-xs text-slate-400">
                    A4-compliant printable document, offline HTML download, defect CSV export, and gate pass.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrintJobCard}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md flex items-center space-x-1.5 active:scale-95 transition-all"
                    title="Open print dialog with formatted A4 Job Card"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Job Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadJobCardHtml}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center space-x-1.5 transition-all"
                    title="Download offline-ready HTML / PDF format"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Download (.HTML)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportDamageCSV}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center space-x-1.5 transition-all"
                    title="Export Defect & Inspection Log to CSV"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Defects (.CSV)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintGatePass}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center space-x-1.5 transition-all"
                    title="Print vehicle gate pass & technician key tag"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                    <span>Gate Pass</span>
                  </button>
                </div>
              </div>

              {/* Printable Document Canvas (Crisp White / High Contrast Paper Theme) */}
              <div className="p-6 sm:p-8 bg-white text-slate-900 rounded-3xl border border-slate-300 shadow-xl print:shadow-none print:border-none print:m-0 print:p-4 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b-2 border-slate-900 gap-4">
                  <div className="flex items-center space-x-3">
                    <QPlanetLogo size="lg" isDarkMode={false} />
                  </div>

                  <div className="text-left sm:text-right text-xs text-slate-600">
                    <div className="font-mono font-bold text-sm text-slate-900 uppercase">
                      JOB CARD: {selectedJobCard.jobCode}
                    </div>
                    <div>Date: {new Date(selectedJobCard.createdAt).toLocaleDateString()}</div>
                    <div>Est. Delivery: {new Date(selectedJobCard.estimatedDeliveryDate).toLocaleDateString()}</div>
                    <div>Floor Bay: {selectedJobCard.bayNumber || 'Main Bay'}</div>
                  </div>
                </div>

                {/* Customer & Vehicle Info Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Client Name</span>
                    <span className="font-bold text-slate-900 text-sm">{selectedJobCard.customerName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Contact Phone</span>
                    <span className="font-mono font-semibold text-slate-800">{selectedJobCard.customerPhone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Vehicle Plate</span>
                    <div className="pt-1">
                      <QatarPlateBadge plate={selectedJobCard.vehiclePlate} size="sm" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Make & Model</span>
                    <span className="font-bold text-slate-900">{selectedJobCard.vehicleMake} {selectedJobCard.vehicleModel} ({selectedJobCard.vehicleYear})</span>
                  </div>
                </div>

                {/* Booked Services */}
                <div>
                  <h5 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2">
                    Required Detailing & Treatment Scope
                  </h5>
                  <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                        <tr>
                          <th className="p-2.5">Service Description</th>
                          <th className="p-2.5">Category</th>
                          <th className="p-2.5 text-right">Price (QAR)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedJobCard.selectedServices.map(s => (
                          <tr key={s.serviceId}>
                            <td className="p-2.5 font-semibold text-slate-900">{s.name}</td>
                            <td className="p-2.5 text-slate-600 capitalize">{s.category}</td>
                            <td className="p-2.5 text-right font-mono font-bold text-slate-900">{formatQAR(s.price)}</td>
                          </tr>
                        ))}
                        {selectedJobCard.customAddons.map(a => (
                          <tr key={a.id}>
                            <td className="p-2.5 font-semibold text-slate-900">{a.name} (Custom Add-on)</td>
                            <td className="p-2.5 text-slate-600">Add-on</td>
                            <td className="p-2.5 text-right font-mono font-bold text-slate-900">{formatQAR(a.price)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pre-Existing Defect Log */}
                {selectedJobCard.damageMarkers.length > 0 && (
                  <div>
                    <h5 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2">
                      Pre-Intake Inspection & Defect Markers ({selectedJobCard.damageMarkers.length})
                    </h5>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {selectedJobCard.damageMarkers.map((m, idx) => (
                        <div key={m.id} className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="font-bold text-slate-800">#{idx + 1} {m.type}</span> ({m.severity}) - View: {m.view}
                          {m.notes && <p className="text-[10px] text-slate-500 mt-0.5">{m.notes}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Signatures & Authorizations */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200 text-xs">
                  <div className="space-y-6">
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      I hereby authorize the above detailing, polishing, and restorative services. I acknowledge the pre-existing inspection record.
                    </p>
                    <div className="border-b border-slate-400 pt-8" />
                    <div className="flex justify-between text-[11px] font-bold text-slate-700">
                      <span>Customer Signature</span>
                      <span>Date</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Vehicle inspected and received in custody according to workshop safety and quality standards.
                    </p>
                    <div className="border-b border-slate-400 pt-8" />
                    <div className="flex justify-between text-[11px] font-bold text-slate-700">
                      <span>Service Advisor / Tech Sign</span>
                      <span>Date</span>
                    </div>
                  </div>
                </div>

                {/* Footer Brand Info */}
                <div className="text-center text-[10px] text-slate-400 pt-4 border-t border-slate-100">
                  {BRAND_INFO.legalName} • {BRAND_INFO.address.street}, {BRAND_INFO.address.area}, {BRAND_INFO.address.city}, {BRAND_INFO.address.country} • Tel: {BRAND_INFO.contacts.phones.join(' / ')} • {BRAND_INFO.web}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Live Phone & Tablet Camera Capture Modal */}
      {isCameraModalOpen && (
        <CameraCaptureModal
          isOpen={isCameraModalOpen}
          onClose={() => setIsCameraModalOpen(false)}
          defaultZone="Paint Surface / Detailing Area"
          defaultStage={selectedJobCard.status === 'intake' ? 'before' : selectedJobCard.status === 'ready' || selectedJobCard.status === 'delivered' ? 'after' : 'in_progress'}
          title={`Detailing Media: ${selectedJobCard.vehicleMake} ${selectedJobCard.vehicleModel} (${selectedJobCard.vehiclePlate})`}
          onPhotoCaptured={(photo) => {
            addJobPhoto(selectedJobCard.id, photo);
            setIsCameraModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
