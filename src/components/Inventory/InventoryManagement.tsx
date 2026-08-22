import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle, 
  Check, 
  TrendingDown, 
  RefreshCw, 
  Filter, 
  ShieldCheck, 
  Layers, 
  Sparkles,
  Barcode,
  X,
  Printer,
  Download,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { InventoryItem } from '../../types';
import { BRAND_INFO, formatQAR } from '../../data/brandInfo';
import { exportToCSV, printFormattedHtml } from '../../utils/exportAndPrintUtils';

export const InventoryManagement: React.FC = () => {
  const { inventory, updateStock, isDarkMode } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [restockItemId, setRestockItemId] = useState<string | null>(null);
  const [restockQty, setRestockQty] = useState<number>(10);

  // New Item State
  const [newItemName, setNewItemName] = useState('');
  const [newItemSku, setNewItemSku] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<InventoryItem['category']>('Chemical & Decon');
  const [newItemUnit, setNewItemUnit] = useState<InventoryItem['unit']>('bottles');
  const [newItemStock, setNewItemStock] = useState(10);
  const [newItemMin, setNewItemMin] = useState(3);
  const [newItemCost, setNewItemCost] = useState(45);

  const categories = ['all', 'Ceramic Coating', 'PPF Roll', 'Polishing Compound', 'Pads & Discs', 'Chemical & Decon', 'Interior Care', 'Accessories'];

  const filteredItems = inventory.filter(item => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = item.name.toLowerCase().includes(query) || item.sku.toLowerCase().includes(query);
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesQuery && matchesCategory;
  });

  const lowStockCount = inventory.filter(i => i.currentStock <= i.minThreshold).length;

  const handleRestock = (e: React.FormEvent) => {
    e.preventDefault();
    if (restockItemId && restockQty !== 0) {
      updateStock(restockItemId, restockQty);
      setRestockItemId(null);
      setRestockQty(10);
    }
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemSku.trim()) return;

    // Direct addition
    inventory.push({
      id: `inv-item-${Date.now()}`,
      name: newItemName.trim(),
      sku: newItemSku.trim(),
      category: newItemCategory,
      unit: newItemUnit,
      currentStock: newItemStock,
      minThreshold: newItemMin,
      costPerUnit: newItemCost,
      location: 'Central Storage Shelf B',
      supplier: 'Apex Pro Supplies',
      lastRestocked: new Date().toISOString().split('T')[0]
    });

    setIsAddModalOpen(false);
    setNewItemName('');
    setNewItemSku('');
  };

  // 1. Export Complete Inventory to CSV
  const handleExportInventoryCSV = () => {
    const headers = ['SKU', 'Chemical / Item Name', 'Category', 'Current Stock', 'Unit', 'Min Threshold', 'Unit Cost (QAR)', 'Total Stock Value (QAR)', 'Location', 'Supplier', 'Last Restocked'];
    const rows = filteredItems.map(i => [
      i.sku,
      i.name,
      i.category,
      i.currentStock,
      i.unit,
      i.minThreshold,
      i.costPerUnit,
      i.currentStock * i.costPerUnit,
      i.location || '',
      i.supplier || '',
      i.lastRestocked || ''
    ]);
    exportToCSV([headers, ...rows], `qplanet_inventory_stock_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // 2. Print Physical Stock Take & Audit Sheet
  const handlePrintStockAudit = () => {
    const totalVal = inventory.reduce((acc, i) => acc + (i.currentStock * i.costPerUnit), 0);
    const reportHtml = `
      <div class="header">
        <div>
          <div class="brand-title">QPLANETCAR AUTO CARE</div>
          <div class="brand-sub">Physical Stock Take & Chemical Inventory Audit • State of Qatar</div>
        </div>
        <div style="text-align: right;">
          <span class="badge badge-maroon">Stock Audit</span>
          <div style="font-size: 11px; color: #64748b; margin-top: 4px;">
            Total SKUs: ${inventory.length} | Val: ${formatQAR(totalVal)} QAR
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Item Name</th>
            <th>Category</th>
            <th class="text-center">Current Qty</th>
            <th class="text-center">Min Threshold</th>
            <th class="text-right">Unit Cost</th>
            <th class="text-right">Stock Value</th>
            <th style="width: 15%;" class="text-center">Physical Count</th>
          </tr>
        </thead>
        <tbody>
          ${inventory.map(i => `
            <tr>
              <td class="font-mono font-bold">${i.sku}</td>
              <td style="font-weight: 700;">${i.name}</td>
              <td style="color: #475569;">${i.category}</td>
              <td class="text-center font-mono ${i.currentStock <= i.minThreshold ? 'font-bold' : ''}" style="${i.currentStock <= i.minThreshold ? 'color: #b91c1c;' : ''}">
                ${i.currentStock} ${i.unit}
              </td>
              <td class="text-center font-mono">${i.minThreshold} ${i.unit}</td>
              <td class="text-right font-mono">${formatQAR(i.costPerUnit)} QAR</td>
              <td class="text-right font-mono font-bold">${formatQAR(i.currentStock * i.costPerUnit)} QAR</td>
              <td style="border: 1px solid #94a3b8; height: 24px;"></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="signatures">
        <div>
          <div class="sign-line"></div>
          <div style="font-weight: 700; font-size: 10.5px;">Storekeeper / Inventory Manager</div>
        </div>
        <div>
          <div class="sign-line"></div>
          <div style="font-weight: 700; font-size: 10.5px;">Workshop General Manager</div>
        </div>
      </div>

      <div class="footer">
        ${BRAND_INFO.legalName} • Monthly Materials & Consumables Physical Audit Sheet
      </div>
    `;
    printFormattedHtml(reportHtml, `QPlanet_Stock_Audit_${new Date().toISOString().split('T')[0]}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <Package className="w-6 h-6 text-cyan-400" />
            <span>Chemical & Materials Inventory</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time shop floor consumption, PPF roll tracking, ceramic bottle audits & automated restock alerts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrintStockAudit}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow flex items-center space-x-1.5 transition-colors"
            title="Print physical stock take audit sheet"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print Stock Audit</span>
          </button>

          <button
            type="button"
            onClick={handleExportInventoryCSV}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow flex items-center space-x-1.5 transition-colors"
            title="Export chemical inventory to CSV spreadsheet"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export Stock (.CSV)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4" />
            <span>Add Chemical / SKU</span>
          </button>
        </div>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStockCount > 0 && (
        <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-amber-300">
                {lowStockCount} Consumable {lowStockCount === 1 ? 'Item' : 'Items'} Below Reorder Threshold
              </h4>
              <p className="text-xs text-slate-400">
                Automated supplier restock orders recommended before floor shortage
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search SKU or chemical name (e.g. PPF, Graphene, Pad)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap capitalize transition-all ${
                categoryFilter === cat
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat === 'all' ? 'All Stock' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => {
          const isLow = item.currentStock <= item.minThreshold;
          const stockPercentage = Math.min(100, Math.round((item.currentStock / (item.minThreshold * 3)) * 100));

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between shadow-xl ${
                isLow 
                  ? 'bg-slate-900 border-amber-500/50 ring-1 ring-amber-500/20' 
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Header: SKU, Category, Low badge */}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-400 flex items-center space-x-1">
                      <Barcode className="w-3 h-3" />
                      <span>{item.sku}</span>
                    </span>
                    <h3 className="font-extrabold text-sm text-white mt-0.5">{item.name}</h3>
                  </div>

                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400 font-semibold">
                    {item.category}
                  </span>
                </div>

                {/* Stock Level Display */}
                <div className="py-3 my-2 border-y border-slate-800/80 flex items-baseline justify-between">
                  <div>
                    <div className="text-2xl font-black font-mono text-white flex items-baseline space-x-1">
                      <span>{item.currentStock}</span>
                      <span className="text-xs font-normal text-slate-400">{item.unit}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">Min threshold: {item.minThreshold} {item.unit}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {formatQAR(item.costPerUnit)} / {item.unit}
                    </span>
                    <div className="text-[10px] text-slate-500">
                      Value: {formatQAR(item.currentStock * item.costPerUnit)}
                    </div>
                  </div>
                </div>

                {/* Visual Capacity Bar */}
                <div className="space-y-1 mb-4">
                  <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isLow ? 'bg-amber-400' : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                      }`}
                      style={{ width: `${Math.max(5, stockPercentage)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Quick Restock / Adjust Button */}
              <div className="flex gap-2">
                <button
                  onClick={() => { setRestockItemId(item.id); setRestockQty(10); }}
                  className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restock / Adjust</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Restock Quantity Adjustment Modal */}
      {restockItemId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <RefreshCw className="w-5 h-5 text-cyan-400" />
                <span>Adjust Stock Level</span>
              </h3>
              <button onClick={() => setRestockItemId(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRestock} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Units to Add (or Subtract with negative)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={restockQty}
                    onChange={(e) => setRestockQty(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-mono font-bold text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 25, 50].map(qty => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setRestockQty(qty)}
                    className="py-1.5 rounded-lg text-xs font-bold bg-slate-950 hover:bg-slate-800 border border-slate-800 text-cyan-300"
                  >
                    +{qty}
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setRestockItemId(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20"
                >
                  Confirm Stock Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New SKU Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <Package className="w-5 h-5 text-cyan-400" />
                <span>Add Chemical / SKU Product</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateItem} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hydrophobic Glass Sealant 100ml"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">SKU / Barcode *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CHM-GLS-09"
                    value={newItemSku}
                    onChange={(e) => setNewItemSku(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Category</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option value="Ceramic Coating">Ceramic Coating</option>
                    <option value="PPF Roll">PPF Roll</option>
                    <option value="Polishing Compound">Polishing Compound</option>
                    <option value="Pads & Discs">Pads & Discs</option>
                    <option value="Chemical & Decon">Chemical & Decon</option>
                    <option value="Interior Care">Interior Care</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Unit</label>
                  <input
                    type="text"
                    placeholder="bottles / rolls"
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Initial Qty</label>
                  <input
                    type="number"
                    min="0"
                    value={newItemStock}
                    onChange={(e) => setNewItemStock(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Cost ($)</label>
                  <input
                    type="number"
                    min="0"
                    value={newItemCost}
                    onChange={(e) => setNewItemCost(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20"
                >
                  Create SKU Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
