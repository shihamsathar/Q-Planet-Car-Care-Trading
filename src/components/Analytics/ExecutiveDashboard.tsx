import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Car, 
  Sparkles, 
  Users, 
  Award, 
  Download, 
  CheckCircle2,
  Calendar,
  Layers,
  Printer,
  Receipt,
  Search,
  Filter,
  FileSpreadsheet,
  FileText
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { exportToCSV, downloadFile, printFormattedHtml } from '../../utils/exportAndPrintUtils';

const REVENUE_TREND_DATA = [
  { month: 'Jan', revenue: 42000, baysOccupied: 78, jobsCompleted: 34 },
  { month: 'Feb', revenue: 48500, baysOccupied: 82, jobsCompleted: 39 },
  { month: 'Mar', revenue: 54000, baysOccupied: 88, jobsCompleted: 45 },
  { month: 'Apr', revenue: 61200, baysOccupied: 91, jobsCompleted: 50 },
  { month: 'May', revenue: 59000, baysOccupied: 87, jobsCompleted: 48 },
  { month: 'Jun', revenue: 68500, baysOccupied: 94, jobsCompleted: 56 },
  { month: 'Jul', revenue: 74200, baysOccupied: 96, jobsCompleted: 62 },
  { month: 'Aug', revenue: 82400, baysOccupied: 98, jobsCompleted: 69 }
];

const SERVICE_SHARE_DATA = [
  { name: 'Full PPF Protection', value: 42, color: '#f59e0b' },
  { name: 'Graphene Ceramic', value: 28, color: '#3b82f6' },
  { name: 'Multi-Stage Correction', value: 16, color: '#8b5cf6' },
  { name: 'Ceramic Window Tint', value: 9, color: '#10b981' },
  { name: 'Interior Steam Decon', value: 5, color: '#06b6d4' }
];

const SEGMENT_TURNAROUND_DATA = [
  { segment: 'Supercar', avgHours: 26, avgTicket: 3200 },
  { segment: 'Luxury SUV', avgHours: 22, avgTicket: 2400 },
  { segment: 'Executive Sedan', avgHours: 16, avgTicket: 1800 },
  { segment: 'Coupe / Sports', avgHours: 14, avgTicket: 1650 },
  { segment: 'Truck / 4x4', avgHours: 20, avgTicket: 2100 }
];

