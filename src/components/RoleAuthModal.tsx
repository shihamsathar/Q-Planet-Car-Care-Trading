import React, { useState } from 'react';
import { 
  X, 
  KeyRound, 
  Shield, 
  UserCheck, 
  Wrench, 
  Check, 
  Delete, 
  Sparkles, 
  Lock, 
  LogOut,
  AlertCircle,
  User,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Technician } from '../types';

export const RoleAuthModal: React.FC = () => {
  const { 
    isPinAuthOpen, 
    setIsPinAuthOpen, 
    technicians, 
    verifyTechnicianPin, 
    setRole, 
    currentUser,
    activeTechnician,
    logoutTechnician,
    isDarkMode 
  } = useApp();

  const [pin, setPin] = useState<string>('');
  const [selectedTech, setSelectedTech] = useState<Technician | null>(technicians[0]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'tech_pin' | 'manager_login' | 'sign_out'>('tech_pin');
  const [signOutSuccess, setSignOutSuccess] = useState(false);

  if (!isPinAuthOpen) return null;

  const handleDigitClick = (digit: string) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setErrorMsg(null);

      // Auto-submit on 4th digit
      if (nextPin.length === 4) {
        const ok = verifyTechnicianPin(nextPin);
        if (!ok) {
          setErrorMsg('Invalid 4-digit PIN. Try again.');
          setPin('');
        }
      }
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
    setErrorMsg(null);
  };

  const handleClear = () => {
    setPin('');
    setErrorMsg(null);
  };

  const handleTechSelect = (tech: Technician) => {
    setSelectedTech(tech);
    setPin('');
    setErrorMsg(null);
  };

  const handleDirectTechLogin = (tech: Technician) => {
    verifyTechnicianPin(tech.pin);
  };

  const handleExecuteSignOut = () => {
    logoutTechnician();
    setSignOutSuccess(true);
    setTimeout(() => {
      setSignOutSuccess(false);
      setIsPinAuthOpen(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150 overflow-y-auto">
      <div 
        className={`w-full max-w-md rounded-3xl shadow-2xl border overflow-hidden my-auto ${
          isDarkMode 
            ? 'bg-slate-900 border-slate-800 text-slate-100' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Workshop Authentication</h3>
              <p className="text-[11px] sm:text-xs text-slate-400">Sign In, Floor PIN & Sign Out</p>
            </div>
          </div>
          <button 
            onClick={() => setIsPinAuthOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active User Status Bar */}
        <div className="px-5 py-2.5 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-slate-400 truncate">Current Session:</span>
            <span className="font-bold text-amber-300 truncate">
              {activeTechnician ? activeTechnician.name : currentUser.name}
            </span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono capitalize">
            {activeTechnician ? 'Technician' : currentUser.role.replace('_', ' ')}
          </span>
        </div>

        {/* Tab Selector (Sign In Modes & Sign Out) */}
        <div className="p-3 sm:p-4 bg-slate-950/40 border-b border-slate-800/60 flex space-x-1.5 sm:space-x-2">
          <button
            onClick={() => { setAuthMode('tech_pin'); setErrorMsg(null); }}
            className={`flex-1 py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center space-x-1 sm:space-x-1.5 ${
              authMode === 'tech_pin'
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Floor PIN</span>
          </button>

          <button
            onClick={() => { setAuthMode('manager_login'); setErrorMsg(null); }}
            className={`flex-1 py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center space-x-1 sm:space-x-1.5 ${
              authMode === 'manager_login'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Manager</span>
          </button>

          <button
            onClick={() => { setAuthMode('sign_out'); setErrorMsg(null); }}
            className={`flex-1 py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center space-x-1 sm:space-x-1.5 ${
              authMode === 'sign_out'
                ? 'bg-red-600 text-white shadow-lg shadow-red-500/20'
                : 'bg-slate-800/70 text-red-400 hover:text-red-300'
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 max-h-[68vh] overflow-y-auto">
          
          {/* TAB 1: Floor Tech PIN */}
          {authMode === 'tech_pin' && (
            <div>
              {/* Technician Avatar Quick Selector */}
              <div className="mb-4">
                <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
                  Select Technician Profile
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {technicians.map(tech => (
                    <button
                      key={tech.id}
                      onClick={() => handleTechSelect(tech)}
                      className={`p-2 rounded-xl border flex flex-col items-center text-center transition-all ${
                        selectedTech?.id === tech.id
                          ? 'border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/30'
                          : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800'
                      }`}
                    >
                      <img 
                        src={tech.avatar} 
                        alt={tech.name} 
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover mb-1 border border-slate-700" 
                      />
                      <span className="text-[10px] sm:text-[11px] font-semibold truncate w-full">
                        {tech.name.split(' ')[0]}
                      </span>
                      <span className="text-[9px] text-slate-400 truncate w-full">
                        PIN: {tech.pin}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PIN Code Visual Indicators */}
              <div className="text-center my-3 sm:my-4">
                <div className="flex justify-center space-x-3 sm:space-x-4 mb-2">
                  {[0, 1, 2, 3].map(index => (
                    <div
                      key={index}
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 transition-all ${
                        pin.length > index
                          ? 'bg-emerald-400 border-emerald-400 scale-110 shadow-lg shadow-emerald-400/50'
                          : 'border-slate-700 bg-slate-800/80'
                      }`}
                    />
                  ))}
                </div>

                {errorMsg ? (
                  <p className="text-xs font-semibold text-red-400 flex items-center justify-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorMsg}</span>
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">
                    {selectedTech ? `Enter 4-digit PIN for ${selectedTech.name}` : 'Enter your 4-digit floor PIN'}
                  </p>
                )}
              </div>

              {/* Large Tactile PIN Keypad (>= 48px touch targets for floor use) */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-[280px] mx-auto mb-3 sm:mb-4">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit => (
                  <button
                    key={digit}
                    onClick={() => handleDigitClick(digit)}
                    className="h-12 sm:h-14 rounded-2xl bg-slate-800/80 hover:bg-slate-700 active:bg-emerald-600 active:text-white border border-slate-700/60 text-lg sm:text-xl font-bold transition-all shadow flex items-center justify-center"
                  >
                    {digit}
                  </button>
                ))}

                <button
                  onClick={handleClear}
                  className="h-12 sm:h-14 rounded-2xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 text-xs font-bold text-slate-400 transition-all flex items-center justify-center"
                >
                  CLEAR
                </button>

                <button
                  onClick={() => handleDigitClick('0')}
                  className="h-12 sm:h-14 rounded-2xl bg-slate-800/80 hover:bg-slate-700 active:bg-emerald-600 active:text-white border border-slate-700/60 text-lg sm:text-xl font-bold transition-all shadow flex items-center justify-center"
                >
                  0
                </button>

                <button
                  onClick={handleBackspace}
                  className="h-12 sm:h-14 rounded-2xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 text-slate-300 transition-all flex items-center justify-center"
                  aria-label="Backspace"
                >
                  <Delete className="w-5 h-5" />
                </button>
              </div>

              {/* Fast 1-Tap Login Button */}
              {selectedTech && (
                <button
                  onClick={() => handleDirectTechLogin(selectedTech)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>One-Tap Floor Unlock ({selectedTech.name})</span>
                </button>
              )}
            </div>
          )}

          {/* TAB 2: Manager & Advisor Sign-In */}
          {authMode === 'manager_login' && (
            <div className="space-y-3 sm:space-y-4">
              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300">
                <div className="font-bold flex items-center space-x-1.5 mb-1">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span>Administrative & Management Access</span>
                </div>
                Full access to financial analytics, CRM databases, tax invoices, POS collections, and team scheduling.
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => { setRole('admin'); setIsPinAuthOpen(false); }}
                  className="w-full p-3.5 sm:p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-left flex items-center justify-between transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-amber-300">Sarah Jenkins (General Manager)</div>
                      <div className="text-[11px] text-slate-400">Admin & Executive Control</div>
                    </div>
                  </div>
                  <Check className="w-5 h-5 text-amber-400 shrink-0 ml-2" />
                </button>

                <button
                  onClick={() => { setRole('service_advisor'); setIsPinAuthOpen(false); }}
                  className="w-full p-3.5 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-left flex items-center justify-between transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-cyan-300">Alex Morgan (Senior Advisor)</div>
                      <div className="text-[11px] text-slate-400">Vehicle Intake, Inspection & POS Billing</div>
                    </div>
                  </div>
                  <Check className="w-5 h-5 text-cyan-400 shrink-0 ml-2" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Sign Out / Lock Station */}
          {authMode === 'sign_out' && (
            <div className="space-y-4 text-center py-2">
              {signOutSuccess ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 animate-in zoom-in-95">
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-emerald-400" />
                  <h4 className="font-bold text-base text-emerald-300">Signed Out Successfully</h4>
                  <p className="text-xs text-slate-400 mt-1">Floor terminal locked. Redirecting...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto">
                    <LogOut className="w-7 h-7" />
                  </div>

                  <div>
                    <h4 className="font-bold text-base text-slate-100">Sign Out of Workshop Session</h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                      Lock active floor terminal and log out {activeTechnician ? activeTechnician.name : currentUser.name}.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-left text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Active User:</span>
                      <span className="font-semibold text-slate-200">{currentUser.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Current Role:</span>
                      <span className="font-semibold text-amber-400 capitalize">{currentUser.role.replace('_', ' ')}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <button
                      onClick={handleExecuteSignOut}
                      className="flex-1 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-red-600/30 active:scale-95 transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Confirm Sign Out</span>
                    </button>

                    <button
                      onClick={() => setIsPinAuthOpen(false)}
                      className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

