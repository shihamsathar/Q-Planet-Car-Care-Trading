import React, { useState } from 'react';
import { 
  Receipt, 
  Search, 
  DollarSign, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Printer, 
  Share2, 
  MessageSquare, 
  Plus, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  Building,
  QrCode,
  Sparkles,
  X,
  Download,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Invoice, PaymentMethod } from '../../types';
import { QPlanetLogo } from '../Common/QPlanetLogo';
import { BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { 
  printFormattedHtml, 
  generateInvoiceHtml, 
  generateThermalReceiptHtml, 
  exportToCSV, 
  downloadFile 
} from '../../utils/exportAndPrintUtils';

export const InvoicingPOS: React.FC = () => {
  const { 
    invoices, 
    jobCards, 
    processPayment, 
    selectedInvoice, 
    setSelectedInvoice, 
    isDarkMode 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Payment recording state
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const activeInvoice = selectedInvoice || invoices[0] || null;

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = 
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenPayment = (inv: Invoice) => {
    setSelectedInvoice(inv);
    setPaymentAmount(inv.grandTotal - inv.amountPaid);
    setIsPaymentModalOpen(true);
  };

  const handleExecutePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInvoice || paymentAmount <= 0) return;

    processPayment(activeInvoice.id, paymentAmount, paymentMethod);
    setIsPaymentModalOpen(false);
  };

  // 1. Print Official Full A4 Tax Invoice
  const handlePrintTaxInvoice = () => {
    if (!activeInvoice) return;
    printFormattedHtml(generateInvoiceHtml(activeInvoice), `Tax_Invoice_${activeInvoice.invoiceNumber}`);
  };

  // 2. Print Compact 80mm Thermal Receipt
  const handlePrintThermalReceipt = () => {
    if (!activeInvoice) return;
    printFormattedHtml(generateThermalReceiptHtml(activeInvoice), `Receipt_${activeInvoice.invoiceNumber}`);
  };

  // 3. Download Invoice as Offline HTML / PDF Document
  const handleDownloadInvoiceHtml = () => {
    if (!activeInvoice) return;
    downloadFile(
      generateInvoiceHtml(activeInvoice),
      `QPlanetCar_Tax_Invoice_${activeInvoice.invoiceNumber}.html`,
      'text/html;charset=utf-8'
    );
  };

  // 4. Download Invoice as Raw JSON Data
  const handleDownloadInvoiceJson = () => {
    if (!activeInvoice) return;
    downloadFile(
      JSON.stringify(activeInvoice, null, 2),
      `QPlanetCar_Invoice_${activeInvoice.invoiceNumber}.json`,
      'application/json;charset=utf-8'
    );
  };

  // 5. Bulk Export All Filtered Invoices to CSV Spreadsheet
  const handleExportInvoicesCSV = () => {
    const headers = [
      'Invoice #',
      'Job Code',
      'Customer Name',
      'Customer Phone',
      'Customer Email',
      'Vehicle Plate',
      'Make & Model',
      'Subtotal (QAR)',
      'Discount (QAR)',
      'Tax Amount (QAR)',
      'Grand Total (QAR)',
      'Amount Paid (QAR)',
      'Balance Due (QAR)',
      'Status',
      'Issued Date',
      'Items Count'
    ];

    const rows = filteredInvoices.map(inv => [
      inv.invoiceNumber,
      inv.jobCode,
      inv.customerName,
      inv.customerPhone,
      inv.customerEmail || '',
      inv.vehiclePlate,
      inv.vehicleMakeModel || '',
      inv.subtotal,
      inv.discountAmount,
      inv.taxAmount,
      inv.grandTotal,
      inv.amountPaid,
      inv.grandTotal - inv.amountPaid,
      inv.status,
      inv.issuedDate,
      inv.items.length
    ]);

    exportToCSV([headers, ...rows], `qplanet_invoices_ledger_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <Receipt className="w-6 h-6 text-cyan-400" />
            <span>Invoicing, POS & Financial Ledger</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Itemized digital tax invoices, multi-method POS payment terminal, and printable receipts
          </p>
        </div>

        {/* Top Ledger Export / Action Button */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleExportInvoicesCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm"
            title="Export all invoices to CSV spreadsheet"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export Ledger (.CSV)</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column POS Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Invoices List & Filters (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Search and status pills */}
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search invoice #, client, plate..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
              {['all', 'issued', 'partially_paid', 'paid'].map(st => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap capitalize transition-all ${
                    statusFilter === st
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {st === 'issued' ? 'Unpaid / Issued' : st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* List of Invoices */}
          <div className="space-y-3 max-h-[72vh] overflow-y-auto pr-1">
            {filteredInvoices.map(inv => {
              const isSelected = activeInvoice?.id === inv.id;
              const balanceDue = inv.grandTotal - inv.amountPaid;

              return (
                <div
                  key={inv.id}
                  onClick={() => setSelectedInvoice(inv)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/60 ring-1 ring-amber-500/30 text-white shadow-lg'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1.5 gap-2">
                    <div className="space-y-1">
                      <span className="font-mono text-xs font-bold text-amber-400">{inv.invoiceNumber}</span>
                      <div className="font-bold text-xs text-slate-200">{inv.customerName}</div>
                      <div className="pt-0.5">
                        <QatarPlateBadge plate={inv.vehiclePlate} size="xs" />
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-black font-mono text-white">
                        {formatQAR(inv.grandTotal)}
                      </span>
                      <div>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md inline-block mt-1 ${
                          inv.status === 'paid'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : inv.status === 'partially_paid'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-red-500/20 text-red-300'
                        }`}>
                          {inv.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Issued: {inv.issuedDate}</span>
                    {balanceDue > 0 ? (
                      <span className="text-amber-400 font-semibold font-mono">
                        Due: {formatQAR(balanceDue)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Settled</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Invoice Detail & Printable Receipt Card (7 cols) */}
        <div className="lg:col-span-7">
          {activeInvoice ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 print:bg-white print:text-black print:border-none print:shadow-none">
              
              {/* Receipt Header with Real QPlanetCar Branding & Logo */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-800 print:border-black">
                <div className="space-y-1.5">
                  <QPlanetLogo size="md" isDarkMode={true} />
                  <p className="text-[11px] text-slate-400 print:text-gray-600">
                    {BRAND_INFO.address.street}, {BRAND_INFO.address.area}, {BRAND_INFO.address.city}, {BRAND_INFO.address.country}
                  </p>
                  <p className="text-[11px] text-slate-400 print:text-gray-600">
                    CR/Tax No: {BRAND_INFO.taxRegNo} • Tel: {BRAND_INFO.contacts.phones.join(' / ')}
                  </p>
                </div>

                <div className="text-left sm:text-right space-y-1">
                  <span className="text-xs font-mono font-bold text-amber-400 print:text-black block">
                    {activeInvoice.invoiceNumber}
                  </span>
                  <div className="text-xs text-slate-400 print:text-gray-600">
                    Date: {activeInvoice.issuedDate}
                  </div>
                  <span className={`inline-block text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md ${
                    activeInvoice.status === 'paid' 
                      ? 'bg-emerald-500/20 text-emerald-300' 
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {activeInvoice.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Bill To Info */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-bold text-[10px] uppercase text-slate-500 print:text-gray-500 block mb-1">
                    Billed To (Customer):
                  </span>
                  <div className="font-extrabold text-sm text-white print:text-black">{activeInvoice.customerName}</div>
                  <div className="text-slate-400 print:text-gray-600">{activeInvoice.customerPhone}</div>
                </div>

                <div className="text-right">
                  <span className="font-bold text-[10px] uppercase text-slate-500 print:text-gray-500 block mb-1">
                    Vehicle Details:
                  </span>
                  <div className="flex justify-end pt-1">
                    <QatarPlateBadge plate={activeInvoice.vehiclePlate} size="sm" />
                  </div>
                  <div className="text-slate-400 print:text-gray-600 mt-1">{activeInvoice.vehicleMakeModel}</div>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="border border-slate-800 rounded-2xl overflow-hidden print:border-black">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950/80 text-slate-400 font-bold border-b border-slate-800 print:bg-gray-100 print:text-black">
                    <tr>
                      <th className="p-3">Service / Item Description</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Unit Price</th>
                      <th className="p-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 print:divide-gray-300">
                    {activeInvoice.items.map(item => (
                      <tr key={item.id} className="text-slate-200 print:text-black">
                        <td className="p-3 font-semibold">{item.description}</td>
                        <td className="p-3 text-center font-mono">{item.quantity}</td>
                        <td className="p-3 text-right font-mono">{formatQAR(item.unitPrice)}</td>
                        <td className="p-3 text-right font-mono font-bold text-amber-400">{formatQAR(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Calculation Breakdown */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs print:bg-white print:border-black">
                <div className="flex justify-between text-slate-400 print:text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold">{formatQAR(activeInvoice.subtotal)}</span>
                </div>
                {activeInvoice.discountAmount > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Promotional / VIP Discount</span>
                    <span className="font-mono font-bold">-{formatQAR(activeInvoice.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400 print:text-gray-700">
                  <span>Tax Amount ({activeInvoice.taxRatePercentage}%)</span>
                  <span className="font-mono font-bold">{formatQAR(activeInvoice.taxAmount)}</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline font-bold text-sm text-white print:text-black">
                  <span>Grand Total</span>
                  <span className="text-xl font-black font-mono text-amber-400 print:text-black">
                    {formatQAR(activeInvoice.grandTotal)}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex justify-between text-xs">
                  <span className="text-emerald-400">Amount Settled</span>
                  <span className="font-mono font-bold text-emerald-400">{formatQAR(activeInvoice.amountPaid)}</span>
                </div>
                {activeInvoice.grandTotal - activeInvoice.amountPaid > 0 && (
                  <div className="flex justify-between text-xs font-bold text-amber-400">
                    <span>Balance Due</span>
                    <span className="font-mono">{formatQAR(activeInvoice.grandTotal - activeInvoice.amountPaid)}</span>
                  </div>
                )}
              </div>

              {/* POS Actions Toolbar */}
              <div className="pt-4 border-t border-slate-800 space-y-3 print:hidden">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  
                  {/* Print & Download Action Group */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrintTaxInvoice}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center space-x-1.5 transition-colors shadow-md"
                      title="Print A4 Official Tax Invoice with Qatar Seal"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Tax Invoice</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrintThermalReceipt}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-slate-700"
                      title="Print 80mm compact POS thermal receipt"
                    >
                      <Receipt className="w-3.5 h-3.5 text-amber-400" />
                      <span>Thermal Slip</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadInvoiceHtml}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-slate-700"
                      title="Download offline-ready HTML/PDF invoice"
                    >
                      <Download className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Download Invoice (.HTML)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadInvoiceJson}
                      className="px-2.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1 transition-colors border border-slate-700"
                      title="Download structured JSON format"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      <span>.JSON</span>
                    </button>
                  </div>

                  {/* WhatsApp & Payment Group */}
                  <div className="flex items-center space-x-2">
                    <a
                      href={`https://wa.me/${activeInvoice.customerPhone.replace(/[^0-9]/g, '')}?text=Dear%20${encodeURIComponent(activeInvoice.customerName)},%20here%20is%20your%20tax%20invoice%20${activeInvoice.invoiceNumber}%20from%20QPlanetCar%20Auto%20Care%20for%20total%20${encodeURIComponent(formatQAR(activeInvoice.grandTotal))}.%20Thank%20you%20for%20choosing%20QPlanetCar%20Qatar.`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center space-x-1.5 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>

                    {activeInvoice.status !== 'paid' && (
                      <button
                        onClick={() => handleOpenPayment(activeInvoice)}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 text-xs font-black shadow-lg shadow-amber-500/30 flex items-center space-x-1.5 active:scale-95 transition-transform"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Process POS Payment</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 bg-slate-900/40 rounded-3xl border border-slate-800">
              <Receipt className="w-10 h-10 mx-auto mb-2 text-slate-600" />
              Select an invoice from the ledger to inspect or settle
            </div>
          )}
        </div>
      </div>

      {/* POS Payment Processing Modal */}
      {isPaymentModalOpen && activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-emerald-400" />
                <span>POS Payment Settlement</span>
              </h3>
              <button onClick={() => setIsPaymentModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExecutePayment} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Invoice Number</label>
                <div className="font-mono font-bold text-sm text-amber-400">{activeInvoice.invoiceNumber}</div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'credit_card', label: '💳 NAPS / Credit Card' },
                    { id: 'cash', label: '💵 QAR Cash Payment' },
                    { id: 'online_link', label: '📱 Apple Pay / QPay' },
                    { id: 'bank_transfer', label: '🏦 QNB / CBQ Transfer' }
                  ].map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-left ${
                        paymentMethod === m.id
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 ring-1 ring-amber-500/30'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Amount to Settle (QAR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-amber-500 font-bold">QAR</span>
                  <input
                    type="number"
                    min="1"
                    max={activeInvoice.grandTotal - activeInvoice.amountPaid}
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                    className="w-full pl-12 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-mono font-bold text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/30 active:scale-95 transition-transform"
                >
                  Confirm & Settle {formatQAR(paymentAmount)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
