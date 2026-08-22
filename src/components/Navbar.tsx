import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Shield, 
  Wrench, 
  UserCheck, 
  KeyRound, 
  Moon, 
  Sun, 
  Bell, 
  FileCode2, 
  PlusCircle, 
  AlertTriangle, 
  Calendar, 
  CheckCircle2, 
  DollarSign, 
  Layers, 
  Clock, 
  Sparkles,
  Users,
  Box,
  BarChart3,
  Search,
  Receipt,
  Menu,
  X,
  ChevronRight,
  LogOut,
  SlidersHorizontal,
  Grid
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { QPlanetLogo } from './Common/QPlanetLogo';
import { OmniSearchModal } from './Search/OmniSearchModal';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    currentRole, 
    activeTechnician, 
    setIsPinAuthOpen,
    setIsIntakeWizardOpen,
    setIsSpecsModalOpen,
    isDarkMode, 
    toggleDarkMode,
    activeTab,
    setActiveTab,
    lowStockItems,
    expiringIstimaras,
    jobCards
  } = useApp();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAllMenusOpen, setIsAllMenusOpen] = useState(false);

  // Global keyboard shortcut (Ctrl+K / Cmd+K) to open Omni Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeJobsCount = jobCards.filter(j => j.status !== 'delivered').length;
  const runningTimersCount = jobCards.filter(j => j.isTimerRunning).length;
  const totalAlertsCount = lowStockItems.length + expiringIstimaras.length;

  const roleColors: Record<UserRole, { bg: string; text: string; border: string; label: string; icon: any }> = {
    admin: {
      bg: isDarkMode ? 'bg-amber-500/10' : 'bg-amber-50',
      text: isDarkMode ? 'text-amber-400' : 'text-amber-700',
      border: 'border-amber-500/30',
      label: 'Admin / Manager',
      icon: Shield
    },
    service_advisor: {
      bg: isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-50',
      text: isDarkMode ? 'text-cyan-400' : 'text-cyan-700',
      border: 'border-cyan-500/30',
      label: 'Service Advisor',
      icon: UserCheck
    },
    technician: {
      bg: isDarkMode ? 'bg-emerald-500/10' : 'bg-emerald-50',
      text: isDarkMode ? 'text-emerald-400' : 'text-emerald-700',
      border: 'border-emerald-500/30',
      label: 'Floor Technician',
      icon: Wrench
    }
  };

  const currentRoleConfig = roleColors[currentRole];
  const RoleIcon = currentRoleConfig.icon;

  // All 8 primary navigation items
  const navMenuItems = [
    {
      id: 'dashboard' as const,
      label: 'Overview',
      icon: Layers,
      description: 'KPI metrics, revenue & quick status',
      badge: null
    },
    {
      id: 'kanban' as const,
      label: 'Live Floor',
      icon: Car,
      description: 'Vehicle bays, stage progress & job cards',
      badge: activeJobsCount > 0 ? `${activeJobsCount}` : null,
      badgeColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
    },
    {
      id: 'technician_floor' as const,
      label: 'Tech Mode',
      icon: Wrench,
      description: 'Floor technician task console & active timers',
      badge: runningTimersCount > 0 ? 'Timer Active' : null,
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 animate-pulse'
    },
    {
      id: 'crm' as const,
      label: 'CRM & Fleet',
      icon: Users,
      description: 'Qatar VIP customers, vehicle history & Istimara',
      badge: null
    },
    {
      id: 'invoicing' as const,
      label: 'Invoices & POS',
      icon: DollarSign,
      description: 'Tax invoices, POS billing & QAR payment receipts',
      badge: null
    },
    {
      id: 'inventory' as const,
      label: 'Stock & Supplies',
      icon: Box,
      description: 'PPF rolls, ceramic coatings & low stock alerts',
      badge: lowStockItems.length > 0 ? `${lowStockItems.length} Low` : null,
      badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    },
    {
      id: 'analytics' as const,
      label: 'Analytics & Fiscal',
      icon: BarChart3,
      description: 'Daily, monthly, annual revenue & technician efficiency',
      badge: null
    },
    {
      id: 'schema_specs' as const,
      label: 'DB Specs',
      icon: FileCode2,
      description: 'PostgreSQL / Supabase schema & technical architecture',
      badge: null
    }
  ];

  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors ${
      isDarkMode 
        ? 'bg-slate-950/90 border-slate-800/90 text-slate-100' 
        : 'bg-white/90 border-slate-200 text-slate-900'
    }`}>
      
      {/* TIER 1: Top Brand, Actions & Profile Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Left: Real QPlanet Logo & Branding */}
          <div className="flex items-center space-x-2 sm:space-x-3 cursor-pointer shrink-0" onClick={() => setActiveTab('kanban')}>
            <QPlanetLogo size="sm" isDarkMode={isDarkMode} />
          </div>

          {/* Center: Global Search Bar Trigger (PC & Tablet) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className={`hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all max-w-xs xl:max-w-sm w-full truncate ${
              isDarkMode 
                ? 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-amber-500/50 hover:text-slate-200' 
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:border-amber-500/50'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">Search Jobs, Invoices, Collections...</span>
            <kbd className="ml-auto px-1.5 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-[10px] text-slate-400 font-mono shrink-0">⌘K</kbd>
          </button>

          {/* Right Action Tools & Profile */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5 shrink-0">
            
            {/* Mobile Search Icon Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`md:hidden p-2 rounded-xl border transition-colors ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              aria-label="Search"
              title="Search Jobs & Invoices"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Primary Action Button: New Job Card Intake Wizard */}
            <button
              id="btn-new-intake-wizard"
              onClick={() => setIsIntakeWizardOpen(true)}
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-amber-500/20 flex items-center space-x-1.5 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4 text-slate-950 font-black" />
              <span className="hidden sm:inline">New Job Card</span>
              <span className="sm:hidden">Intake</span>
            </button>

            {/* Quick 4-Digit Floor PIN Login Trigger */}
            <button
              id="btn-quick-pin-login"
              onClick={() => setIsPinAuthOpen(true)}
              className={`p-2 rounded-xl border flex items-center space-x-1.5 transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-emerald-400 hover:bg-slate-800 hover:border-emerald-500/40' 
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
              }`}
              title="Quick Technician PIN Pad"
            >
              <KeyRound className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold hidden xl:inline">PIN Auth</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                id="btn-notifications"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 rounded-xl border transition-colors relative ${
                  isDarkMode 
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
                aria-label="Notifications"
                title="Workshop Alerts"
              >
                <Bell className="w-4 h-4" />
                {totalAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                    {totalAlertsCount}
                  </span>
                )}
              </button>

              {isNotificationsOpen && (
                <div 
                  className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl shadow-2xl border p-4 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                    isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                    <h4 className="font-bold text-sm flex items-center space-x-2">
                      <Bell className="w-4 h-4 text-amber-400" />
                      <span>Live Workshop Alerts</span>
                    </h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {totalAlertsCount} pending
                    </span>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/40 py-2 space-y-2">
                    {expiringIstimaras.length > 0 && (
                      <div className="pt-2">
                        <div className="text-[11px] uppercase tracking-wider font-bold text-amber-400 flex items-center space-x-1 mb-1">
                          <Calendar className="w-3 h-3" />
                          <span>Istimara / Registration Expiry</span>
                        </div>
                        {expiringIstimaras.map((alert, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-1.5 text-xs">
                            <div className="flex justify-between font-semibold text-amber-300">
                              <span>{alert.vehiclePlate} ({alert.makeModel})</span>
                              <span>{alert.daysRemaining} days left</span>
                            </div>
                            <p className="text-slate-400 text-[11px] mt-0.5">
                              Owner: {alert.customerName} • Due: {alert.expiryDate}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {lowStockItems.length > 0 && (
                      <div className="pt-2">
                        <div className="text-[11px] uppercase tracking-wider font-bold text-red-400 flex items-center space-x-1 mb-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Low Inventory Warnings</span>
                        </div>
                        {lowStockItems.map(item => (
                          <div key={item.id} className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 mb-1.5 text-xs">
                            <div className="flex justify-between font-semibold text-red-300">
                              <span>{item.name}</span>
                              <span className="font-mono text-red-400">{item.currentStock} {item.unit} left</span>
                            </div>
                            <p className="text-slate-400 text-[11px] mt-0.5">
                              Min threshold: {item.minThreshold} {item.unit} • {item.location}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {totalAlertsCount === 0 && (
                      <div className="py-6 text-center text-slate-400 text-xs">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                        All workshop systems normal. No pending alerts.
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-700/50 flex justify-between text-xs">
                    <button 
                      onClick={() => { setIsNotificationsOpen(false); setActiveTab('inventory'); }}
                      className="text-amber-400 hover:underline font-medium"
                    >
                      View Inventory
                    </button>
                    <button 
                      onClick={() => setIsNotificationsOpen(false)}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle (Dark / Light) */}
            <button
              id="btn-toggle-theme"
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl border transition-colors ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              aria-label="Toggle Theme"
              title="Toggle Dark / Light Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile & Sign Out Trigger Button */}
            <button
              id="btn-user-profile-auth"
              onClick={() => setIsPinAuthOpen(true)}
              className={`flex items-center space-x-1.5 sm:space-x-2 pl-1.5 sm:pl-2 pr-2 sm:pr-2.5 py-1 rounded-xl border transition-all active:scale-95 ${
                currentRoleConfig.bg
              } ${currentRoleConfig.border} hover:ring-2 hover:ring-amber-400/30`}
              title="Click to Switch Role, Sign In, or Sign Out"
            >
              <img 
                src={activeTechnician ? activeTechnician.avatar : currentUser.avatar} 
                alt={currentUser.name}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg object-cover ring-1 ring-amber-400/50"
              />
              <div className="text-left hidden lg:block">
                <div className="text-xs font-bold leading-tight truncate max-w-[90px]">
                  {activeTechnician ? activeTechnician.name.split(' ')[0] : currentUser.name.split(' ')[0]}
                </div>
                <div className={`text-[9px] font-semibold uppercase tracking-wider flex items-center space-x-1 ${currentRoleConfig.text}`}>
                  <RoleIcon className="w-2 h-2 shrink-0" />
                  <span className="truncate">{activeTechnician ? 'Tech' : currentRoleConfig.label.split(' ')[0]}</span>
                </div>
              </div>
            </button>

            {/* All Menus Drawer Trigger Button (Always visible on all screens!) */}
            <button
              id="btn-open-all-menus"
              onClick={() => setIsAllMenusOpen(true)}
              className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border flex items-center space-x-1.5 transition-all text-xs font-bold ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800 hover:border-amber-500/50' 
                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
              }`}
              title="Open Complete Menu Drawer"
            >
              <Grid className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">All Menus</span>
            </button>

          </div>
        </div>
      </div>

      {/* TIER 2: Secondary Fluid Horizontal Navigation Strip (Visible on PC, Laptop, Tablet & Mobile!) */}
      <div className={`w-full border-t border-slate-800/80 px-2 sm:px-6 lg:px-8 py-1.5 ${
        isDarkMode ? 'bg-slate-950/95' : 'bg-slate-100/95'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <nav 
            className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto no-scrollbar py-0.5 w-full scroll-smooth"
            aria-label="Main Navigation Tabs"
          >
            {navMenuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shrink-0 whitespace-nowrap active:scale-95 ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-black'
                      : isDarkMode
                        ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent hover:border-slate-800'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-white border border-transparent hover:border-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-amber-400/80'}`} />
                  <span>{item.label}</span>

                  {/* Optional dynamic counter/status badge */}
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono font-bold border ${
                      isActive 
                        ? 'bg-slate-950 text-amber-300 border-slate-900' 
                        : item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Global Omni Search Modal (Jobs, Invoices, Daily/Monthly/Annual Collections) */}
      <OmniSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* COMPREHENSIVE "ALL MENUS" SLIDE-OVER DRAWER (For PC & Mobile Screen Freedom) */}
      {isAllMenusOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsAllMenusOpen(false)}
          />

          {/* Slide-Over Drawer Container */}
          <div className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md shadow-2xl border-l flex flex-col animate-in slide-in-from-right duration-250 ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Grid className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-100">All Workshop Menus</h3>
                  <p className="text-xs text-slate-400">Complete Module Directory & Quick Navigation</p>
                </div>
              </div>

              <button
                onClick={() => setIsAllMenusOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors"
                aria-label="Close Menus"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current Active Session Strip */}
            <div className="px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2.5 truncate">
                <img 
                  src={activeTechnician ? activeTechnician.avatar : currentUser.avatar} 
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-amber-400/50 shrink-0"
                />
                <div className="truncate">
                  <div className="font-bold text-slate-200 truncate">
                    {activeTechnician ? activeTechnician.name : currentUser.name}
                  </div>
                  <div className="text-[10px] text-amber-400 font-semibold capitalize">
                    {activeTechnician ? 'Floor Technician' : currentUser.role.replace('_', ' ')}
                  </div>
                </div>
              </div>

              <button
                onClick={() => { setIsAllMenusOpen(false); setIsPinAuthOpen(true); }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 text-[11px] font-bold transition-colors flex items-center space-x-1"
              >
                <KeyRound className="w-3 h-3" />
                <span>Auth / Sign Out</span>
              </button>
            </div>

            {/* Menu List Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
                Workshop Operations & Management
              </div>

              {navMenuItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsAllMenusOpen(false);
                    }}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all group ${
                      isActive
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300 ring-1 ring-amber-500/30'
                        : isDarkMode
                          ? 'bg-slate-900/70 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 text-slate-200'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 truncate">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive 
                          ? 'bg-amber-500 text-slate-950 font-black' 
                          : 'bg-slate-800 text-amber-400 group-hover:bg-slate-700'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-sm flex items-center space-x-2">
                          <span className={isActive ? 'text-amber-300 font-black' : 'text-slate-100'}>{item.label}</span>
                          {item.badge && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-slate-800 text-amber-400 font-mono">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 truncate mt-0.5">
                          {item.description}
                        </div>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? 'text-amber-400 translate-x-1' : 'text-slate-500 group-hover:text-slate-300'
                    }`} />
                  </button>
                );
              })}

              {/* Quick Actions in Menu Drawer */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                  Quick Actions & Tools
                </div>

                <button
                  onClick={() => {
                    setIsAllMenusOpen(false);
                    setIsIntakeWizardOpen(true);
                  }}
                  className="w-full p-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-black text-sm flex items-center justify-between shadow-lg shadow-amber-500/20"
                >
                  <div className="flex items-center space-x-2.5">
                    <PlusCircle className="w-5 h-5" />
                    <span>Create New Job Card</span>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setIsAllMenusOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="w-full p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-bold flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2.5">
                    <Search className="w-4 h-4 text-amber-400" />
                    <span>Global Search & Collections</span>
                  </div>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 font-mono">⌘K</kbd>
                </button>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>QPlanet Auto Detailing POS</span>
              </div>
              <button
                onClick={() => {
                  setIsAllMenusOpen(false);
                  setIsPinAuthOpen(true);
                }}
                className="text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </>
      )}

    </header>
  );
};

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, isDarkMode, jobCards, setIsIntakeWizardOpen, setIsPinAuthOpen } = useApp();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activeJobsCount = jobCards.filter(j => j.status !== 'delivered').length;

  return (
    <>
      <nav 
        aria-label="Mobile Navigation" 
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl px-2 py-1.5 transition-colors shadow-2xl ${
          isDarkMode 
            ? 'bg-slate-950/95 border-slate-800 text-slate-400' 
            : 'bg-white/95 border-slate-200 text-slate-600'
        }`}
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          
          {/* 1. Floor */}
          <button
            id="mobile-tab-kanban"
            onClick={() => setActiveTab('kanban')}
            className={`flex flex-col items-center justify-center min-h-[48px] min-w-[50px] rounded-xl relative transition-all ${
              activeTab === 'kanban'
                ? 'text-amber-400 font-black'
                : 'hover:text-slate-200 text-slate-400'
            }`}
          >
            <Car className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 font-bold">Floor</span>
            {activeJobsCount > 0 && (
              <span className="absolute top-1 right-2 w-3.5 h-3.5 rounded-full bg-amber-500 text-[9px] font-black text-slate-950 flex items-center justify-center">
                {activeJobsCount}
              </span>
            )}
          </button>

          {/* 2. Tech Tasks */}
          <button
            id="mobile-tab-technician"
            onClick={() => setActiveTab('technician_floor')}
            className={`flex flex-col items-center justify-center min-h-[48px] min-w-[50px] rounded-xl transition-all ${
              activeTab === 'technician_floor'
                ? 'text-emerald-400 font-black'
                : 'hover:text-slate-200 text-slate-400'
            }`}
          >
            <Wrench className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 font-bold">Tasks</span>
          </button>

          {/* 3. Center Big Intake Button */}
          <button
            id="mobile-btn-quick-intake"
            onClick={() => setIsIntakeWizardOpen(true)}
            className="flex flex-col items-center justify-center -mt-5 w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-600 text-slate-950 font-black shadow-xl shadow-amber-500/30 active:scale-95 transition-transform border-2 border-slate-950"
            aria-label="New Intake Job Card"
          >
            <PlusCircle className="w-6 h-6 text-slate-950" />
          </button>

          {/* 4. POS / Invoices */}
          <button
            id="mobile-tab-invoicing"
            onClick={() => setActiveTab('invoicing')}
            className={`flex flex-col items-center justify-center min-h-[48px] min-w-[50px] rounded-xl transition-all ${
              activeTab === 'invoicing'
                ? 'text-amber-400 font-black'
                : 'hover:text-slate-200 text-slate-400'
            }`}
          >
            <DollarSign className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 font-bold">POS</span>
          </button>

          {/* 5. Sign In / Out & PIN Auth */}
          <button
            id="mobile-btn-auth-signout"
            onClick={() => setIsPinAuthOpen(true)}
            className="flex flex-col items-center justify-center min-h-[48px] min-w-[50px] rounded-xl transition-all hover:text-amber-300 text-slate-400"
          >
            <Users className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] mt-0.5 font-bold">Auth/Out</span>
          </button>

        </div>
      </nav>

      {/* Mobile Search Modal */}
      <OmniSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

