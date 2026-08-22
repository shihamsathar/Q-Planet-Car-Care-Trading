import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar, MobileNav } from './components/Navbar';
import { FloorKanban } from './components/FloorKanban/FloorKanban';
import { TechnicianFloorView } from './components/FloorKanban/TechnicianFloorView';
import { CustomerRegistry } from './components/CRM/CustomerRegistry';
import { InvoicingPOS } from './components/Billing/InvoicingPOS';
import { InventoryManagement } from './components/Inventory/InventoryManagement';
import { ExecutiveDashboard } from './components/Analytics/ExecutiveDashboard';
import { DatabaseDocsView } from './components/DatabaseSchema/DatabaseDocsView';
import { IntakeWizardModal } from './components/IntakeWizard/IntakeWizardModal';
import { JobCardDetailModal } from './components/FloorKanban/JobCardDetailModal';
import { RoleAuthModal } from './components/RoleAuthModal';

const MainContent: React.FC = () => {
  const { activeTab, isDarkMode } = useApp();

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} flex flex-col font-sans transition-colors relative workshop-bg-grid overflow-x-hidden`}>
      {/* Ambient Studio Lighting Accents */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-amber-500/10 studio-glow-accent pointer-events-none" />
      <div className="fixed bottom-1/3 right-10 w-96 h-96 bg-blue-600/10 studio-glow-accent pointer-events-none" />
      <div className="fixed bottom-0 left-10 w-80 h-80 bg-purple-600/10 studio-glow-accent pointer-events-none" />

      {/* Top Header & Sub-Nav Strip (Visible across PC, Laptop, Tablet & Mobile) */}
      <Navbar />

      {/* Main Container Viewport (Fluid & Responsive on Mobile, Tablet & High-Res PC Monitors) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-6 pb-24 md:pb-8 relative z-10">
        {(activeTab === 'dashboard' || activeTab === 'analytics') && <ExecutiveDashboard />}
        {activeTab === 'kanban' && <FloorKanban />}
        {activeTab === 'technician_floor' && <TechnicianFloorView />}
        {activeTab === 'crm' && <CustomerRegistry />}
        {activeTab === 'invoicing' && <InvoicingPOS />}
        {activeTab === 'inventory' && <InventoryManagement />}
        {(activeTab === 'schema_specs' || (activeTab as any) === 'database_schema') && <DatabaseDocsView />}
      </main>

      {/* Mobile Sticky Quick-Action Navigation Bar (Touch targets >= 48px) */}
      <MobileNav />

      {/* Global Modals */}
      <IntakeWizardModal />
      <JobCardDetailModal />
      <RoleAuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

