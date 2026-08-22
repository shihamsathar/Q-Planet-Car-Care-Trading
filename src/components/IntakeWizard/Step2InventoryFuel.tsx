import React from 'react';
import { 
  Fuel, 
  Disc, 
  Wrench, 
  Sparkles, 
  Camera, 
  ShieldCheck, 
  Key, 
  Gauge, 
  Check, 
  X, 
  AlertTriangle 
} from 'lucide-react';
import { VehicleInventoryCheck } from '../../types';

interface Step2Props {
  inventoryCheck: VehicleInventoryCheck;
  updateInventoryCheck: (fields: Partial<VehicleInventoryCheck>) => void;
}

export const Step2InventoryFuel: React.FC<Step2Props> = ({ inventoryCheck, updateInventoryCheck }) => {
  const toggleItem = (key: keyof VehicleInventoryCheck) => {
    updateInventoryCheck({ [key]: !inventoryCheck[key] });
  };

  const fuelPercentage = inventoryCheck.fuelLevel;

  const getFuelColor = (level: number) => {
    if (level <= 15) return 'from-red-500 to-rose-600';
    if (level <= 35) return 'from-amber-500 to-yellow-500';
    return 'from-emerald-400 to-cyan-500';
  };

  return (
    <div className="space-y-6">
      {/* 1. Interactive Visual Fuel Gauge Slider */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Fuel className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-100">Intake Fuel Level Meter</h4>
              <p className="text-xs text-slate-400">Slide or tap to log fuel level before shop floor transfer</p>
            </div>
          </div>
          
          <div className="text-right">
            <span className="text-2xl font-black font-mono tracking-tight text-cyan-400">
              {fuelPercentage}%
            </span>
            <div className="text-[10px] uppercase font-bold text-slate-400">
              {fuelPercentage <= 15 ? 'Reserve' : fuelPercentage <= 50 ? 'Half Tank' : 'Full Tank'}
            </div>
          </div>
        </div>

        {/* Visual Realistic Gauge Bar */}
        <div className="relative pt-2">
          {/* Level Markers */}
          <div className="flex justify-between text-[11px] font-bold font-mono text-slate-400 px-1 mb-1.5">
            <span className="text-red-400">E (0%)</span>
            <span>1/4 (25%)</span>
            <span>1/2 (50%)</span>
            <span>3/4 (75%)</span>
            <span className="text-emerald-400">F (100%)</span>
          </div>

          <div className="h-6 w-full rounded-2xl bg-slate-950 p-1 border border-slate-800 relative overflow-hidden flex items-center">
            {/* Filled Gradient Bar */}
            <div 
              className={`h-full rounded-xl bg-gradient-to-r ${getFuelColor(fuelPercentage)} transition-all duration-300 shadow-md`}
              style={{ width: `${fuelPercentage}%` }}
            />
            {/* Segment divider ticks */}
            <div className="absolute inset-0 flex justify-between px-6 pointer-events-none opacity-30">
              <span className="w-0.5 h-full bg-slate-400"></span>
              <span className="w-0.5 h-full bg-slate-400"></span>
              <span className="w-0.5 h-full bg-slate-400"></span>
            </div>
          </div>

          {/* Large Touch Range Input Slider */}
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={fuelPercentage}
            onChange={(e) => updateInventoryCheck({ fuelLevel: parseInt(e.target.value) || 0 })}
            className="w-full h-10 opacity-0 absolute inset-0 cursor-pointer"
          />

          {/* Quick preset buttons */}
          <div className="grid grid-cols-5 gap-2 mt-3">
            {[10, 25, 50, 75, 100].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => updateInventoryCheck({ fuelLevel: val })}
                className={`py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  fuelPercentage === val
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50 shadow'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {val}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Visual Inventory Check Cards (Large Tap Targets) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Vehicle Belongings & Inventory Audit (Tap to Toggle)</span>
          </label>
          <span className="text-xs text-slate-400">Fast Floor Check</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          
          {/* Spare Wheel */}
          <div
            onClick={() => toggleItem('spareWheel')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.spareWheel
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.spareWheel ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Disc className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">Spare Wheel / Donut</div>
                <div className="text-[10px] text-slate-400">Luggage bay spare tire</div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.spareWheel ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'
            }`}>
              {inventoryCheck.spareWheel ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
          </div>

          {/* Tool Kit / Jack */}
          <div
            onClick={() => toggleItem('toolKitJack')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.toolKitJack
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.toolKitJack ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">Tool Kit & Jack</div>
                <div className="text-[10px] text-slate-400">Emergency kit present</div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.toolKitJack ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'
            }`}>
              {inventoryCheck.toolKitJack ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
          </div>

          {/* Custom Floor Mats */}
          <div
            onClick={() => toggleItem('floorMats')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.floorMats
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.floorMats ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">Floor Mats (Set)</div>
                <div className="text-[10px] text-slate-400">Original / 3D mats</div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.floorMats ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'
            }`}>
              {inventoryCheck.floorMats ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
          </div>

          {/* Fragrance Clip */}
          <div
            onClick={() => toggleItem('fragranceClip')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.fragranceClip
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.fragranceClip ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">AC Fragrance Clip</div>
                <div className="text-[10px] text-slate-400">Vent diffuser safely stored</div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.fragranceClip ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'
            }`}>
              {inventoryCheck.fragranceClip ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
          </div>

          {/* Dashcam Installed */}
          <div
            onClick={() => toggleItem('dashcamInstalled')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.dashcamInstalled
                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 ring-1 ring-cyan-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.dashcamInstalled ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">Front/Rear Dashcam</div>
                <div className="text-[10px] text-slate-400">Powered off during PPF</div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.dashcamInstalled ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-500'
            }`}>
              {inventoryCheck.dashcamInstalled ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
          </div>

          {/* Personal Belongings Removed */}
          <div
            onClick={() => toggleItem('personalBelongingsRemoved')}
            className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
              inventoryCheck.personalBelongingsRemoved
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 ring-1 ring-emerald-500/20'
                : 'bg-red-500/10 border-red-500/40 text-red-300 ring-1 ring-red-500/20'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                inventoryCheck.personalBelongingsRemoved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs">Valuables Cleared</div>
                <div className="text-[10px] text-slate-400">
                  {inventoryCheck.personalBelongingsRemoved ? 'Client confirmed clear' : 'Belongings inside'}
                </div>
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              inventoryCheck.personalBelongingsRemoved ? 'bg-emerald-500 text-slate-950' : 'bg-red-500 text-white'
            }`}>
              {inventoryCheck.personalBelongingsRemoved ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            </div>
          </div>

        </div>
      </div>

      {/* 3. Keys & Odometer Reading */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
          <Key className="w-4 h-4 text-cyan-400" />
          <span>Intake Telemetry & Key Custody</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Odometer Mileage (km/mi)</label>
            <div className="relative">
              <input
                type="number"
                placeholder="e.g. 14200"
                value={inventoryCheck.odometerReading || ''}
                onChange={(e) => updateInventoryCheck({ odometerReading: parseInt(e.target.value) || undefined })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <Gauge className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">Vehicle Keys Handed Over</label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map(count => (
                <button
                  key={count}
                  type="button"
                  onClick={() => updateInventoryCheck({ keyCount: count })}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center space-x-1 ${
                    inventoryCheck.keyCount === count
                      ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <Key className="w-3.5 h-3.5" />
                  <span>{count} {count === 1 ? 'Key' : 'Keys'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-[11px] font-semibold text-slate-400 block mb-1">Intake Custody Notes (Optional)</label>
          <input
            type="text"
            placeholder="e.g. Wheel lock nut socket located inside glovebox. Child seat in rear."
            value={inventoryCheck.notes || ''}
            onChange={(e) => updateInventoryCheck({ notes: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>
    </div>
  );
};
