import React, { useState, useMemo } from 'react';
import { 
  Search, 
  X, 
  Car, 
  Receipt, 
  Calendar, 
  DollarSign, 
  Download, 
  Printer, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Filter, 
  CreditCard, 
  Banknote, 
  Building2, 
  Sparkles,
  ChevronRight,
  TrendingUp,
  FileText,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { JobCard, Invoice, PaymentRecord } from '../../types';
import { QPLANET_BRAND, BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { printFormattedHtml, exportToCSV } from '../../utils/exportAndPrintUtils';

export type SearchTab = 'jobs' | 'invoices' | 'daily_collection' | 'monthly_collection' | 'annual_collection';

interface OmniSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: SearchTab;
}

export const OmniSearchModal: React.FC<OmniSearchModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'jobs'
}) => {
  const { 
    jobCards, 
    invoices, 
    setSelectedJobCard, 
    setSelectedInvoice, 
    setActiveTab, 
    isDarkMode 
  } = useApp();

  const [currentTab, setCurrentTab] = useState<SearchTab>(initialTab);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  const [selectedYear, setSelectedYear] = useState(() => String(new Date().getFullYear()));

  // Reset or switch tabs
  const handleTabChange = (tab: SearchTab) => {
    setCurrentTab(tab);
    setQuery('');
  };

  // 1. FILTERED JOBS
  const filteredJobs = useMemo(() => {
    return jobCards.filter(j => {
      const matchQuery = !query.trim() || 
        j.jobCode.toLowerCase().includes(query.toLowerCase()) ||
        j.customerName.toLowerCase().includes(query.toLowerCase()) ||
        j.customerPhone.includes(query) ||
        j.vehiclePlate.toLowerCase().includes(query.toLowerCase()) ||
        j.vehicleMake.toLowerCase().includes(query.toLowerCase()) ||
        j.vehicleModel.toLowerCase().includes(query.toLowerCase()) ||
        (j.vinChassis && j.vinChassis.toLowerCase().includes(query.toLowerCase()));
      
      const matchStatus = statusFilter === 'all' || j.status === statusFilter;
      return matchQuery && matchStatus;
    });
  }, [jobCards, query, statusFilter]);

  // 2. FILTERED INVOICES
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchQuery = !query.trim() ||
        inv.invoiceNumber.toLowerCase().includes(query.toLowerCase()) ||
        inv.customerName.toLowerCase().includes(query.toLowerCase()) ||
        inv.customerPhone.includes(query) ||
        inv.vehiclePlate.toLowerCase().includes(query.toLowerCase()) ||
        inv.vehicleMakeModel.toLowerCase().includes(query.toLowerCase()) ||
        inv.jobCode.toLowerCase().includes(query.toLowerCase());

      const matchStatus = statusFilter === 'all' || inv.status === statusFilter;
      return matchQuery && matchStatus;
    });
  }, [invoices, query, statusFilter]);

  // 3. DAILY COLLECTION CALCULATION
  const dailyData = useMemo(() => {
    // Extract payments made on selected date or invoices issued on selected date
    const dayPayments: {
      payment: PaymentRecord;
      invoice: Invoice;
    }[] = [];

    invoices.forEach(inv => {
      (inv.paymentRecords || []).forEach(p => {
        const ts = p.timestamp || (p as any).paidAt || '';
        if (ts && ts.startsWith(selectedDate)) {
          dayPayments.push({ payment: p, invoice: inv });
        }
      });
    });

    const totalCollected = dayPayments.reduce((sum, item) => sum + item.payment.amount, 0);
    const cashTotal = dayPayments.filter(item => item.payment.method === 'cash').reduce((sum, item) => sum + item.payment.amount, 0);
    const cardTotal = dayPayments.filter(item => item.payment.method === 'credit_card').reduce((sum, item) => sum + item.payment.amount, 0);
    const transferTotal = dayPayments.filter(item => item.payment.method === 'bank_transfer' || item.payment.method === 'online_link').reduce((sum, item) => sum + item.payment.amount, 0);

    const invoicesOnDay = invoices.filter(inv => (inv.issuedDate || '').startsWith(selectedDate));
    const dayBilledAmount = invoicesOnDay.reduce((sum, inv) => sum + inv.grandTotal, 0);

    return {
      dayPayments,
      totalCollected,
      cashTotal,
      cardTotal,
      transferTotal,
      invoicesOnDay,
      dayBilledAmount
    };
  }, [invoices, selectedDate]);

  // 4. MONTHLY COLLECTION CALCULATION
  const monthlyData = useMemo(() => {
    const monthPayments: {
      payment: PaymentRecord;
      invoice: Invoice;
    }[] = [];

    invoices.forEach(inv => {
      (inv.paymentRecords || []).forEach(p => {
        const ts = p.timestamp || (p as any).paidAt || '';
        if (ts && ts.startsWith(selectedMonth)) {
          monthPayments.push({ payment: p, invoice: inv });
        }
      });
    });

    const totalCollected = monthPayments.reduce((sum, item) => sum + item.payment.amount, 0);
    const monthInvoices = invoices.filter(inv => (inv.issuedDate || '').startsWith(selectedMonth));
    const totalBilled = monthInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
    const totalPaidInvoices = monthInvoices.filter(inv => inv.status === 'paid').length;
    const pendingBalance = monthInvoices.reduce((sum, inv) => sum + inv.balanceDue, 0);

    return {
      monthPayments,
      totalCollected,
      monthInvoices,
      totalBilled,
      totalPaidInvoices,
      pendingBalance
    };
  }, [invoices, selectedMonth]);

  // 5. ANNUAL COLLECTION CALCULATION
  const annualData = useMemo(() => {
    const yearPayments: {
      payment: PaymentRecord;
      invoice: Invoice;
    }[] = [];

    invoices.forEach(inv => {
      (inv.paymentRecords || []).forEach(p => {
        const ts = p.timestamp || (p as any).paidAt || '';
        if (ts && ts.startsWith(selectedYear)) {
          yearPayments.push({ payment: p, invoice: inv });
        }
      });
    });

    const totalCollected = yearPayments.reduce((sum, item) => sum + item.payment.amount, 0);
    const yearInvoices = invoices.filter(inv => (inv.issuedDate || '').startsWith(selectedYear));
    const totalBilled = yearInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
    const totalVat = yearInvoices.reduce((sum, inv) => sum + inv.taxAmount, 0);
    const totalJobsCompleted = jobCards.filter(j => (j.createdAt || '').startsWith(selectedYear) && (j.status === 'ready' || j.status === 'delivered')).length;

    return {
      yearPayments,
      totalCollected,
      yearInvoices,
      totalBilled,
      totalVat,
      totalJobsCompleted
    };
  }, [invoices, jobCards, selectedYear]);

  // CSV DOWNLOAD EXPORTER
  const handleExportCSV = () => {
    let fileName = `qplanetcar_${currentTab}_${new Date().toISOString().split('T')[0]}.csv`;

    if (currentTab === 'jobs') {
      const headers = ['Job Code', 'Customer', 'Phone', 'Plate', 'Make', 'Model', 'Year', 'Segment', 'Status', 'Total Amount (QAR)', 'Created At'];
      const rows = filteredJobs.map(j => [
        j.jobCode, j.customerName, j.customerPhone, j.vehiclePlate, j.vehicleMake, j.vehicleModel, j.vehicleYear, j.vehicleSegment, j.status, j.totalAmount, j.createdAt
      ]);
      exportToCSV([headers, ...rows], fileName);
    } else if (currentTab === 'invoices') {
      const headers = ['Invoice #', 'Job Code', 'Customer', 'Phone', 'Plate', 'Grand Total (QAR)', 'Amount Paid (QAR)', 'Balance Due (QAR)', 'Status', 'Issued Date'];
      const rows = filteredInvoices.map(inv => [
        inv.invoiceNumber, inv.jobCode, inv.customerName, inv.customerPhone, inv.vehiclePlate, inv.grandTotal, inv.amountPaid, inv.balanceDue, inv.status, inv.issuedDate
      ]);
      exportToCSV([headers, ...rows], fileName);
    } else if (currentTab === 'daily_collection') {
      const headers = ['Receipt ID', 'Invoice #', 'Customer', 'Vehicle Plate', 'Amount (QAR)', 'Method', 'Timestamp', 'Processed By'];
      const rows = dailyData.dayPayments.map(item => [
        item.payment.id, item.invoice.invoiceNumber, item.invoice.customerName, item.invoice.vehiclePlate, item.payment.amount, item.payment.method, item.payment.timestamp, item.payment.processedBy
      ]);
      exportToCSV([headers, ...rows], fileName);
    } else if (currentTab === 'monthly_collection') {
      const headers = ['Invoice #', 'Customer', 'Vehicle', 'Total (QAR)', 'Paid (QAR)', 'Balance (QAR)', 'Status', 'Date'];
      const rows = monthlyData.monthInvoices.map(inv => [
        inv.invoiceNumber, inv.customerName, inv.vehicleMakeModel, inv.grandTotal, inv.amountPaid, inv.balanceDue, inv.status, inv.issuedDate
      ]);
      exportToCSV([headers, ...rows], fileName);
    } else if (currentTab === 'annual_collection') {
      const headers = ['Invoice #', 'Customer', 'Vehicle', 'Grand Total (QAR)', 'VAT 5% (QAR)', 'Paid (QAR)', 'Status', 'Issued Date'];
      const rows = annualData.yearInvoices.map(inv => [
        inv.invoiceNumber, inv.customerName, inv.vehicleMakeModel, inv.grandTotal, inv.taxAmount, inv.amountPaid, inv.status, inv.issuedDate
      ]);
      exportToCSV([headers, ...rows], fileName);
    }
  };

  // 1-CLICK PRINT REPORT
  const handlePrint = () => {
    let title = 'QPlanet Detailing Report';
    let body = '';

    if (currentTab === 'jobs') {
      title = 'Workshop Job Cards Ledger';
      body = `
        <div class="header">
          <div>
            <div class="brand-title">QPLANETCAR AUTO CARE</div>
            <div class="brand-sub">Workshop Floor Job Card Register • State of Qatar</div>
          </div>
          <div style="text-align:right;"><span class="badge badge-maroon">Job Cards</span></div>
        </div>
        <table>
          <thead>
            <tr><th>Job Code</th><th>Customer</th><th>Plate</th><th>Make / Model</th><th>Status</th><th class="text-right">Total</th></tr>
          </thead>
          <tbody>
            ${filteredJobs.map(j => `
              <tr>
                <td class="font-mono font-bold">${j.jobCode}</td>
                <td>${j.customerName}</td>
                <td class="font-bold">${j.vehiclePlate}</td>
                <td>${j.vehicleMake} ${j.vehicleModel} (${j.vehicleYear})</td>
                <td>${j.status}</td>
                <td class="text-right font-mono font-bold">${formatQAR(j.totalAmount)} QAR</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else if (currentTab === 'invoices') {
      title = 'Invoices & Billing Statement';
      body = `
        <div class="header">
          <div>
            <div class="brand-title">QPLANETCAR AUTO CARE</div>
            <div class="brand-sub">Accounts Receivable & Invoice Ledger • State of Qatar</div>
          </div>
          <div style="text-align:right;"><span class="badge badge-maroon">Invoicing</span></div>
        </div>
        <table>
          <thead>
            <tr><th>Invoice #</th><th>Job Code</th><th>Customer</th><th>Plate</th><th class="text-right">Total</th><th class="text-right">Paid</th><th class="text-right">Due</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${filteredInvoices.map(inv => `
              <tr>
                <td class="font-mono font-bold">${inv.invoiceNumber}</td>
                <td class="font-mono">${inv.jobCode}</td>
                <td>${inv.customerName}</td>
                <td class="font-bold">${inv.vehiclePlate}</td>
                <td class="text-right font-mono">${formatQAR(inv.grandTotal)}</td>
                <td class="text-right font-mono" style="color:#15803d;">${formatQAR(inv.amountPaid)}</td>
                <td class="text-right font-mono font-bold" style="color:#b91c1c;">${formatQAR(inv.balanceDue)}</td>
                <td>${inv.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else if (currentTab === 'daily_collection') {
      title = `Daily Register - ${selectedDate}`;
      body = `
        <div class="header">
          <div>
            <div class="brand-title">QPLANETCAR AUTO CARE</div>
            <div class="brand-sub">Daily Cashier Register Audit • ${selectedDate}</div>
          </div>
          <div style="text-align:right;"><span class="badge badge-maroon">${formatQAR(dailyData.totalCollected)} QAR</span></div>
        </div>
        <div class="grid-4" style="margin-bottom:12px;">
          <div class="info-card"><div class="label">Total Collected</div><div class="val" style="color:#15803d;">${formatQAR(dailyData.totalCollected)} QAR</div></div>
          <div class="info-card"><div class="label">Cash</div><div class="val">${formatQAR(dailyData.cashTotal)} QAR</div></div>
          <div class="info-card"><div class="label">Card / POS</div><div class="val">${formatQAR(dailyData.cardTotal)} QAR</div></div>
          <div class="info-card"><div class="label">Bank Transfer</div><div class="val">${formatQAR(dailyData.transferTotal)} QAR</div></div>
        </div>
        <table>
          <thead>
            <tr><th>Receipt ID</th><th>Invoice #</th><th>Customer</th><th>Plate</th><th>Method</th><th class="text-right">Amount</th></tr>
          </thead>
          <tbody>
            ${dailyData.dayPayments.map(item => `
              <tr>
                <td class="font-mono">${item.payment.id}</td>
                <td class="font-mono font-bold">${item.invoice.invoiceNumber}</td>
                <td>${item.invoice.customerName}</td>
                <td class="font-bold">${item.invoice.vehiclePlate}</td>
                <td style="text-transform:capitalize;">${item.payment.method.replace('_', ' ')}</td>
                <td class="text-right font-mono font-bold">${formatQAR(item.payment.amount)} QAR</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      title = `Financial Audit - ${currentTab}`;
      body = `
        <div class="header">
          <div>
            <div class="brand-title">QPLANETCAR AUTO CARE</div>
            <div class="brand-sub">Financial Summary Report • State of Qatar</div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>Invoice #</th><th>Customer</th><th>Vehicle</th><th class="text-right">Total (QAR)</th><th class="text-right">Paid (QAR)</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${invoices.map(inv => `
              <tr>
                <td class="font-mono font-bold">${inv.invoiceNumber}</td>
                <td>${inv.customerName}</td>
                <td>${inv.vehiclePlate}</td>
                <td class="text-right font-mono">${formatQAR(inv.grandTotal)}</td>
                <td class="text-right font-mono" style="color:#15803d;">${formatQAR(inv.amountPaid)}</td>
                <td>${inv.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    const finalHtml = `${body}<div class="footer">${BRAND_INFO.legalName} • Search & Audit Intelligence</div>`;
    printFormattedHtml(finalHtml, `QPlanet_${currentTab}_${new Date().toISOString().split('T')[0]}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-5 animate-in fade-in duration-150">
      <div className="w-full max-w-5xl bg-slate-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-slate-100">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/90">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-md shadow-amber-500/10">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-base text-white">QPLANET Central Search & Collections</h3>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Audit Terminal
                </span>
              </div>
              <p className="text-xs text-slate-400">Search jobs, billing receipts, and multi-tier collections</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Tab Navigation Bar */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-800 bg-slate-950/50 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-1.5 overflow-x-auto custom-scrollbar pb-1">
            <button
              onClick={() => handleTabChange('jobs')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                currentTab === 'jobs'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>Job Search</span>
            </button>

            <button
              onClick={() => handleTabChange('invoices')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                currentTab === 'invoices'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Receipt className="w-4 h-4" />
              <span>Invoice Search</span>
            </button>

            <button
              onClick={() => handleTabChange('daily_collection')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                currentTab === 'daily_collection'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Daily Collection</span>
            </button>

            <button
              onClick={() => handleTabChange('monthly_collection')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                currentTab === 'monthly_collection'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <DollarSign className="w-4 h-4 text-cyan-400" />
              <span>Monthly Collection</span>
            </button>

            <button
              onClick={() => handleTabChange('annual_collection')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                currentTab === 'annual_collection'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <span>Annual Collection</span>
            </button>
          </div>

          {/* Export & Print Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-slate-700"
              title="Export as CSV spreadsheet"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-slate-700"
              title="Print collection report"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Print Report</span>
            </button>
          </div>
        </div>

        {/* Tab-Specific Search & Filter Toolbar */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800">
          {(currentTab === 'jobs' || currentTab === 'invoices') ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder={
                    currentTab === 'jobs'
                      ? "Search by Job Code, Plate (DXB...), Customer, Phone, Make/Model, or VIN..."
                      : "Search by Invoice # (INV-...), Customer, Plate, or Phone..."
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="all">All Statuses</option>
                  {currentTab === 'jobs' ? (
                    <>
                      <option value="intake">Intake</option>
                      <option value="wash_decon">Wash & Decon</option>
                      <option value="paint_correction">Paint Correction</option>
                      <option value="coating_ppf">Coating & PPF</option>
                      <option value="qc_check">QC Check</option>
                      <option value="ready">Ready for Handover</option>
                      <option value="delivered">Delivered</option>
                    </>
                  ) : (
                    <>
                      <option value="paid">Paid (Settled)</option>
                      <option value="issued">Issued / Unpaid</option>
                      <option value="partially_paid">Partially Paid</option>
                      <option value="draft">Draft</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          ) : currentTab === 'daily_collection' ? (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <label className="text-xs font-semibold text-slate-400">Select Collection Date:</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                />
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400">Showing settlements for:</span>
                <strong className="text-emerald-400 font-mono">{selectedDate}</strong>
              </div>
            </div>
          ) : currentTab === 'monthly_collection' ? (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <label className="text-xs font-semibold text-slate-400">Select Billing Month:</label>
                <input
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400">Month-to-Date Revenue:</span>
                <strong className="text-cyan-400 font-mono">{selectedMonth}</strong>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <label className="text-xs font-semibold text-slate-400">Select Fiscal Year:</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-400 font-mono"
                >
                  <option value="2026">2026 (Current Fiscal Year)</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                </select>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400">Annual YTD Audit:</span>
                <strong className="text-purple-400 font-mono">FY {selectedYear}</strong>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          
          {/* TAB 1: JOBS SEARCH */}
          {currentTab === 'jobs' && (
            <div className="space-y-3">
              <div className="text-xs text-slate-400 flex items-center justify-between">
                <span>Found <strong>{filteredJobs.length}</strong> matching Job Cards</span>
                <span className="text-[11px] text-amber-400 font-mono">Click card to open full details</span>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="p-12 text-center text-slate-500">
                  <Car className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-sm font-semibold">No Job Cards found matching your query.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredJobs.map(job => (
                    <div
                      key={job.id}
                      onClick={() => {
                        setSelectedJobCard(job);
                        onClose();
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-xs text-amber-400 group-hover:underline">
                              {job.jobCode}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-slate-800 text-slate-300">
                              {job.status.replace('_', ' ')}
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-white mt-1">
                            {job.vehicleMake} {job.vehicleModel} ({job.vehicleYear})
                          </h4>
                          <div className="pt-1">
                            <QatarPlateBadge plate={job.vehiclePlate} size="xs" />
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-amber-400">
                            {formatQAR(job.totalAmount)}
                          </span>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {job.selectedServices.length} Services
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs text-slate-400">
                        <span>Client: <strong className="text-slate-200">{job.customerName}</strong> ({job.customerPhone})</span>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: INVOICES SEARCH */}
          {currentTab === 'invoices' && (
            <div className="space-y-3">
              <div className="text-xs text-slate-400 flex items-center justify-between">
                <span>Found <strong>{filteredInvoices.length}</strong> matching Invoices</span>
                <span className="text-[11px] text-amber-400 font-mono">Click invoice to view POS receipt</span>
              </div>

              {filteredInvoices.length === 0 ? (
                <div className="p-12 text-center text-slate-500">
                  <Receipt className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-sm font-semibold">No Invoices found matching your query.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredInvoices.map(inv => (
                    <div
                      key={inv.id}
                      onClick={() => {
                        setSelectedInvoice(inv);
                        setActiveTab('invoicing');
                        onClose();
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-xs text-amber-400 group-hover:underline">
                              {inv.invoiceNumber}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                              inv.status === 'paid' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                            }`}>
                              {inv.status}
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-white mt-1">
                            {inv.customerName}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-slate-400">{inv.vehicleMakeModel}</span>
                            <QatarPlateBadge plate={inv.vehiclePlate} size="xs" />
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-mono font-bold text-amber-400">
                            {formatQAR(inv.grandTotal)}
                          </span>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Due: {formatQAR(inv.balanceDue)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs text-slate-400">
                        <span>Issued: {inv.issuedDate}</span>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DAILY COLLECTION */}
          {currentTab === 'daily_collection' && (
            <div className="space-y-4">
              {/* Daily KPI Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
                  <div className="flex items-center justify-between text-emerald-400 mb-1">
                    <span className="text-xs font-semibold">Total Settled Today</span>
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-mono text-white">
                    {dailyData.totalCollected.toLocaleString()} <span className="text-xs text-emerald-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Cash Drawer</span>
                    <Banknote className="w-4 h-4 text-amber-400" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-mono text-amber-400">
                    {dailyData.cashTotal.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Card Swipe / POS</span>
                    <CreditCard className="w-4 h-4 text-cyan-400" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-mono text-cyan-400">
                    {dailyData.cardTotal.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Bank / Wire Transfer</span>
                    <Building2 className="w-4 h-4 text-purple-400" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-mono text-purple-400">
                    {dailyData.transferTotal.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>
              </div>

              {/* Transactions Ledger Table */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                <div className="p-3 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Daily Settlement Ledger ({dailyData.dayPayments.length} Transactions)
                  </h4>
                  <span className="text-xs text-slate-400">Location: Ain Khaled Workshop</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/40 text-slate-400 font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-3">Receipt / Time</th>
                        <th className="p-3">Invoice #</th>
                        <th className="p-3">Customer / Vehicle</th>
                        <th className="p-3">Method</th>
                        <th className="p-3 text-right">Amount (QAR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-300">
                      {dailyData.dayPayments.length > 0 ? (
                        dailyData.dayPayments.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                            <td className="p-3">
                              <span className="font-mono text-slate-400">{(item.payment.timestamp || '').split('T')[1]?.substring(0, 5) || '14:30'}</span>
                              <div className="text-[10px] text-slate-500 font-mono">{item.payment.id}</div>
                            </td>
                            <td className="p-3 font-mono font-bold text-amber-400">
                              {item.invoice.invoiceNumber}
                            </td>
                            <td className="p-3">
                              <div className="font-semibold text-white">{item.invoice.customerName}</div>
                              <div className="text-[10px] text-slate-400">{item.invoice.vehicleMakeModel} ({item.invoice.vehiclePlate})</div>
                            </td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-800 text-slate-200">
                                {item.payment.method.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-emerald-400">
                              +{item.payment.amount.toLocaleString()} QAR
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-500">
                            No collections recorded on this date.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MONTHLY COLLECTION */}
          {currentTab === 'monthly_collection' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30">
                  <div className="text-xs font-semibold text-cyan-400 mb-1">Month Total Collected</div>
                  <h3 className="text-2xl font-black font-mono text-white">
                    {monthlyData.totalCollected.toLocaleString()} <span className="text-xs text-cyan-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-semibold text-slate-400 mb-1">Total Invoiced (Billed)</div>
                  <h3 className="text-2xl font-black font-mono text-amber-400">
                    {monthlyData.totalBilled.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-semibold text-slate-400 mb-1">Outstanding Receivables</div>
                  <h3 className="text-2xl font-black font-mono text-red-400">
                    {monthlyData.pendingBalance.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>
              </div>

              {/* Monthly Invoices List */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                <div className="p-3 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Invoices Billed for Month ({monthlyData.monthInvoices.length})
                  </h4>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/40 text-slate-400 font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-3">Invoice #</th>
                        <th className="p-3">Client</th>
                        <th className="p-3">Vehicle</th>
                        <th className="p-3 text-right">Grand Total</th>
                        <th className="p-3 text-right">Paid</th>
                        <th className="p-3 text-right">Balance Due</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-300">
                      {monthlyData.monthInvoices.map(inv => (
                        <tr key={inv.id} className="hover:bg-slate-900/50 transition-colors">
                          <td className="p-3 font-mono font-bold text-amber-400">{inv.invoiceNumber}</td>
                          <td className="p-3 font-semibold text-white">{inv.customerName}</td>
                          <td className="p-3 text-slate-400">{inv.vehicleMakeModel}</td>
                          <td className="p-3 text-right font-mono font-bold text-white">{inv.grandTotal.toLocaleString()} QAR</td>
                          <td className="p-3 text-right font-mono font-bold text-emerald-400">{inv.amountPaid.toLocaleString()} QAR</td>
                          <td className="p-3 text-right font-mono font-bold text-red-400">{inv.balanceDue.toLocaleString()} QAR</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              inv.status === 'paid' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                            }`}>
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: ANNUAL COLLECTION */}
          {currentTab === 'annual_collection' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30">
                  <div className="text-xs font-semibold text-purple-400 mb-1">Fiscal Year Total</div>
                  <h3 className="text-2xl font-black font-mono text-white">
                    {annualData.totalCollected.toLocaleString()} <span className="text-xs text-purple-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-semibold text-slate-400 mb-1">Gross Invoiced (YTD)</div>
                  <h3 className="text-2xl font-black font-mono text-amber-400">
                    {annualData.totalBilled.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-semibold text-slate-400 mb-1">VAT Output (5%)</div>
                  <h3 className="text-2xl font-black font-mono text-cyan-400">
                    {annualData.totalVat.toLocaleString()} <span className="text-xs text-slate-400">QAR</span>
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-semibold text-slate-400 mb-1">Supercars & Fleet Completed</div>
                  <h3 className="text-2xl font-black font-mono text-emerald-400">
                    {annualData.totalJobsCompleted} <span className="text-xs text-slate-400">Vehicles</span>
                  </h3>
                </div>
              </div>

              {/* Annual Audit Banner */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400 border border-amber-500/30 flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Annual Financial Tax & Revenue Audit Ledger</h4>
                    <p className="text-xs text-slate-400">
                      Official records for {QPLANET_BRAND.name} • CR: {QPLANET_BRAND.crNumber} • {QPLANET_BRAND.address}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleExportCSV}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Annual Tax Audit (.CSV)</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