export const ExecutiveDashboard: React.FC = () => {
  const { technicians, jobCards, customers, invoices, isDarkMode } = useApp();
  const [collectionPeriod, setCollectionPeriod] = useState<'daily' | 'monthly' | 'annual'>('daily');

  const totalCompletedJobs = jobCards.filter(j => j.status === 'delivered' || j.status === 'ready').length;
  const activeBaysInUse = jobCards.filter(j => j.status !== 'delivered').length;

  // Flatten all payment transactions
  const allPayments = invoices.flatMap(inv => 
    (inv.paymentRecords || []).map(p => ({
      ...p,
      invoiceNumber: inv.invoiceNumber,
      customerName: inv.customerName,
      vehiclePlate: inv.vehiclePlate,
      paidAt: p.timestamp || ''
    }))
  );

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const thisMonthStr = todayStr.substring(0, 7);
  const thisYearStr = todayStr.substring(0, 4);

  const dailyPayments = allPayments.filter(p => (p.paidAt || p.timestamp || '').startsWith(todayStr));
  const dailyTotal = dailyPayments.reduce((sum, p) => sum + p.amount, 0);

  const monthlyPayments = allPayments.filter(p => (p.paidAt || p.timestamp || '').startsWith(thisMonthStr));
  const monthlyTotal = monthlyPayments.reduce((sum, p) => sum + p.amount, 0);

  const annualPayments = allPayments.filter(p => (p.paidAt || p.timestamp || '').startsWith(thisYearStr));
  const annualTotal = annualPayments.reduce((sum, p) => sum + p.amount, 0);

  const displayedPayments = 
    collectionPeriod === 'daily' ? dailyPayments :
    collectionPeriod === 'monthly' ? monthlyPayments : annualPayments;

  const displayedTotal = 
    collectionPeriod === 'daily' ? dailyTotal :
    collectionPeriod === 'monthly' ? monthlyTotal : annualTotal;

  // 1. Comprehensive Detailing & Revenue CSV Exporter
  const handleExportReport = () => {
    const headers = ['Job Code', 'Customer Name', 'Contact Phone', 'Plate', 'Make', 'Model', 'Year', 'Segment', 'Status', 'Priority', 'Amount (QAR)', 'Created At'];
    const rows = jobCards.map(j => [
      j.jobCode,
      j.customerName,
      j.customerPhone,
      j.vehiclePlate,
      j.vehicleMake,
      j.vehicleModel,
      j.vehicleYear,
      j.vehicleSegment,
      j.status,
      j.priority,
      j.totalAmount,
      j.createdAt
    ]);
    exportToCSV([headers, ...rows], `qplanet_executive_detailing_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // 2. Collection Period CSV Exporter
  const handleExportCollectionCSV = () => {
    const headers = ['Payment ID', 'Invoice #', 'Customer Name', 'Vehicle Plate', 'Amount (QAR)', 'Method', 'Date & Time', 'Processed By'];
    const rows = displayedPayments.map(p => [
      p.id,
      p.invoiceNumber,
      p.customerName,
      p.vehiclePlate,
      p.amount,
      p.method,
      p.paidAt || p.timestamp || '',
      p.processedBy
    ]);
    exportToCSV([headers, ...rows], `qplanet_${collectionPeriod}_collections_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // 3. Print Clean Executive Summary Report
  const handlePrintAnalytics = () => {
    const totalRev = invoices.reduce((acc, i) => acc + i.amountPaid, 0);
    const totalDue = invoices.reduce((acc, i) => acc + (i.grandTotal - i.amountPaid), 0);

    const reportHtml = `
      <div class="header">
        <div>
          <div class="brand-title">QPLANETCAR AUTO CARE</div>
          <div class="brand-sub">Executive Workshop Intelligence & Performance Audit</div>
        </div>
        <div style="text-align: right;">
          <span class="badge badge-maroon">Executive Report</span>
          <div style="font-size: 11px; color: #64748b; margin-top: 4px;">
            Generated: ${new Date().toLocaleString()}
          </div>
        </div>
      </div>

      <div class="grid-4">
        <div class="info-card">
          <div class="label">Total Settled Revenue</div>
          <div class="val" style="color: #15803d; font-size: 15px;">${formatQAR(totalRev)} QAR</div>
        </div>
        <div class="info-card">
          <div class="label">Outstanding Balance Due</div>
          <div class="val" style="color: #b91c1c; font-size: 15px;">${formatQAR(totalDue)} QAR</div>
        </div>
        <div class="info-card">
          <div class="label">Completed Vehicles</div>
          <div class="val" style="font-size: 15px;">${totalCompletedJobs} Units</div>
        </div>
        <div class="info-card">
          <div class="label">Current Active Bay Utilization</div>
          <div class="val" style="color: #b45309; font-size: 15px;">${activeBaysInUse} Bays In Progress</div>
        </div>
      </div>

      <div style="margin-top: 14px;">
        <div style="font-size: 11px; font-weight: 900; text-transform: uppercase; margin-bottom: 4px;">
          ${collectionPeriod.toUpperCase()} Collection Audit Ledger (Total: ${formatQAR(displayedTotal)} QAR)
        </div>
        <table>
          <thead>
            <tr>
              <th>Receipt ID</th>
              <th>Invoice #</th>
              <th>Customer</th>
              <th>Plate</th>
              <th>Payment Method</th>
              <th class="text-right">Amount (QAR)</th>
            </tr>
          </thead>
          <tbody>
            ${displayedPayments.map(p => `
              <tr>
                <td class="font-mono">${p.id}</td>
                <td class="font-mono font-bold">${p.invoiceNumber}</td>
                <td>${p.customerName}</td>
                <td class="font-bold">${p.vehiclePlate}</td>
                <td style="text-transform: capitalize;">${p.method.replace('_', ' ')}</td>
                <td class="text-right font-mono font-bold">${formatQAR(p.amount)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div style="margin-top: 14px;">
        <div style="font-size: 11px; font-weight: 900; text-transform: uppercase; margin-bottom: 4px;">
          Floor Technicians & Certified Quality Roster
        </div>
        <table>
          <thead>
            <tr>
              <th>Technician Name</th>
              <th>Specialty</th>
              <th>Completed Jobs</th>
              <th>Efficiency Rating</th>
            </tr>
          </thead>
          <tbody>
            ${technicians.map(t => `
              <tr>
                <td style="font-weight: 700;">${t.name}</td>
                <td style="color: #475569;">${t.specialty}</td>
                <td class="font-mono">${t.completedJobsCount}</td>
                <td class="font-bold font-mono">${t.rating} / 5.0 ⭐</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="footer">
        ${BRAND_INFO.legalName} • Confidential Executive Intelligence Document • State of Qatar
      </div>
    `;
    printFormattedHtml(reportHtml, `QPlanet_Analytics_${new Date().toISOString().split('T')[0]}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <BarChart3 className="w-6 h-6 text-amber-400" />
            <span>Executive Workshop & Financial Analytics</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Bay throughput velocity, revenue yield per lift, technician utilization & service demand mix
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handlePrintAnalytics}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow flex items-center space-x-1.5 transition-colors"
            title="Print clean executive analytics audit sheet"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>Print Analytics</span>
          </button>

          <button
            type="button"
            onClick={handleExportReport}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition-colors"
            title="Export full detailing dataset to CSV"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Financial CSV</span>
          </button>
        </div>
      </div>

      {/* Collection Audit Widget (Daily / Monthly / Annual) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-sm text-white flex items-center space-x-2">
              <Receipt className="w-4 h-4 text-amber-400" />
              <span>Financial Collections Ledger & Real-Time Audit</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Instant reconciliation across daily register, month-to-date, and fiscal year collections
            </p>
          </div>

          <div className="flex items-center space-x-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setCollectionPeriod('daily')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                collectionPeriod === 'daily' 
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Daily Collection
            </button>
            <button
              onClick={() => setCollectionPeriod('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                collectionPeriod === 'monthly' 
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Collection
            </button>
            <button
              onClick={() => setCollectionPeriod('annual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                collectionPeriod === 'annual' 
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual Collection
            </button>
          </div>
        </div>

        {/* 3 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`p-4 rounded-2xl border transition-all ${
            collectionPeriod === 'daily' ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20' : 'bg-slate-950 border-slate-800'
          }`}>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Daily Collection (Today)</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-amber-400 mt-1">
              {formatQAR(dailyTotal)}
            </div>
            <span className="text-[10px] text-slate-500 font-semibold">{dailyPayments.length} transactions processed</span>
          </div>

          <div className={`p-4 rounded-2xl border transition-all ${
            collectionPeriod === 'monthly' ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20' : 'bg-slate-950 border-slate-800'
          }`}>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Monthly Collection (August)</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400 mt-1">
              {formatQAR(monthlyTotal)}
            </div>
            <span className="text-[10px] text-slate-500 font-semibold">{monthlyPayments.length} transactions in August</span>
          </div>

          <div className={`p-4 rounded-2xl border transition-all ${
            collectionPeriod === 'annual' ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20' : 'bg-slate-950 border-slate-800'
          }`}>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Annual Collection (2026 YTD)</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-cyan-400 mt-1">
              {formatQAR(annualTotal)}
            </div>
            <span className="text-[10px] text-slate-500 font-semibold">{annualPayments.length} total receipts settled</span>
          </div>
        </div>

        {/* Selected Period Payment Feed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs pt-2">
            <span className="font-bold text-slate-300 capitalize">{collectionPeriod} Payment Receipts ({displayedPayments.length})</span>
            <button
              onClick={handleExportCollectionCSV}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV Report</span>
            </button>
          </div>

          <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
            {displayedPayments.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 bg-slate-950 rounded-xl border border-slate-800">
                No receipts recorded for this specific time frame.
              </div>
            ) : (
              displayedPayments.map(p => (
                <div key={p.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-amber-400">{p.invoiceNumber}</span>
                    <span className="text-slate-300 font-semibold">{p.customerName}</span>
                    <QatarPlateBadge plate={p.vehiclePlate} size="xs" />
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 capitalize">{p.method.replace('_', ' ')}</span>
                    <span className="font-mono font-bold text-emerald-400">{formatQAR(p.amount)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 4 Executive KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Gross Monthly Revenue */}
        <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">August Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">82,400 QAR</div>
          <div className="text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% vs last month</span>
          </div>
        </div>

        {/* KPI 2: Bay Utilization Rate */}
        <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Bay Occupancy</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">94.2%</div>
          <div className="text-[11px] text-cyan-400 font-semibold">
            {activeBaysInUse} vehicles active across 6 bays
          </div>
        </div>

        {/* KPI 3: Avg Ticket Yield */}
        <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Avg Job Ticket</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">1,890 QAR</div>
          <div className="text-[11px] text-slate-400">High-margin ceramic & PPF mix</div>
        </div>

        {/* KPI 4: Turnaround Velocity */}
        <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Avg Turnaround</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">18.4 hrs</div>
          <div className="text-[11px] text-emerald-400 font-semibold">98.5% on-time delivery</div>
        </div>
      </div>

      {/* Chart Row 1: Monthly Gross Revenue Area Chart & Service Share Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Growth Trend Area Chart (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-100">Workshop Revenue & Bay Throughput</h3>
              <p className="text-xs text-slate-400">Monthly billing volume in Qatari Riyal (QAR)</p>
            </div>
            <span className="text-xs font-mono font-bold text-amber-400 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
              YTD: 489,800 QAR
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_TREND_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Services Revenue Share Breakdown (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-sm text-slate-100">Package Revenue Distribution</h3>
            <p className="text-xs text-slate-400">Service line contribution to gross billings</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SERVICE_SHARE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {SERVICE_SHARE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(v: any) => [`${v}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {SERVICE_SHARE_DATA.map(s => (
              <div key={s.name} className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-slate-300 truncate text-[11px]">{s.name} ({s.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Chart Row 2: Turnaround Time vs Segment & Technician Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Segment Turnaround Bar Chart (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div>
            <h3 className="font-extrabold text-sm text-slate-100">Average Turnaround by Vehicle Segment</h3>
            <p className="text-xs text-slate-400">Hours from wash decon to final light tunnel signoff</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SEGMENT_TURNAROUND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="segment" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `${v}h`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="avgHours" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Hours Elapsed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Technician Performance & Efficiency Leaderboard (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-100">Floor Detailer Efficiency Ratings</h3>
              <p className="text-xs text-slate-400">Master technicians, quality compliance & throughput</p>
            </div>
            <Award className="w-5 h-5 text-amber-400" />
          </div>

          <div className="space-y-3">
            {technicians.map((tech, idx) => (
              <div
                key={tech.id}
                className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={tech.avatar}
                      alt={tech.name}
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-cyan-500/40"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-slate-900 text-cyan-400 font-bold text-[9px] flex items-center justify-center border border-slate-700">
                      #{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="font-extrabold text-xs text-white">{tech.name}</div>
                    <div className="text-[10px] text-slate-400">{tech.role}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono font-black text-emerald-400">
                    {tech.efficiencyRating}% Score
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {tech.completedJobsCount} Jobs Completed
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
