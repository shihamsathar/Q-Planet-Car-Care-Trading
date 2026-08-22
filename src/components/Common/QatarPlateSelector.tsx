import React, { useState, useEffect, useRef } from 'react';
import { 
  QATAR_ENGLISH_PREFIXES, 
  POPULAR_QATAR_DIGIT_PRESETS,
  QatarDigitPreset
} from '../../data/brandInfo';
import { QatarPlateBadge } from './QatarPlateBadge';
import { 
  ChevronDown, 
  Sparkles, 
  Hash, 
  Plus, 
  Check, 
  X, 
  Search, 
  Delete, 
  Car, 
  Trash2,
  Layers, 
  Crown,
  Calculator,
  BookmarkPlus,
  ArrowRight
} from 'lucide-react';

interface QatarPlateSelectorProps {
  value: string;
  onChange: (plate: string) => void;
  isDarkMode?: boolean;
  label?: string;
  required?: boolean;
}

interface CustomPrefix {
  prefix: string;
  label: string;
  typeId: string;
  description: string;
}

export const QatarPlateSelector: React.FC<QatarPlateSelectorProps> = ({
  value,
  onChange,
  isDarkMode = true,
  label = 'Vehicle Number (Part 1: Letters | Part 2: Digits) *',
  required = true
}) => {
  // Saved custom prefixes in localStorage
  const [customPrefixes, setCustomPrefixes] = useState<CustomPrefix[]>(() => {
    try {
      const saved = localStorage.getItem('qplanet_custom_prefixes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Parse initial value into letters and digits
  const parsePlateValue = (val: string) => {
    if (!val) return { letter: 'CAR', digits: '8821' };
    
    const parts = val.trim().split(/\s+/);
    if (parts.length >= 2) {
      const prefixCandidate = parts[0].toUpperCase();
      const digitsCandidate = parts.slice(1).join('').replace(/[^0-9A-Z]/gi, '');
      return { letter: prefixCandidate, digits: digitsCandidate || '8821' };
    } else if (/^\d+$/.test(val.trim())) {
      return { letter: 'CAR', digits: val.trim() };
    } else {
      return { letter: val.trim().toUpperCase(), digits: '8821' };
    }
  };

  const initialParsed = parsePlateValue(value);
  const [selectedLetter, setSelectedLetter] = useState<string>(initialParsed.letter || 'CAR');
  const [selectedDigits, setSelectedDigits] = useState<string>(initialParsed.digits || '8821');

  // Dropdown visibility states
  const [showLetterDropdown, setShowLetterDropdown] = useState(false);
  const [showDigitPad, setShowDigitPad] = useState(false);

  // Quick Manual Add Letter in dropdown header
  const [manualLetterInput, setManualLetterInput] = useState('');
  const [manualLetterDesc, setManualLetterDesc] = useState('');

  // Number Pad Tab: 'numpad' | 'presets'
  const [digitMode, setDigitMode] = useState<'numpad' | 'presets'>('numpad');
  const [digitPresetCategory, setDigitPresetCategory] = useState<string>('All');
  const [digitPresetSearch, setDigitPresetSearch] = useState('');

  const letterRef = useRef<HTMLDivElement>(null);
  const digitRef = useRef<HTMLDivElement>(null);
  const digitInputRef = useRef<HTMLInputElement>(null);

  // Combine default and custom prefixes
  const allPrefixes = [
    ...customPrefixes,
    ...QATAR_ENGLISH_PREFIXES
  ];

  // Update parent when letters or digits change
  const notifyChange = (letter: string, digits: string) => {
    const formatted = digits ? `${letter} ${digits}` : letter;
    onChange(formatted);
  };

  // Sync state if value prop changes externally
  useEffect(() => {
    if (value) {
      const parsed = parsePlateValue(value);
      setSelectedLetter(parsed.letter);
      setSelectedDigits(parsed.digits);
    }
  }, [value]);

  // Focus input when numpad opens
  useEffect(() => {
    if (showDigitPad && digitInputRef.current) {
      digitInputRef.current.focus();
    }
  }, [showDigitPad]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (letterRef.current && !letterRef.current.contains(e.target as Node)) {
        setShowLetterDropdown(false);
      }
      if (digitRef.current && !digitRef.current.contains(e.target as Node)) {
        setShowDigitPad(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Letter Selection
  const handleSelectLetter = (prefix: string) => {
    setSelectedLetter(prefix);
    setShowLetterDropdown(false);
    notifyChange(prefix, selectedDigits);
  };

  // Quick Manual Save & Select Letter for Future Use
  const handleManualAddLetter = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = manualLetterInput.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (!clean) return;

    // Check if already exists
    const exists = allPrefixes.find(p => p.prefix === clean);
    if (!exists) {
      const newEntry: CustomPrefix = {
        prefix: clean,
        label: `${clean} (${manualLetterDesc.trim() || 'Custom Added Series'})`,
        typeId: 'private_standard',
        description: manualLetterDesc.trim() || 'Custom Added Letter'
      };
      const updated = [newEntry, ...customPrefixes];
      setCustomPrefixes(updated);
      try {
        localStorage.setItem('qplanet_custom_prefixes', JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to save prefix to localStorage', err);
      }
    }

    setSelectedLetter(clean);
    notifyChange(clean, selectedDigits);
    setManualLetterInput('');
    setManualLetterDesc('');
    setShowLetterDropdown(false);
  };

  // Remove a custom saved prefix
  const handleDeleteCustomPrefix = (prefixToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customPrefixes.filter(p => p.prefix !== prefixToDelete);
    setCustomPrefixes(updated);
    try {
      localStorage.setItem('qplanet_custom_prefixes', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Direct Keypad Tap (0-9, etc.)
  const handleKeypadPress = (d: string) => {
    if (selectedDigits.length < 8) {
      const nextDigits = selectedDigits + d;
      setSelectedDigits(nextDigits);
      notifyChange(selectedLetter, nextDigits);
    }
  };

  // Handle Keypad Backspace
  const handleKeypadBackspace = () => {
    const nextDigits = selectedDigits.slice(0, -1);
    setSelectedDigits(nextDigits);
    notifyChange(selectedLetter, nextDigits);
  };

  // Handle Keypad Clear
  const handleKeypadClear = () => {
    setSelectedDigits('');
    notifyChange(selectedLetter, '');
  };

  // Handle Shortcut digits (e.g. 777, 888, 00)
  const handleInsertShortcut = (digits: string) => {
    setSelectedDigits(digits);
    notifyChange(selectedLetter, digits);
  };

  // Handle Manual Typing into the Digit Input
  const handleManualDigitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanDigits = e.target.value.replace(/[^0-9]/g, '').slice(0, 8);
    setSelectedDigits(cleanDigits);
    notifyChange(selectedLetter, cleanDigits);
  };

  // Active letter object for preview badge
  const activePrefixObj = allPrefixes.find(p => p.prefix === selectedLetter) || {
    prefix: selectedLetter,
    label: `${selectedLetter} (Qatar Vehicle)`,
    typeId: 'private_standard',
    description: 'Qatar Vehicle Registration'
  };

  const categories = ['All', 'VIP 1-2 Digits', 'Triple 3-Digit', 'VIP 4-Digit', '5-Digit Doha', '6-Digit Standard'];
  
  const filteredPresets = POPULAR_QATAR_DIGIT_PRESETS.filter(p => {
    const matchesCategory = digitPresetCategory === 'All' || p.category === digitPresetCategory;
    const matchesSearch = !digitPresetSearch || p.number.includes(digitPresetSearch) || p.description.toLowerCase().includes(digitPresetSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-2.5">
      {/* Label and Live Qatar Plate Badge Preview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
        <label className={`text-xs font-bold flex items-center space-x-1.5 ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
          <span className="w-2.5 h-2.5 rounded-full bg-[#8A1538] inline-block ring-2 ring-amber-400 shrink-0" />
          <span>{label}</span>
        </label>
        
        {/* Live Plate Badge Preview */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline">Official Plate Preview:</span>
          <QatarPlateBadge 
            plate={`${selectedLetter} ${selectedDigits || '----'}`} 
            size="sm" 
            typeId={activePrefixObj.typeId} 
          />
        </div>
      </div>

      {/* Main 2-Part Vehicle Number Grid */}
      <div className={`p-3.5 rounded-2xl border transition-all ${
        isDarkMode ? 'bg-slate-900/90 border-slate-800 shadow-xl' : 'bg-slate-50 border-slate-300 shadow-sm'
      }`}>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          
          {/* ========================================================================= */}
          {/* PART 1: Letters (Qatar Series) - Select or Manually Add & Save for Future */}
          {/* ========================================================================= */}
          <div className="md:col-span-5 relative" ref={letterRef}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                <Car className="w-3.5 h-3.5 text-amber-400" />
                <span>Part 1: Letters (Qatar Series)</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Select or +Add</span>
            </div>

            {/* Letter Selector Trigger Button */}
            <button
              type="button"
              onClick={() => {
                setShowLetterDropdown(prev => !prev);
                setShowDigitPad(false);
              }}
              className={`w-full min-h-[50px] px-3.5 py-2 rounded-xl text-left border flex items-center justify-between transition-all ${
                showLetterDropdown
                  ? 'border-amber-400 ring-2 ring-amber-400/30 bg-amber-500/10 text-amber-300 shadow-md'
                  : isDarkMode
                    ? 'bg-slate-950 border-slate-800 text-slate-100 hover:border-amber-500/50 hover:bg-slate-900'
                    : 'bg-white border-slate-300 text-slate-900 hover:border-amber-500'
              }`}
            >
              <div className="flex items-center space-x-2.5 truncate">
                <div className="w-11 h-7 rounded-md bg-[#8A1538] border border-amber-400/60 flex items-center justify-center font-mono text-xs font-black text-white shadow-sm shrink-0">
                  {selectedLetter}
                </div>
                <div className="truncate">
                  <div className="text-xs font-bold truncate text-slate-100">{activePrefixObj.label}</div>
                  <div className="text-[10px] text-slate-400 truncate">{activePrefixObj.description}</div>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-slate-400 shrink-0 ml-1.5">
                <span className="text-[10px] hidden sm:inline">Change</span>
                <ChevronDown className={`w-4 h-4 text-amber-400 transition-transform ${showLetterDropdown ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {/* PART 1 Dropdown: Manual Add & Save for Future + Available Series List */}
            {showLetterDropdown && (
              <div className={`absolute top-full left-0 right-0 mt-1.5 z-50 rounded-2xl border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
                isDarkMode ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
              }`} style={{ minWidth: '310px' }}>
                
                {/* 1. MANUALLY ADD & SAVE FOR FUTURE USE SECTION */}
                <div className="p-3 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                      <Plus className="w-3.5 h-3.5 text-amber-400" />
                      <span>Manually Add & Save Letter</span>
                    </span>
                    <span className="text-[9px] text-slate-400">Saves for future use</span>
                  </div>

                  <form onSubmit={handleManualAddLetter} className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        placeholder="Letter (e.g. SUV, Q, G, W, VIP)"
                        value={manualLetterInput}
                        onChange={(e) => setManualLetterInput(e.target.value.toUpperCase())}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono font-bold text-amber-300 uppercase focus:outline-none focus:border-amber-400 placeholder:text-slate-600"
                      />
                      <button
                        type="submit"
                        disabled={!manualLetterInput.trim()}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs shadow transition-colors shrink-0 flex items-center space-x-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Save & Use</span>
                      </button>
                    </div>

                    <input
                      type="text"
                      placeholder="Optional description (e.g. Luxury VIP Fleet)"
                      value={manualLetterDesc}
                      onChange={(e) => setManualLetterDesc(e.target.value)}
                      className="w-full px-2.5 py-1 rounded-md bg-slate-950/70 border border-slate-800 text-[10px] text-slate-300 focus:outline-none focus:border-slate-600 placeholder:text-slate-600"
                    />
                  </form>
                </div>

                {/* 2. SAVED & QATAR SERIES LIST */}
                <div className="p-2 bg-slate-900/50 border-b border-slate-800 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                  <span>Available Qatar Series</span>
                  <span>{allPrefixes.length} registered</span>
                </div>

                <div className="max-h-56 overflow-y-auto p-1.5 space-y-1">
                  {allPrefixes.map((item, idx) => {
                    const isCustom = customPrefixes.some(cp => cp.prefix === item.prefix);
                    const isSelected = selectedLetter === item.prefix;
                    return (
                      <div
                        key={`${item.prefix}-${idx}`}
                        onClick={() => handleSelectLetter(item.prefix)}
                        className={`w-full p-2 rounded-xl cursor-pointer border flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 ring-1 ring-amber-500/40'
                            : isDarkMode
                              ? 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800 hover:border-slate-700 text-slate-200'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 truncate">
                          <span className="w-10 h-6 rounded bg-[#8A1538] border border-amber-400/40 flex items-center justify-center font-mono text-[11px] font-bold text-white shrink-0">
                            {item.prefix}
                          </span>
                          <div className="truncate">
                            <div className="text-xs font-bold truncate flex items-center space-x-1.5">
                              <span>{item.label}</span>
                              {isCustom && (
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                                  Saved Custom
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-400 truncate">{item.description}</div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1.5 shrink-0 ml-1.5">
                          {isSelected && (
                            <Check className="w-4 h-4 text-amber-400" />
                          )}
                          {isCustom && (
                            <button
                              type="button"
                              onClick={(e) => handleDeleteCustomPrefix(item.prefix, e)}
                              className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/50 transition-colors"
                              title="Delete saved prefix"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}
          </div>

          {/* ========================================================================= */}
          {/* PART 2: Digits (Numbers) - Click Opens Number Pad for Direct Selection    */}
          {/* ========================================================================= */}
          <div className="md:col-span-7 relative" ref={digitRef}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                <Hash className="w-3.5 h-3.5 text-amber-400" />
                <span>Part 2: Digits (Click to Open Number Pad) *</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Touch Pad & Keyboard Enabled</span>
            </div>

            {/* Digit Display Trigger Button */}
            <button
              type="button"
              onClick={() => {
                setShowDigitPad(prev => !prev);
                setShowLetterDropdown(false);
              }}
              className={`w-full min-h-[50px] px-3.5 py-2 rounded-xl text-left border flex items-center justify-between transition-all ${
                showDigitPad
                  ? 'border-amber-400 ring-2 ring-amber-400/30 bg-amber-500/10 text-amber-300 shadow-md'
                  : isDarkMode
                    ? 'bg-slate-950 border-slate-800 text-slate-100 hover:border-amber-500/50 hover:bg-slate-900'
                    : 'bg-white border-slate-300 text-slate-900 hover:border-amber-500'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-mono font-black text-amber-400 text-base shadow-sm">
                  #
                </div>
                <div>
                  <div className="font-mono font-black text-lg text-amber-300 tracking-wider">
                    {selectedDigits || <span className="text-slate-500 text-sm font-normal">Click to enter numbers...</span>}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Full Registration: <span className="text-amber-400 font-mono font-bold">{selectedLetter} {selectedDigits || '----'}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 shrink-0">
                <span className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 border border-slate-700 font-bold flex items-center space-x-1">
                  <span>Number Pad</span>
                  <span className="text-xs">▾</span>
                </span>
              </div>
            </button>

            {/* PART 2: NUMBER PAD DROPDOWN */}
            {showDigitPad && (
              <div className={`absolute top-full right-0 left-0 md:-left-24 md:right-0 mt-1.5 z-50 rounded-2xl border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
                isDarkMode ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
              }`} style={{ minWidth: '330px' }}>
                
                {/* Header Switcher: Number Pad vs VIP Presets */}
                <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setDigitMode('numpad')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${
                        digitMode === 'numpad'
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Hash className="w-3.5 h-3.5" />
                      <span>Number Pad</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDigitMode('presets')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${
                        digitMode === 'presets'
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>VIP Presets</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowDigitPad(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                    title="Close Pad"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* MODE 1: INTERACTIVE NUMBER PAD */}
                {digitMode === 'numpad' && (
                  <div className="p-4 space-y-3">
                    
                    {/* Live Screen & Manual Input Box */}
                    <div className="relative">
                      <div className="p-3 rounded-xl bg-slate-900 border-2 border-amber-500/50 shadow-inner flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-bold uppercase text-slate-500">DIGITS:</span>
                          <input
                            ref={digitInputRef}
                            type="text"
                            value={selectedDigits}
                            onChange={handleManualDigitChange}
                            placeholder="Type numbers or tap below..."
                            className="bg-transparent font-mono font-black text-2xl text-amber-300 tracking-widest focus:outline-none w-48 placeholder:text-slate-600 placeholder:text-sm placeholder:font-normal"
                          />
                        </div>
                        {selectedDigits && (
                          <button
                            type="button"
                            onClick={handleKeypadClear}
                            className="text-[10px] font-bold text-red-400 hover:text-red-300 px-2 py-0.5 rounded bg-red-950/40 border border-red-800/40"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between px-1">
                        <span>Tap buttons below or type directly on keyboard</span>
                        <span className="text-amber-400 font-mono font-bold">{selectedDigits.length}/8 Digits</span>
                      </div>
                    </div>

                    {/* Quick VIP Shortcuts (00, 777, 888, 999, 7777, 8888) */}
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">Quick VIP Shortcuts:</div>
                      <div className="grid grid-cols-6 gap-1">
                        {['00', '777', '888', '999', '7777', '8888'].map(sc => (
                          <button
                            key={sc}
                            type="button"
                            onClick={() => handleInsertShortcut(sc)}
                            className="py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 hover:border-amber-500/40 hover:text-amber-300 border border-slate-800 font-mono text-[11px] font-bold text-slate-300 transition-colors"
                          >
                            {sc}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tactile 3x4 Number Pad Grid */}
                    <div className="grid grid-cols-3 gap-2">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleKeypadPress(num)}
                          className="h-12 rounded-xl bg-slate-900 hover:bg-amber-500/20 hover:border-amber-400/80 active:scale-95 border border-slate-800 font-mono font-black text-lg text-slate-100 shadow transition-all flex items-center justify-center select-none"
                        >
                          {num}
                        </button>
                      ))}

                      {/* Row 4: Clear, 0, Backspace */}
                      <button
                        type="button"
                        onClick={handleKeypadClear}
                        className="h-12 rounded-xl bg-red-950/30 hover:bg-red-900/50 active:scale-95 border border-red-900/50 text-red-300 text-xs font-bold shadow transition-all flex items-center justify-center select-none"
                      >
                        Clear (C)
                      </button>

                      <button
                        type="button"
                        onClick={() => handleKeypadPress('0')}
                        className="h-12 rounded-xl bg-slate-900 hover:bg-amber-500/20 hover:border-amber-400/80 active:scale-95 border border-slate-800 font-mono font-black text-lg text-slate-100 shadow transition-all flex items-center justify-center select-none"
                      >
                        0
                      </button>

                      <button
                        type="button"
                        onClick={handleKeypadBackspace}
                        className="h-12 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 border border-slate-700 text-slate-200 text-sm font-bold shadow transition-all flex items-center justify-center select-none"
                        title="Backspace"
                      >
                        <Delete className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Apply & Close Button */}
                    <button
                      type="button"
                      onClick={() => setShowDigitPad(false)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs shadow-lg active:scale-98 transition-all flex items-center justify-center space-x-1.5"
                    >
                      <Check className="w-4 h-4 font-black" />
                      <span>Confirm Plate ({selectedLetter} {selectedDigits || '----'})</span>
                    </button>
                  </div>
                )}

                {/* MODE 2: VIP PRESETS BROWSER */}
                {digitMode === 'presets' && (
                  <div className="p-3 space-y-2.5">
                    {/* Search & Categories */}
                    <div className="space-y-2">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Filter preset numbers..."
                          value={digitPresetSearch}
                          onChange={(e) => setDigitPresetSearch(e.target.value)}
                          className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-amber-300 font-mono focus:outline-none focus:border-amber-400 placeholder:text-slate-600"
                        />
                        <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
                      </div>

                      <div className="flex gap-1 overflow-x-auto pb-1 text-[10px]">
                        {categories.map(cat => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setDigitPresetCategory(cat)}
                            className={`px-2 py-1 rounded-md font-bold whitespace-nowrap transition-all ${
                              digitPresetCategory === cat
                                ? 'bg-amber-500 text-slate-950 shadow-sm'
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Presets Grid */}
                    <div className="max-h-56 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1">
                      {filteredPresets.map((item, idx) => (
                        <button
                          key={`${item.number}-${idx}`}
                          type="button"
                          onClick={() => {
                            setSelectedDigits(item.number);
                            notifyChange(selectedLetter, item.number);
                            setShowDigitPad(false);
                          }}
                          className={`p-2 rounded-xl text-left border flex flex-col justify-between transition-all ${
                            selectedDigits === item.number
                              ? 'bg-amber-500/20 border-amber-500 text-amber-300 ring-1 ring-amber-500/40 shadow-sm'
                              : isDarkMode
                                ? 'bg-slate-900/70 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="font-mono font-black text-sm text-amber-400">
                              {item.number}
                            </span>
                            {selectedDigits === item.number && (
                              <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <span className="text-[9px] text-slate-400 truncate mt-0.5">
                            {item.description}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
