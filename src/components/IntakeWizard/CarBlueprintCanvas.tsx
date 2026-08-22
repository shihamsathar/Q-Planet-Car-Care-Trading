import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  AlertCircle, 
  Eye, 
  Camera, 
  Layers, 
  Car,
  Check
} from 'lucide-react';
import { DamageMarker, DamageType, ViewAngle } from '../../types';

interface CarBlueprintCanvasProps {
  markers: DamageMarker[];
  onAddMarker: (marker: Omit<DamageMarker, 'id' | 'createdAt'>) => void;
  onRemoveMarker: (markerId: string) => void;
  readOnly?: boolean;
}

const DAMAGE_TYPES: DamageType[] = [
  'Scratch',
  'Deep Scratch',
  'Dent',
  'Paint Chip',
  'Repaint Required',
  'Swirl / Hologram',
  'Cracked Glass'
];

export const CarBlueprintCanvas: React.FC<CarBlueprintCanvasProps> = ({
  markers,
  onAddMarker,
  onRemoveMarker,
  readOnly = false
}) => {
  const [currentView, setCurrentView] = useState<ViewAngle>('exterior_top');
  const [selectedDamageType, setSelectedDamageType] = useState<DamageType>('Scratch');
  const [selectedSeverity, setSelectedSeverity] = useState<'minor' | 'moderate' | 'severe'>('minor');
  const [pendingNote, setPendingNote] = useState<string>('');
  const [activeMarker, setActiveMarker] = useState<DamageMarker | null>(null);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (readOnly) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    onAddMarker({
      x,
      y,
      view: currentView,
      type: selectedDamageType,
      severity: selectedSeverity,
      notes: pendingNote.trim() || `${selectedDamageType} marked on ${getViewLabel(currentView)}`
    });

    setPendingNote('');
  };

  const currentViewMarkers = markers.filter(m => m.view === currentView);

  const getMarkerColor = (severity: 'minor' | 'moderate' | 'severe') => {
    switch (severity) {
      case 'minor': return '#F59E0B'; // amber
      case 'moderate': return '#EF4444'; // red
      case 'severe': return '#9333EA'; // purple
      default: return '#EF4444';
    }
  };

  function getViewLabel(view: ViewAngle) {
    switch (view) {
      case 'exterior_top': return 'Top / Aerial (Hood, Roof, Trunk)';
      case 'exterior_side_left': return 'Driver Left Flank';
      case 'exterior_side_right': return 'Passenger Right Flank';
      case 'front': return 'Front Bumper & Grille';
      case 'rear': return 'Rear Bumper & Diffuser';
      case 'interior': return 'Interior Dashboard & Seats';
    }
  }

  return (
    <div className="space-y-4">
      {/* View Angle Switcher Pills */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-950/60 border border-slate-800">
        {[
          { id: 'exterior_top', label: 'Aerial / Top', icon: Layers },
          { id: 'exterior_side_left', label: 'Left Flank', icon: Car },
          { id: 'exterior_side_right', label: 'Right Flank', icon: Car },
          { id: 'front', label: 'Front Clip', icon: Eye },
          { id: 'rear', label: 'Rear Clip', icon: Eye },
          { id: 'interior', label: 'Interior Cabin', icon: Layers },
        ].map(tab => {
          const count = markers.filter(m => m.view === tab.id).length;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setCurrentView(tab.id as ViewAngle); setActiveMarker(null); }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                currentView === tab.id
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {count > 0 && (
                <span className="ml-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Control Pallet: Damage Type & Severity (when not read-only) */}
      {!readOnly && (
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
              <AlertCircle className="w-3.5 h-3.5 text-cyan-400" />
              <span>Tap Panel to Mark Damage:</span>
            </span>

            {/* Severity Pill Selector */}
            <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(['minor', 'moderate', 'severe'] as const).map(sev => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize transition-all ${
                    selectedSeverity === sev
                      ? sev === 'minor' ? 'bg-amber-500 text-slate-950' : sev === 'moderate' ? 'bg-red-500 text-white' : 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Damage Type Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {DAMAGE_TYPES.map(type => (
              <button
                key={type}
                onClick={() => setSelectedDamageType(type)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedDamageType === type
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 ring-1 ring-cyan-500/30'
                    : 'bg-slate-800/60 text-slate-300 border border-slate-700/50 hover:bg-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input 
              type="text"
              placeholder="Optional damage note (e.g., 3cm key scratch near handle)"
              value={pendingNote}
              onChange={(e) => setPendingNote(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      )}

      {/* SVG Canvas Area */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[2/1] rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/90 shadow-2xl overflow-hidden flex items-center justify-center p-4">
        
        {/* Helper Instructions Overlay */}
        <div className="absolute top-3 left-4 text-[11px] font-semibold text-slate-400 flex items-center space-x-1.5 select-none pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>{getViewLabel(currentView)}</span>
          {!readOnly && <span className="text-slate-500 hidden sm:inline">• Tap anywhere on car to tag</span>}
        </div>

        {/* Blueprint Grid Lines Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        {/* Dynamic Vector Silhouettes based on current view */}
        <svg
          viewBox="0 0 800 450"
          className={`w-full h-full max-h-[380px] select-none ${readOnly ? 'cursor-default' : 'cursor-crosshair'}`}
          onClick={handleSvgClick}
        >
          {/* Defs for Glow Filters */}
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#0f172a" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* 1. TOP / AERIAL VIEW */}
          {currentView === 'exterior_top' && (
            <g transform="translate(100, 25)">
              {/* Car Body Outer Shell */}
              <path
                d="M 200 40 
                   C 260 40, 360 45, 420 70 
                   C 450 85, 470 120, 480 150 
                   C 485 170, 485 230, 480 250 
                   C 470 280, 450 315, 420 330 
                   C 360 355, 260 360, 200 360 
                   C 140 360, 40 355, -20 330 
                   C -50 315, -70 280, -80 250 
                   C -85 230, -85 170, -80 150 
                   C -70 120, -50 85, -20 70 
                   C 40 45, 140 40, 200 40 Z"
                fill="url(#carBodyGrad)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Hood / Bonnet Lines */}
              <path d="M 40 90 C 120 75, 280 75, 360 90 L 340 140 L 60 140 Z" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 3" />
              {/* Front Windshield */}
              <path d="M 60 145 L 340 145 C 330 200, 270 215, 200 215 C 130 215, 70 200, 60 145 Z" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="2" />
              {/* Roof Panel */}
              <rect x="75" y="220" width="250" height="70" rx="8" fill="#1e293b" stroke="#0284c7" strokeWidth="1.5" />
              {/* Sunroof */}
              <rect x="110" y="230" width="180" height="48" rx="4" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="1" />
              {/* Rear Windshield */}
              <path d="M 70 295 L 330 295 C 320 325, 280 335, 200 335 C 120 335, 80 325, 70 295 Z" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="2" />
              {/* Trunk Lid */}
              <path d="M 80 338 L 320 338 L 300 355 L 100 355 Z" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />

              {/* Side Mirrors */}
              <rect x="-85" y="140" width="20" height="35" rx="6" fill="#0ea5e9" opacity="0.8" />
              <rect x="465" y="140" width="20" height="35" rx="6" fill="#0ea5e9" opacity="0.8" />

              {/* Headlights & Taillights */}
              <path d="M -15 65 Q 10 50 30 75 Z" fill="#38bdf8" opacity="0.9" />
              <path d="M 370 75 Q 390 50 415 65 Z" fill="#38bdf8" opacity="0.9" />
              <rect x="-10" y="335" width="30" height="8" rx="2" fill="#ef4444" opacity="0.9" />
              <rect x="380" y="335" width="30" height="8" rx="2" fill="#ef4444" opacity="0.9" />

              {/* Text Labels on Panel */}
              <text x="200" y="115" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">FRONT BONNET / HOOD</text>
              <text x="200" y="258" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">ROOF / GLASS</text>
              <text x="200" y="348" fill="#64748b" fontSize="11" fontWeight="bold" textAnchor="middle">REAR TRUNK / BOOT</text>
            </g>
          )}

          {/* 2. DRIVER LEFT FLANK VIEW */}
          {currentView === 'exterior_side_left' && (
            <g transform="translate(60, 40)">
              {/* Car Side Body Outline */}
              <path
                d="M 40 280 
                   L 90 280 
                   C 100 240, 160 240, 170 280 
                   L 490 280 
                   C 500 240, 560 240, 570 280 
                   L 640 280 
                   C 660 270, 670 240, 660 220 
                   L 630 180 
                   L 540 120 
                   C 480 80, 240 80, 190 120 
                   L 120 180 
                   L 30 200 
                   C 20 230, 20 260, 40 280 Z"
                fill="url(#carBodyGrad)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Side Windows Greenhouse */}
              <path
                d="M 195 125 
                   L 350 125 
                   L 350 185 
                   L 135 185 Z"
                fill="url(#glassGrad)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <path
                d="M 360 125 
                   L 525 125 
                   L 580 185 
                   L 360 185 Z"
                fill="url(#glassGrad)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />

              {/* Door Seam Lines & Handles */}
              <line x1="355" y1="125" x2="355" y2="280" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 2" />
              <rect x="310" y="195" width="28" height="6" rx="2" fill="#38bdf8" />
              <rect x="480" y="195" width="28" height="6" rx="2" fill="#38bdf8" />

              {/* Wheels */}
              <g transform="translate(130, 280)">
                <circle r="42" fill="#020617" stroke="#475569" strokeWidth="3" />
                <circle r="26" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                <circle r="8" fill="#e2e8f0" />
              </g>
              <g transform="translate(530, 280)">
                <circle r="42" fill="#020617" stroke="#475569" strokeWidth="3" />
                <circle r="26" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                <circle r="8" fill="#e2e8f0" />
              </g>

              {/* Text Labels */}
              <text x="80" y="210" fill="#64748b" fontSize="11" fontWeight="bold">FRONT FENDER</text>
              <text x="230" y="240" fill="#64748b" fontSize="11" fontWeight="bold">DRIVER DOOR</text>
              <text x="400" y="240" fill="#64748b" fontSize="11" fontWeight="bold">REAR DOOR</text>
              <text x="600" y="210" fill="#64748b" fontSize="11" fontWeight="bold">QUARTER PANEL</text>
            </g>
          )}

          {/* 3. PASSENGER RIGHT FLANK VIEW */}
          {currentView === 'exterior_side_right' && (
            <g transform="translate(60, 40)">
              {/* Car Side Body Outline (Flipped Right) */}
              <path
                d="M 640 280 
                   L 590 280 
                   C 580 240, 520 240, 510 280 
                   L 190 280 
                   C 180 240, 120 240, 110 280 
                   L 40 280 
                   C 20 270, 10 240, 20 220 
                   L 50 180 
                   L 140 120 
                   C 200 80, 440 80, 490 120 
                   L 560 180 
                   L 650 200 
                   C 660 230, 660 260, 640 280 Z"
                fill="url(#carBodyGrad)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Windows */}
              <path d="M 485 125 L 330 125 L 330 185 L 545 185 Z" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="1.5" />
              <path d="M 320 125 L 155 125 L 100 185 L 320 185 Z" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="1.5" />

              {/* Door Seam Lines & Handles */}
              <line x1="325" y1="125" x2="325" y2="280" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 2" />
              <rect x="345" y="195" width="28" height="6" rx="2" fill="#38bdf8" />
              <rect x="175" y="195" width="28" height="6" rx="2" fill="#38bdf8" />

              {/* Wheels */}
              <g transform="translate(150, 280)">
                <circle r="42" fill="#020617" stroke="#475569" strokeWidth="3" />
                <circle r="26" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                <circle r="8" fill="#e2e8f0" />
              </g>
              <g transform="translate(550, 280)">
                <circle r="42" fill="#020617" stroke="#475569" strokeWidth="3" />
                <circle r="26" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                <circle r="8" fill="#e2e8f0" />
              </g>

              {/* Text Labels */}
              <text x="540" y="210" fill="#64748b" fontSize="11" fontWeight="bold">FRONT FENDER</text>
              <text x="390" y="240" fill="#64748b" fontSize="11" fontWeight="bold">PASSENGER DOOR</text>
              <text x="210" y="240" fill="#64748b" fontSize="11" fontWeight="bold">REAR DOOR</text>
              <text x="30" y="210" fill="#64748b" fontSize="11" fontWeight="bold">QUARTER PANEL</text>
            </g>
          )}

          {/* 4. FRONT BUMPER & GRILLE VIEW */}
          {currentView === 'front' && (
            <g transform="translate(160, 40)">
              {/* Front Fascia */}
              <path
                d="M 80 140 
                   L 140 100 
                   L 340 100 
                   L 400 140 
                   L 440 220 
                   L 450 300 
                   L 400 320 
                   L 80 320 
                   L 30 300 
                   L 40 220 Z"
                fill="url(#carBodyGrad)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
              {/* Front Windshield */}
              <polygon points="140,105 340,105 375,155 105,155" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="2" />
              {/* Carbon Grille & Lip */}
              <rect x="140" y="230" width="200" height="60" rx="8" fill="#020617" stroke="#0ea5e9" strokeWidth="2" />
              {/* Headlights */}
              <polygon points="60,175 140,175 130,210 50,195" fill="#38bdf8" opacity="0.9" stroke="#fff" strokeWidth="1" />
              <polygon points="420,175 340,175 350,210 430,195" fill="#38bdf8" opacity="0.9" stroke="#fff" strokeWidth="1" />
              <text x="240" y="265" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">LOWER GRILLE / RADAR</text>
            </g>
          )}

          {/* 5. REAR BUMPER & TAIL VIEW */}
          {currentView === 'rear' && (
            <g transform="translate(160, 40)">
              {/* Rear Outline */}
              <path
                d="M 80 140 
                   L 140 100 
                   L 340 100 
                   L 400 140 
                   L 440 220 
                   L 450 300 
                   L 400 320 
                   L 80 320 
                   L 30 300 
                   L 40 220 Z"
                fill="url(#carBodyGrad)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
              {/* Rear Window */}
              <polygon points="140,105 340,105 375,155 105,155" fill="url(#glassGrad)" stroke="#38bdf8" strokeWidth="2" />
              {/* Taillight LED Lightbar */}
              <rect x="60" y="180" width="360" height="16" rx="4" fill="#ef4444" opacity="0.95" />
              {/* License Plate Recess */}
              <rect x="180" y="225" width="120" height="40" rx="4" fill="#020617" stroke="#475569" strokeWidth="1.5" />
              <text x="240" y="250" fill="#e2e8f0" fontSize="11" fontWeight="bold" textAnchor="middle">PLATE AREA</text>
              {/* Quad Exhausts */}
              <ellipse cx="100" cy="305" rx="16" ry="10" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
              <ellipse cx="380" cy="305" rx="16" ry="10" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            </g>
          )}

          {/* 6. INTERIOR CABIN VIEW */}
          {currentView === 'interior' && (
            <g transform="translate(140, 30)">
              {/* Dashboard Layout */}
              <rect x="40" y="60" width="440" height="100" rx="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              {/* Steering Wheel */}
              <circle cx="140" cy="180" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
              <circle cx="140" cy="180" r="18" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              {/* Digital Cluster & Infotainment */}
              <rect x="100" y="80" width="80" height="40" rx="4" fill="#0284c7" opacity="0.6" />
              <rect x="220" y="75" width="100" height="55" rx="6" fill="#0284c7" opacity="0.7" />
              {/* Center Console */}
              <rect x="230" y="145" width="80" height="150" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1.5" />
              {/* Front Driver & Passenger Bucket Seats */}
              <rect x="70" y="240" width="130" height="90" rx="16" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <rect x="340" y="240" width="130" height="90" rx="16" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <text x="135" y="290" fill="#64748b" fontSize="11" fontWeight="bold" textAnchor="middle">DRIVER SEAT</text>
              <text x="405" y="290" fill="#64748b" fontSize="11" fontWeight="bold" textAnchor="middle">PASSENGER SEAT</text>
            </g>
          )}

          {/* Render All Dropped Damage Pins on Current View */}
          {currentViewMarkers.map((marker, index) => {
            const isSelected = activeMarker?.id === marker.id;
            const markerColor = getMarkerColor(marker.severity);

            // Scale percentage to 800x450 coordinate space
            const cx = (marker.x / 100) * 800;
            const cy = (marker.y / 100) * 450;

            return (
              <g 
                key={marker.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMarker(marker);
                }}
                className="cursor-pointer transition-transform hover:scale-125"
              >
                {/* Pulse Ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 16 : 12}
                  fill={markerColor}
                  opacity="0.3"
                  className="animate-ping"
                />

                {/* Main Pin Body */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 14 : 10}
                  fill={markerColor}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  filter="url(#glow)"
                />

                {/* Index Number */}
                <text
                  x={cx}
                  y={cy + 4}
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  {index + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selected Marker Detail Flyout */}
        {activeMarker && (
          <div 
            className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 p-3.5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-150 z-20"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getMarkerColor(activeMarker.severity) }}
                  />
                  <span className="font-bold text-xs text-white">
                    {activeMarker.type} ({activeMarker.severity})
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  {activeMarker.notes || 'No description provided.'}
                </p>
                <div className="text-[10px] text-slate-400 mt-1">
                  Coordinates: X: {activeMarker.x}% | Y: {activeMarker.y}%
                </div>
              </div>

              {!readOnly && (
                <button
                  onClick={() => {
                    onRemoveMarker(activeMarker.id);
                    setActiveMarker(null);
                  }}
                  className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                  title="Delete Marker"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tagged Items Counter / Summary */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Total Tagged Defects: <strong className="text-slate-200">{markers.length}</strong> 
          {markers.length > 0 && ` (${markers.filter(m => m.severity === 'severe').length} severe)`}
        </span>
        <span className="text-[11px] text-slate-500">
          Inspection Blueprint v4.2 • High Resolution CAD
        </span>
      </div>
    </div>
  );
};
