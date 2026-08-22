import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  JobCard, 
  Customer, 
  InventoryItem, 
  ServiceItem, 
  Technician, 
  Invoice, 
  AppUser, 
  UserRole, 
  JobStatus, 
  DamageMarker, 
  JobPhoto,
  PaymentRecord,
  PaymentMethod
} from '../types';
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_JOB_CARDS, 
  INITIAL_INVENTORY, 
  INITIAL_SERVICES, 
  INITIAL_TECHNICIANS, 
  INITIAL_INVOICES, 
  CURRENT_APP_USERS 
} from '../data/mockData';

interface AppContextType {
  currentUser: AppUser;
  setCurrentUser: (user: AppUser) => void;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  activeTechnician: Technician | null;
  setActiveTechnician: (tech: Technician | null) => void;
  
  // Data lists
  customers: Customer[];
  jobCards: JobCard[];
  inventory: InventoryItem[];
  services: ServiceItem[];
  technicians: Technician[];
  invoices: Invoice[];
  
  // Modals & Navigation
  activeTab: 'dashboard' | 'crm' | 'kanban' | 'technician_floor' | 'invoicing' | 'inventory' | 'analytics' | 'schema_specs';
  setActiveTab: (tab: 'dashboard' | 'crm' | 'kanban' | 'technician_floor' | 'invoicing' | 'inventory' | 'analytics' | 'schema_specs') => void;
  
  isIntakeWizardOpen: boolean;
  setIsIntakeWizardOpen: (open: boolean) => void;
  selectedJobCard: JobCard | null;
  setSelectedJobCard: (job: JobCard | null) => void;
  selectedCustomer: Customer | null;
  setSelectedCustomer: (customer: Customer | null) => void;
  selectedInvoice: Invoice | null;
  setSelectedInvoice: (invoice: Invoice | null) => void;
  isPinAuthOpen: boolean;
  setIsPinAuthOpen: (open: boolean) => void;
  isSpecsModalOpen: boolean;
  setIsSpecsModalOpen: (open: boolean) => void;
  
  // Theme
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleDarkMode: () => void;
  
  // Quick Actions
  addJobCard: (newJob: Omit<JobCard, 'id' | 'createdAt' | 'timerSecondsElapsed' | 'isTimerRunning'>) => JobCard;
  updateJobCard: (id: string, updates: Partial<JobCard>) => void;
  updateJobStatus: (jobId: string, newStatus: JobStatus) => void;
  toggleChecklistItem: (jobId: string, itemId: string) => void;
  addDamageMarker: (jobId: string, marker: Omit<DamageMarker, 'id' | 'createdAt'>) => void;
  removeDamageMarker: (jobId: string, markerId: string) => void;
  addJobPhoto: (jobId: string, photo: Omit<JobPhoto, 'id' | 'timestamp' | 'uploadedBy'>) => void;
  toggleJobTimer: (jobId: string) => void;
  
  // CRM
  addCustomer: (customer: Omit<Customer, 'id' | 'totalVisits' | 'totalSpent' | 'createdAt'>) => Customer;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  
  // Invoicing & POS
  createInvoiceForJob: (job: JobCard, discountAmount?: number, taxRate?: number) => Invoice;
  processPayment: (invoiceId: string, amount: number, method: PaymentMethod, refNumber?: string, notes?: string) => void;
  
  // Inventory
  updateStock: (itemId: string, delta: number) => void;
  lowStockItems: InventoryItem[];
  expiringIstimaras: { customerName: string; vehiclePlate: string; makeModel: string; expiryDate: string; daysRemaining: number }[];
  
  // Floor PIN Login for Technicians
  verifyTechnicianPin: (pin: string) => boolean;
  logoutTechnician: () => void;
  triggerCelebration: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from local storage or defaults
  const [currentUser, setCurrentUser] = useState<AppUser>(() => {
    const saved = localStorage.getItem('apex_current_user');
    return saved ? JSON.parse(saved) : CURRENT_APP_USERS[0];
  });
  
