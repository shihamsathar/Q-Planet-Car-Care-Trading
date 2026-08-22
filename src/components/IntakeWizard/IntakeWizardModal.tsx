import React, { useState } from 'react';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  User, 
  Fuel, 
  Layers, 
  Wrench, 
  Sparkles, 
  Printer, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Step1CustomerVehicle } from './Step1CustomerVehicle';
import { Step2InventoryFuel } from './Step2InventoryFuel';
import { Step3VisualInspection } from './Step3VisualInspection';
import { Step4ServicesTech } from './Step4ServicesTech';
import { DamageMarker, JobPhoto, VehicleInventoryCheck, VehicleSegment, JobChecklistItem } from '../../types';

export const IntakeWizardModal: React.FC = () => {
  const { 
    isIntakeWizardOpen, 
    setIsIntakeWizardOpen, 
    addJobCard, 
    currentUser, 
    technicians, 
    setSelectedJobCard,
    setActiveTab,
    isDarkMode
  } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [customerVehicleData, setCustomerVehicleData] = useState({
    customerId: 'cust-1',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    vehicleId: `veh-${Date.now()}`,
    vehiclePlate: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: 2024,
    vehicleColor: '',
    vehicleSegment: 'Sedan' as VehicleSegment,
    vinChassis: '',
    istimaraExpiryDate: '2027-01-01'
  });

  const [inventoryCheck, setInventoryCheck] = useState<VehicleInventoryCheck>({
    fuelLevel: 50,
    odometerReading: undefined,
    spareWheel: true,
    toolKitJack: true,
    floorMats: true,
    fragranceClip: false,
    dashcamInstalled: true,
    personalBelongingsRemoved: true,
    keyCount: 2,
    notes: ''
  });

  const [damageMarkers, setDamageMarkers] = useState<DamageMarker[]>([]);
  const [photos, setPhotos] = useState<JobPhoto[]>([]);

  const [selectedServices, setSelectedServices] = useState<{
    serviceId: string;
    name: string;
    price: number;
    notes?: string;
  }[]>([
    {
      serviceId: 'srv-1',
      name: 'Diamond 5-Year Graphene Ceramic Coating',
      price: 1450
    }
  ]);

  const [customAddons, setCustomAddons] = useState<{
    id: string;
    name: string;
    price: number;
  }[]>([]);

  const [assignedTechnicians, setAssignedTechnicians] = useState<string[]>([technicians[0]?.id || 'tech-1']);
  const [priority, setPriority] = useState<'normal' | 'high' | 'vip_express'>('normal');
  const [bayNumber, setBayNumber] = useState<string>('Bay 1 - Clean Room (PPF & Coating)');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState<string>(
    new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
  );
  const [discount, setDiscount] = useState<number>(0);
  const [taxRate, setTaxRate] = useState<number>(5);

  if (!isIntakeWizardOpen) return null;

  const handleNext = () => {
    setErrorMsg(null);
    if (currentStep === 1) {
      if (!customerVehicleData.customerName.trim() || !customerVehicleData.customerPhone.trim()) {
        setErrorMsg('Please enter customer name and contact phone number.');
        return;
      }
      if (!customerVehicleData.vehiclePlate.trim() || !customerVehicleData.vehicleMake.trim()) {
        setErrorMsg('Please enter vehicle plate number and brand/model.');
        return;
      }
    }
    if (currentStep === 4) {
      if (selectedServices.length === 0 && customAddons.length === 0) {
        setErrorMsg('Please select at least one detailing package or custom add-on.');
        return;
      }
    }
    setCurrentStep(prev => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setErrorMsg(null);
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleFinishAndCreateJob = () => {
    const servicesSubtotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
    const addonsSubtotal = customAddons.reduce((sum, a) => sum + a.price, 0);
    const subtotal = servicesSubtotal + addonsSubtotal;
    const taxableAmount = Math.max(0, subtotal - discount);
    const taxAmount = (taxableAmount * taxRate) / 100;
    const totalAmount = taxableAmount + taxAmount;

    // Build default standard checklist
    const defaultChecklist: JobChecklistItem[] = [
      {
        id: `chk-intake-${Date.now()}-1`,
        title: 'pH Neutral Iron Decontamination & Snow Foam Wash',
        category: 'Wash & Prep',
        isCompleted: false
      },
      {
        id: `chk-intake-${Date.now()}-2`,
        title: 'Paint Gauge & Micron Thickness Reading Audit',
        category: 'Wash & Prep',
        isCompleted: false
      },
      {
        id: `chk-intake-${Date.now()}-3`,
        title: 'Multi-Stage Paint Correction (Swirl & Scratch Removal)',
        category: 'Paint Correction',
        isCompleted: false
      },
      {
        id: `chk-intake-${Date.now()}-4`,
        title: 'IPA Wipe Down & Ceramic/PPF Bond Prep',
        category: 'Protection & Coating',
        isCompleted: false
      },
      {
        id: `chk-intake-${Date.now()}-5`,
        title: 'Ceramic Coating / PPF Heat Lamp Curing',
        category: 'Protection & Coating',
        isCompleted: false
      },
      {
        id: `chk-intake-${Date.now()}-6`,
        title: 'QC Light Tunnel 50-Point Audit & Final Seal',
        category: 'QC Inspection',
        isCompleted: false
      }
    ];

    const assignedTechNames = assignedTechnicians
      .map(id => technicians.find(t => t.id === id)?.name)
      .filter(Boolean) as string[];

    const newJob = addJobCard({
      jobCode: `JOB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: customerVehicleData.customerId || `cust-${Date.now()}`,
      customerName: customerVehicleData.customerName,
      customerPhone: customerVehicleData.customerPhone,
      customerEmail: customerVehicleData.customerEmail,
      vehicleId: customerVehicleData.vehicleId,
      vehiclePlate: customerVehicleData.vehiclePlate,
      vehicleMake: customerVehicleData.vehicleMake,
      vehicleModel: customerVehicleData.vehicleModel,
      vehicleYear: customerVehicleData.vehicleYear,
      vehicleColor: customerVehicleData.vehicleColor || 'Gloss Finish',
      vehicleSegment: customerVehicleData.vehicleSegment,
      status: 'intake',
      priority,
      bayNumber,
      assignedTechnicianIds: assignedTechnicians,
      assignedTechnicianNames: assignedTechNames.length > 0 ? assignedTechNames : ['Unassigned Tech Pool'],
      inventoryCheck,
      damageMarkers,
      photos,
      checklist: defaultChecklist,
      selectedServices,
      customAddons,
      notes: `Intake registered by ${currentUser.name}`,
      intakeAdvisor: currentUser.name,
      estimatedDeliveryDate,
      subtotal,
      discount,
      taxAmount,
      totalAmount,
      isPaid: false
    });

    setIsIntakeWizardOpen(false);
    setSelectedJobCard(newJob);
    setActiveTab('kanban');
  };

  const steps = [
    { num: 1, label: 'Customer & Vehicle', icon: User },
    { num: 2, label: 'Visual Inventory & Fuel', icon: Fuel },
    { num: 3, label: 'Inspection & Photos', icon: Layers },
    { num: 4, label: 'Services & Dispatch', icon: Wrench },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
      <div 
        className={`w-full max-w-5xl h-[94vh] sm:h-[90vh] rounded-3xl shadow-2xl border flex flex-col overflow-hidden ${
          isDarkMode 
            ? 'bg-slate-950 border-slate-800 text-slate-100' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header with Wizard Step Breadcrumbs */}
        <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-sm sm:text-base">Digital Job Card Wizard</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold uppercase">
                  Step {currentStep} of 4
                </span>
              </div>
              <p className="text-xs text-slate-400">Streamlined Visual Intake & Damage Tagging</p>
            </div>
          </div>

          <button
            onClick={() => setIsIntakeWizardOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="px-6 py-3 bg-slate-900/80 border-b border-slate-800/50">
          <div className="grid grid-cols-4 gap-2">
            {steps.map(step => {
              const StepIcon = step.icon;
              const isCompleted = currentStep > step.num;
              const isCurrent = currentStep === step.num;

              return (
                <button
                  key={step.num}
                  onClick={() => { if (step.num < currentStep) setCurrentStep(step.num); }}
                  className={`flex items-center space-x-2 p-2 rounded-xl text-left transition-all ${
                    isCurrent
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : isCompleted
                        ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                        : 'text-slate-500 opacity-60'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    isCurrent 
                      ? 'bg-cyan-500 text-slate-950' 
                      : isCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                  </div>
                  <span className="text-xs font-bold truncate hidden md:inline">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Wizard Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {currentStep === 1 && (
            <Step1CustomerVehicle
              formData={customerVehicleData}
              updateFormData={(fields) => setCustomerVehicleData(prev => ({ ...prev, ...fields }))}
            />
          )}

          {currentStep === 2 && (
            <Step2InventoryFuel
              inventoryCheck={inventoryCheck}
              updateInventoryCheck={(fields) => setInventoryCheck(prev => ({ ...prev, ...fields }))}
            />
          )}

          {currentStep === 3 && (
            <Step3VisualInspection
              damageMarkers={damageMarkers}
              onAddMarker={(marker) => setDamageMarkers(prev => [
                ...prev, 
                { ...marker, id: `dmg-${Date.now()}-${Math.random()}`, createdAt: new Date().toISOString() }
              ])}
              onRemoveMarker={(id) => setDamageMarkers(prev => prev.filter(m => m.id !== id))}
              photos={photos}
              onAddPhoto={(photo) => setPhotos(prev => [
                ...prev,
                { ...photo, id: `photo-${Date.now()}`, timestamp: new Date().toISOString(), uploadedBy: currentUser.name }
              ])}
              onRemovePhoto={(id) => setPhotos(prev => prev.filter(p => p.id !== id))}
            />
          )}

          {currentStep === 4 && (
            <Step4ServicesTech
              selectedServices={selectedServices}
              updateSelectedServices={setSelectedServices}
              customAddons={customAddons}
              updateCustomAddons={setCustomAddons}
              assignedTechnicians={assignedTechnicians}
              updateAssignedTechnicians={setAssignedTechnicians}
              priority={priority}
              updatePriority={setPriority}
              bayNumber={bayNumber}
              updateBayNumber={setBayNumber}
              estimatedDeliveryDate={estimatedDeliveryDate}
              updateEstimatedDeliveryDate={setEstimatedDeliveryDate}
              discount={discount}
              updateDiscount={setDiscount}
              taxRate={taxRate}
              updateTaxRate={setTaxRate}
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setIsIntakeWizardOpen(false)}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 text-xs font-semibold"
            >
              Cancel
            </button>

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 flex items-center space-x-2 active:scale-95 transition-transform"
              >
                <span>Continue to Step {currentStep + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishAndCreateJob}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 text-xs font-black shadow-lg shadow-emerald-500/30 flex items-center space-x-2 active:scale-95 transition-transform"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Generate Digital Job Card & Dispatch</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