  const [activeTechnician, setActiveTechnician] = useState<Technician | null>(() => {
    const saved = localStorage.getItem('apex_active_tech');
    return saved ? JSON.parse(saved) : null;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('apex_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [jobCards, setJobCards] = useState<JobCard[]>(() => {
    const saved = localStorage.getItem('apex_job_cards');
    return saved ? JSON.parse(saved) : INITIAL_JOB_CARDS;
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('apex_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [services] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [technicians] = useState<Technician[]>(INITIAL_TECHNICIANS);

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('apex_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'crm' | 'kanban' | 'technician_floor' | 'invoicing' | 'inventory' | 'analytics' | 'schema_specs'>('dashboard');
  const [isIntakeWizardOpen, setIsIntakeWizardOpen] = useState(false);
  const [selectedJobCard, setSelectedJobCard] = useState<JobCard | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isPinAuthOpen, setIsPinAuthOpen] = useState(false);
  const [isSpecsModalOpen, setIsSpecsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default sleek luxury dark theme

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('apex_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('apex_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('apex_job_cards', JSON.stringify(jobCards));
  }, [jobCards]);

  useEffect(() => {
    localStorage.setItem('apex_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('apex_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    if (activeTechnician) {
      localStorage.setItem('apex_active_tech', JSON.stringify(activeTechnician));
    } else {
      localStorage.removeItem('apex_active_tech');
    }
  }, [activeTechnician]);

  // Handle active timers ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setJobCards(prevJobs => 
        prevJobs.map(job => {
          if (job.isTimerRunning) {
            return {
              ...job,
              timerSecondsElapsed: job.timerSecondsElapsed + 1
            };
          }
          return job;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const setRole = (role: UserRole) => {
    if (role === 'technician') {
      const defaultTech = technicians[0];
      setActiveTechnician(defaultTech);
      setCurrentUser({
        id: `user-${defaultTech.id}`,
        name: defaultTech.name,
        email: `${defaultTech.name.toLowerCase().replace(' ', '.')}@apexautolab.com`,
        role: 'technician',
        technicianId: defaultTech.id,
        avatar: defaultTech.avatar
      });
      setActiveTab('technician_floor');
    } else if (role === 'service_advisor') {
      setActiveTechnician(null);
      setCurrentUser(CURRENT_APP_USERS[1]);
      if (activeTab === 'technician_floor') setActiveTab('kanban');
    } else {
      setActiveTechnician(null);
      setCurrentUser(CURRENT_APP_USERS[0]);
    }
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore in environments without canvas
    }
  };

  const updateJobCard = (id: string, updates: Partial<JobCard>) => {
    setJobCards(prev => prev.map(j => (j.id === id ? { ...j, ...updates } : j)));
    if (selectedJobCard && selectedJobCard.id === id) {
      setSelectedJobCard(prev => (prev ? { ...prev, ...updates } : null));
    }
  };

  const updateJobStatus = (jobId: string, newStatus: JobStatus) => {
    setJobCards(prev => prev.map(job => {
      if (job.id === jobId) {
        // If transitioning to ready or delivered, stop timer and trigger celebration
        const isFinished = newStatus === 'ready' || newStatus === 'delivered';
        if (isFinished) {
          triggerCelebration();
        }
        return {
          ...job,
          status: newStatus,
          isTimerRunning: isFinished ? false : job.isTimerRunning,
          actualDeliveryDate: newStatus === 'delivered' ? new Date().toISOString() : job.actualDeliveryDate
        };
      }
      return job;
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const toggleChecklistItem = (jobId: string, itemId: string) => {
    setJobCards(prev => prev.map(job => {
      if (job.id !== jobId) return job;
      const updatedChecklist = job.checklist.map(chk => {
        if (chk.id !== itemId) return chk;
        const nowCompleted = !chk.isCompleted;
        return {
          ...chk,
          isCompleted: nowCompleted,
          completedBy: nowCompleted ? (activeTechnician?.name || currentUser.name) : undefined,
          completedAt: nowCompleted ? new Date().toISOString() : undefined
        };
      });
      return { ...job, checklist: updatedChecklist };
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => {
        if (!prev) return null;
        const updated = prev.checklist.map(chk => 
          chk.id === itemId 
            ? { 
                ...chk, 
                isCompleted: !chk.isCompleted, 
                completedBy: !chk.isCompleted ? (activeTechnician?.name || currentUser.name) : undefined, 
                completedAt: !chk.isCompleted ? new Date().toISOString() : undefined 
              } 
            : chk
        );
        return { ...prev, checklist: updated };
      });
    }
  };

  const addDamageMarker = (jobId: string, marker: Omit<DamageMarker, 'id' | 'createdAt'>) => {
    const newMarker: DamageMarker = {
      ...marker,
      id: `dmg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString()
    };

    setJobCards(prev => prev.map(job => {
      if (job.id === jobId) {
        return { ...job, damageMarkers: [...job.damageMarkers, newMarker] };
      }
      return job;
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => prev ? { ...prev, damageMarkers: [...prev.damageMarkers, newMarker] } : null);
    }
  };

  const removeDamageMarker = (jobId: string, markerId: string) => {
    setJobCards(prev => prev.map(job => {
      if (job.id === jobId) {
        return { ...job, damageMarkers: job.damageMarkers.filter(m => m.id !== markerId) };
      }
      return job;
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => prev ? { ...prev, damageMarkers: prev.damageMarkers.filter(m => m.id !== markerId) } : null);
    }
  };

  const addJobPhoto = (jobId: string, photo: Omit<JobPhoto, 'id' | 'timestamp' | 'uploadedBy'>) => {
    const newPhoto: JobPhoto = {
      ...photo,
      id: `p-${Date.now()}`,
      timestamp: new Date().toISOString(),
      uploadedBy: activeTechnician?.name || currentUser.name
    };

    setJobCards(prev => prev.map(job => {
      if (job.id === jobId) {
        return { ...job, photos: [...job.photos, newPhoto] };
      }
      return job;
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => prev ? { ...prev, photos: [...prev.photos, newPhoto] } : null);
    }
  };

  const toggleJobTimer = (jobId: string) => {
    setJobCards(prev => prev.map(job => {
      if (job.id === jobId) {
        const nextState = !job.isTimerRunning;
        return {
          ...job,
          isTimerRunning: nextState,
          lastTimerStartedAt: nextState ? new Date().toISOString() : job.lastTimerStartedAt
        };
      }
      return job;
    }));

    if (selectedJobCard && selectedJobCard.id === jobId) {
      setSelectedJobCard(prev => prev ? { ...prev, isTimerRunning: !prev.isTimerRunning } : null);
    }
  };

  const addJobCard = (newJobData: Omit<JobCard, 'id' | 'createdAt' | 'timerSecondsElapsed' | 'isTimerRunning'>) => {
    const newJob: JobCard = {
      ...newJobData,
      id: `job-${Date.now()}`,
      createdAt: new Date().toISOString(),
      timerSecondsElapsed: 0,
      isTimerRunning: false
    };

    // Auto-deduct inventory if services have item deductions
    newJob.selectedServices.forEach(srv => {
      const match = services.find(s => s.id === srv.serviceId);
      if (match && match.inventoryDeductions) {
        match.inventoryDeductions.forEach(ded => {
          updateStock(ded.inventoryItemId, -ded.quantity);
        });
      }
    });

    setJobCards(prev => [newJob, ...prev]);

    // Update customer visit count
    setCustomers(prev => prev.map(c => {
      if (c.id === newJob.customerId) {
        return {
          ...c,
          totalVisits: c.totalVisits + 1,
          totalSpent: c.totalSpent + newJob.totalAmount
        };
      }
      return c;
    }));

    triggerCelebration();
    return newJob;
  };

  const addCustomer = (customerData: Omit<Customer, 'id' | 'totalVisits' | 'totalSpent' | 'createdAt'>) => {
    const newCust: Customer = {
      ...customerData,
      id: `cust-${Date.now()}`,
      totalVisits: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCustomers(prev => [newCust, ...prev]);
    return newCust;
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    if (selectedCustomer && selectedCustomer.id === id) {
      setSelectedCustomer(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const updateStock = (itemId: string, delta: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        const nextStock = Math.max(0, item.currentStock + delta);
        return { ...item, currentStock: nextStock };
      }
      return item;
    }));
  };

  const createInvoiceForJob = (job: JobCard, discountAmount = 0, taxRate = 5) => {
    const items = [
      ...job.selectedServices.map((s, idx) => ({
        id: `ii-srv-${idx}-${Date.now()}`,
        description: s.name,
        quantity: 1,
        unitPrice: s.price,
        total: s.price
      })),
      ...job.customAddons.map((a, idx) => ({
        id: `ii-add-${idx}-${Date.now()}`,
        description: `${a.name} (Custom Add-on)`,
        quantity: 1,
        unitPrice: a.price,
        total: a.price
      }))
    ];

    const subtotal = items.reduce((acc, item) => acc + item.total, 0);
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = (taxableAmount * taxRate) / 100;
    const grandTotal = taxableAmount + taxAmount;

    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      jobCardId: job.id,
      jobCode: job.jobCode,
      customerId: job.customerId,
      customerName: job.customerName,
      customerPhone: job.customerPhone,
      customerEmail: job.customerEmail,
      vehiclePlate: job.vehiclePlate,
      vehicleMakeModel: `${job.vehicleMake} ${job.vehicleModel} (${job.vehicleYear})`,
      items,
      subtotal,
      discountPercentage: subtotal > 0 ? (discountAmount / subtotal) * 100 : 0,
      discountAmount,
      taxRatePercentage: taxRate,
      taxAmount,
      grandTotal,
      amountPaid: 0,
      balanceDue: grandTotal,
      status: 'issued',
      paymentRecords: [],
      issuedDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      terms: 'Thank you for choosing Apex Auto Detailing. 100% Satisfaction Guarantee. Ceramic & PPF Warranty certificates issued post-cure.'
    };

    setInvoices(prev => [newInvoice, ...prev]);
    updateJobCard(job.id, { invoiceId: newInvoice.id });
    return newInvoice;
  };

  const processPayment = (invoiceId: string, amount: number, method: PaymentMethod, refNumber?: string, notes?: string) => {
    const paymentRecord: PaymentRecord = {
      id: `pay-${Date.now()}`,
      invoiceId,
      amount,
      method,
      referenceNumber: refNumber || `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      processedBy: currentUser.name,
      timestamp: new Date().toISOString(),
      notes
    };

    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        const newPaid = inv.amountPaid + amount;
        const newBalance = Math.max(0, inv.grandTotal - newPaid);
        const newStatus = newBalance <= 0 ? 'paid' : 'partially_paid';
        
        // Also update corresponding job card if fully paid
        if (newStatus === 'paid') {
          updateJobCard(inv.jobCardId, { isPaid: true });
        }

        return {
          ...inv,
          amountPaid: newPaid,
          balanceDue: newBalance,
          status: newStatus,
          paidDate: newStatus === 'paid' ? new Date().toISOString().split('T')[0] : inv.paidDate,
          paymentRecords: [...inv.paymentRecords, paymentRecord]
        };
      }
      return inv;
    }));

    if (selectedInvoice && selectedInvoice.id === invoiceId) {
      setSelectedInvoice(prev => {
        if (!prev) return null;
        const newPaid = prev.amountPaid + amount;
        const newBalance = Math.max(0, prev.grandTotal - newPaid);
        return {
          ...prev,
          amountPaid: newPaid,
          balanceDue: newBalance,
          status: newBalance <= 0 ? 'paid' : 'partially_paid',
          paymentRecords: [...prev.paymentRecords, paymentRecord]
        };
      });
    }

    triggerCelebration();
  };

  // Technician Quick PIN verification
  const verifyTechnicianPin = (pin: string): boolean => {
    const match = technicians.find(t => t.pin === pin);
    if (match) {
      setActiveTechnician(match);
      setCurrentUser({
        id: `user-${match.id}`,
        name: match.name,
        email: `${match.name.toLowerCase().replace(' ', '.')}@apexautolab.com`,
        role: 'technician',
        technicianId: match.id,
        avatar: match.avatar
      });
      setActiveTab('technician_floor');
      setIsPinAuthOpen(false);
      return true;
    }
    return false;
  };

  const logoutTechnician = () => {
    setActiveTechnician(null);
    setCurrentUser(CURRENT_APP_USERS[0]);
    setActiveTab('dashboard');
  };

  // Computed Alerts
  const lowStockItems = inventory.filter(i => i.currentStock <= i.minThreshold);

  const expiringIstimaras = customers.flatMap(c => 
    c.vehicles.map(v => {
      const expiry = new Date(v.istimaraExpiryDate).getTime();
      const now = new Date('2026-08-21').getTime();
      const daysRemaining = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
      return {
        customerName: c.name,
        vehiclePlate: v.plateNumber,
        makeModel: `${v.make} ${v.model}`,
        expiryDate: v.istimaraExpiryDate,
        daysRemaining
      };
    })
  ).filter(item => item.daysRemaining <= 30); // 30 days window

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      currentRole: currentUser.role,
      setRole,
      activeTechnician,
      setActiveTechnician,
      customers,
      jobCards,
      inventory,
      services,
      technicians,
      invoices,
      activeTab,
      setActiveTab,
      isIntakeWizardOpen,
      setIsIntakeWizardOpen,
      selectedJobCard,
      setSelectedJobCard,
      selectedCustomer,
      setSelectedCustomer,
      selectedInvoice,
      setSelectedInvoice,
      isPinAuthOpen,
      setIsPinAuthOpen,
      isSpecsModalOpen,
      setIsSpecsModalOpen,
      isDarkMode,
      setIsDarkMode,
      toggleDarkMode,
      addJobCard,
      updateJobCard,
      updateJobStatus,
      toggleChecklistItem,
      addDamageMarker,
      removeDamageMarker,
      addJobPhoto,
      toggleJobTimer,
      addCustomer,
      updateCustomer,
      createInvoiceForJob,
      processPayment,
      updateStock,
      lowStockItems,
      expiringIstimaras,
      verifyTechnicianPin,
      logoutTechnician,
      triggerCelebration
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
