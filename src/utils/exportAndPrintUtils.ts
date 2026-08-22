import { JobCard, Invoice, Customer, InventoryItem, PaymentRecord } from '../types';
import { BRAND_INFO, formatQAR } from '../data/brandInfo';

/**
 * Universal file downloader using Blob
 */
export const downloadFile = (content: string, filename: string, mimeType: string = 'text/plain;charset=utf-8') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 100);
};

/**
 * Universal CSV Exporter
 */
export const exportToCSV = (rows: (string | number | boolean | null | undefined)[][], filename: string) => {
  const csvContent = '\uFEFF' + rows.map(row => 
    row.map(cell => {
      const str = cell === null || cell === undefined ? '' : String(cell);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return `"${str}"`;
    }).join(',')
  ).join('\r\n');

  downloadFile(csvContent, filename.endsWith('.csv') ? filename : `${filename}.csv`, 'text/csv;charset=utf-8;');
};

/**
 * Clean, high-fidelity window print for standalone printable documents
 */
export const printFormattedHtml = (htmlBody: string, documentTitle: string = 'QPlanetCar Document') => {
  const printWindow = window.open('', '_blank', 'width=900,height=750,menubar=no,toolbar=no,location=no,status=no');
  if (!printWindow) {
    // Fallback to normal window.print
    window.print();
    return;
  }

  printWindow.document.open();
  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${documentTitle}</title>
      <style>
        @page {
          size: A4;
          margin: 12mm 15mm;
        }
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        body {
          color: #0f172a;
          background: #ffffff;
          font-size: 12px;
          line-height: 1.45;
          padding: 20px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #8A1538;
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .brand-title {
          font-size: 22px;
          font-weight: 900;
          color: #8A1538;
          letter-spacing: -0.5px;
        }
        .brand-sub {
          font-size: 11px;
          color: #64748b;
          font-weight: 600;
        }
        .badge {
          display: inline-block;
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .badge-maroon {
          background: #8A1538;
          color: #ffffff;
        }
        .plate-box {
          display: inline-flex;
          align-items: center;
          border: 1.5px solid #8A1538;
          border-radius: 4px;
          background: #ffffff;
          font-weight: 900;
          font-size: 13px;
          padding: 3px 8px;
        }
        .plate-box .q-flag {
          background: #8A1538;
          color: #fff;
          padding: 2px 4px;
          margin-right: 6px;
          border-radius: 2px;
          font-size: 9px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 12px 0;
          font-size: 11.5px;
        }
        th {
          background: #f1f5f9;
          color: #334155;
          text-align: left;
          padding: 7px 10px;
          border: 1px solid #cbd5e1;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 10px;
        }
        td {
          padding: 7px 10px;
          border: 1px solid #e2e8f0;
        }
        .text-right { text-align: right; }
        .text-center { text-align: center; }
        .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
        .font-bold { font-weight: 700; }
        .font-black { font-weight: 900; }
        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin: 10px 0;
        }
        .grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          margin: 10px 0;
        }
        .grid-4 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 10px;
          margin: 10px 0;
        }
        .info-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px 12px;
        }
        .info-card .label {
          font-size: 9px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .info-card .val {
          font-weight: 700;
          color: #0f172a;
          font-size: 12px;
        }
        .total-box {
          background: #f8fafc;
          border: 1.5px solid #cbd5e1;
          border-radius: 6px;
          padding: 10px 14px;
          margin-top: 10px;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 3px 0;
          font-size: 11px;
        }
        .grand-total {
          border-top: 1.5px solid #0f172a;
          margin-top: 6px;
          padding-top: 6px;
          font-size: 15px;
          font-weight: 900;
          color: #8A1538;
        }
        .signatures {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-top: 25px;
          padding-top: 15px;
          border-top: 1px solid #cbd5e1;
        }
        .sign-line {
          border-bottom: 1px solid #94a3b8;
          height: 35px;
          margin-bottom: 4px;
        }
        .footer {
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #e2e8f0;
          text-align: center;
          font-size: 9.5px;
          color: #64748b;
        }
        @media print {
          body { padding: 0; }
          .no-print { display: none !important; }
        }
      </style>
    </head>
    <body>
      ${htmlBody}
      <script>
        window.onload = function() {
          window.focus();
          window.print();
        };
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
};

/**
 * Generate Printable Official Tax Invoice HTML
 */
export const generateInvoiceHtml = (invoice: Invoice): string => {
  const balanceDue = invoice.grandTotal - invoice.amountPaid;
  return `
    <div class="header">
      <div>
        <div class="brand-title">QPLANETCAR AUTO CARE</div>
        <div class="brand-sub">State of Qatar • Luxury Automotive Detailing & Ceramic Center</div>
        <div style="font-size: 10px; color: #64748b; margin-top: 2px;">
          CR No: ${BRAND_INFO.crNumber} | Tax / VAT ID: ${BRAND_INFO.taxRegNo}
        </div>
      </div>
      <div style="text-align: right;">
        <span class="badge badge-maroon">Official Tax Invoice</span>
        <div style="font-family: monospace; font-weight: 900; font-size: 15px; color: #0f172a; margin-top: 4px;">
          ${invoice.invoiceNumber}
        </div>
        <div style="font-size: 11px; color: #64748b;">
          Issued: ${new Date(invoice.issuedDate).toLocaleDateString()}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="info-card">
        <div class="label">Customer / Billed To</div>
        <div class="val" style="font-size: 14px;">${invoice.customerName}</div>
        <div style="font-size: 11px; color: #475569; margin-top: 2px;">
          Tel: ${invoice.customerPhone} ${invoice.customerEmail ? '• ' + invoice.customerEmail : ''}
        </div>
        <div style="font-size: 10.5px; color: #64748b;">Doha, State of Qatar</div>
      </div>

      <div class="info-card">
        <div class="label">Vehicle Registration & Job Reference</div>
        <div style="margin: 3px 0;">
          <span class="plate-box"><span class="q-flag">QATAR قطر</span> ${invoice.vehiclePlate}</span>
        </div>
        <div class="val">${invoice.vehicleMakeModel || 'Customer Vehicle'}</div>
        <div style="font-size: 11px; color: #475569;">Job Card Code: <strong>${invoice.jobCode}</strong></div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width: 45%;">Service Description</th>
          <th class="text-center" style="width: 15%;">Qty</th>
          <th class="text-right" style="width: 20%;">Unit Price (QAR)</th>
          <th class="text-right" style="width: 20%;">Total (QAR)</th>
        </tr>
      </thead>
      <tbody>
        ${invoice.items.map(item => `
          <tr>
            <td style="font-weight: 600;">${item.description}</td>
            <td class="text-center font-mono">${item.quantity}</td>
            <td class="text-right font-mono">${formatQAR(item.unitPrice)}</td>
            <td class="text-right font-mono font-bold">${formatQAR(item.total)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="total-box">
      <div class="total-row">
        <span>Gross Subtotal:</span>
        <span class="font-mono font-bold">${formatQAR(invoice.subtotal)} QAR</span>
      </div>
      ${invoice.discountAmount > 0 ? `
        <div class="total-row" style="color: #b45309;">
          <span>Promotional / VIP Discount:</span>
          <span class="font-mono font-bold">-${formatQAR(invoice.discountAmount)} QAR</span>
        </div>
      ` : ''}
      <div class="total-row">
        <span>VAT / Tax (${invoice.taxRatePercentage}%):</span>
        <span class="font-mono">${formatQAR(invoice.taxAmount)} QAR</span>
      </div>
      <div class="total-row grand-total">
        <span>Grand Total:</span>
        <span class="font-mono">${formatQAR(invoice.grandTotal)} QAR</span>
      </div>
      <div class="total-row" style="color: #15803d; font-weight: 700; margin-top: 4px;">
        <span>Amount Settled / Paid:</span>
        <span class="font-mono">${formatQAR(invoice.amountPaid)} QAR</span>
      </div>
      <div class="total-row" style="color: ${balanceDue > 0 ? '#b91c1c' : '#15803d'}; font-weight: 800;">
        <span>Balance Due:</span>
        <span class="font-mono">${formatQAR(balanceDue)} QAR (${invoice.status.toUpperCase()})</span>
      </div>
    </div>

    ${invoice.paymentRecords && invoice.paymentRecords.length > 0 ? `
      <div style="margin-top: 14px;">
        <div class="label" style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: #475569;">
          Payment Receipts & Transaction Ledger
        </div>
        <table>
          <thead>
            <tr>
              <th>Receipt ID</th>
              <th>Date & Time</th>
              <th>Method</th>
              <th>Processed By</th>
              <th class="text-right">Settled Amount</th>
            </tr>
          </thead>
          <tbody>
            ${invoice.paymentRecords.map(p => `
              <tr>
                <td class="font-mono font-bold">${p.id}</td>
                <td>${p.timestamp}</td>
                <td style="text-transform: capitalize;">${p.method.replace('_', ' ')}</td>
                <td>${p.processedBy}</td>
                <td class="text-right font-mono font-bold" style="color: #15803d;">${formatQAR(p.amount)} QAR</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : ''}

    <div class="signatures">
      <div>
        <div class="sign-line"></div>
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5px;">
          <span>Authorized Cashier / Finance</span>
          <span>Date</span>
        </div>
      </div>
      <div>
        <div class="sign-line"></div>
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5px;">
          <span>Client Signature / Acceptance</span>
          <span>Date</span>
        </div>
      </div>
    </div>

    <div class="footer">
      ${BRAND_INFO.legalName} • ${BRAND_INFO.address.street}, ${BRAND_INFO.address.area}, ${BRAND_INFO.address.city}, ${BRAND_INFO.address.country} • Tel: ${BRAND_INFO.contacts.phones.join(' / ')} • Web: ${BRAND_INFO.web}
      <br />
      <em>Thank you for trusting QPlanetCar Qatar for your premium automotive protection.</em>
    </div>
  `;
};

/**
 * Generate Printable Official Workshop Job Card HTML
 */
export const generateJobCardHtml = (job: JobCard): string => {
  return `
    <div class="header">
      <div>
        <div class="brand-title">QPLANETCAR AUTO CARE</div>
        <div class="brand-sub">State of Qatar • Workshop Floor & Detailing Job Sheet</div>
        <div style="font-size: 10px; color: #64748b; margin-top: 2px;">
          Service Center & Detailing Bay Bay: <strong>${job.bayNumber || 'Bay 01'}</strong>
        </div>
      </div>
      <div style="text-align: right;">
        <span class="badge badge-maroon">Official Job Sheet</span>
        <div style="font-family: monospace; font-weight: 900; font-size: 15px; color: #0f172a; margin-top: 4px;">
          ${job.jobCode}
        </div>
        <div style="font-size: 11px; color: #64748b;">
          Intake: ${new Date(job.createdAt).toLocaleDateString()} • Stage: <strong>${job.status.toUpperCase()}</strong>
        </div>
      </div>
    </div>

    <div class="grid-4">
      <div class="info-card">
        <div class="label">Customer</div>
        <div class="val">${job.customerName}</div>
        <div style="font-size: 10px; color: #64748b;">${job.customerPhone}</div>
      </div>
      <div class="info-card">
        <div class="label">Vehicle Plate</div>
        <span class="plate-box"><span class="q-flag">QATAR</span> ${job.vehiclePlate}</span>
      </div>
      <div class="info-card">
        <div class="label">Make & Model</div>
        <div class="val">${job.vehicleMake} ${job.vehicleModel}</div>
        <div style="font-size: 10px; color: #64748b;">${job.vehicleYear} • ${job.vehicleSegment}</div>
      </div>
      <div class="info-card">
        <div class="label">Est. Delivery</div>
        <div class="val">${new Date(job.estimatedDeliveryDate).toLocaleDateString()}</div>
        <div style="font-size: 10px; color: #b45309; font-weight: 700;">Priority: ${job.priority.toUpperCase()}</div>
      </div>
    </div>

    <div style="margin-top: 12px;">
      <div style="font-size: 11px; font-weight: 900; text-transform: uppercase; color: #0f172a; margin-bottom: 4px;">
        1. Required Services & Treatment Scope
      </div>
      <table>
        <thead>
          <tr>
            <th style="width: 50%;">Service Name</th>
            <th style="width: 25%;">Category</th>
            <th class="text-right" style="width: 25%;">Price (QAR)</th>
          </tr>
        </thead>
        <tbody>
          ${job.selectedServices.map(s => `
            <tr>
              <td style="font-weight: 700;">${s.name}</td>
              <td style="color: #475569;">${s.notes || 'Detialing Service'}</td>
              <td class="text-right font-mono font-bold">${formatQAR(s.price)}</td>
            </tr>
          `).join('')}
          ${job.customAddons.map(a => `
            <tr>
              <td style="font-weight: 700;">${a.name} (Custom Add-on)</td>
              <td style="color: #475569;">Custom Work</td>
              <td class="text-right font-mono font-bold">${formatQAR(a.price)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="grid-2" style="margin-top: 10px;">
      <div>
        <div style="font-size: 11px; font-weight: 900; text-transform: uppercase; color: #0f172a; margin-bottom: 4px;">
          2. Vehicle Inventory & Intake Checklist
        </div>
        <div class="info-card" style="font-size: 11px;">
          <div>Fuel Level: <strong>${job.inventoryCheck?.fuelLevel || 0}%</strong></div>
          <div style="margin-top: 4px; color: #475569;">
            Floor Mats: ${job.inventoryCheck?.floorMats ? 'Yes' : 'No'} | 
            Spare Wheel: ${job.inventoryCheck?.spareWheel ? 'Yes' : 'No'} | 
            Toolkit: ${job.inventoryCheck?.toolKitJack ? 'Yes' : 'No'} | 
            Belongings Cleared: ${job.inventoryCheck?.personalBelongingsRemoved ? 'Yes' : 'No'}
          </div>
          ${job.inventoryCheck?.notes ? `<div style="margin-top: 4px; font-style: italic;">Notes: ${job.inventoryCheck.notes}</div>` : ''}
        </div>
      </div>

      <div>
        <div style="font-size: 11px; font-weight: 900; text-transform: uppercase; color: #0f172a; margin-bottom: 4px;">
          3. Pre-Existing Defect Markers (${job.damageMarkers?.length || 0})
        </div>
        <div class="info-card" style="font-size: 10.5px; max-height: 120px; overflow-y: auto;">
          ${(job.damageMarkers && job.damageMarkers.length > 0) ? job.damageMarkers.map((m, i) => `
            <div><strong>#${i + 1} ${m.type}</strong> (${m.severity}) - View: ${m.view} ${m.notes ? '• ' + m.notes : ''}</div>
          `).join('') : '<div style="color: #15803d; font-weight: 700;">No pre-existing defect markers noted at intake.</div>'}
        </div>
      </div>
    </div>

    <div class="total-box">
      <div class="total-row grand-total" style="font-size: 14px;">
        <span>Total Estimated Package:</span>
        <span class="font-mono">${formatQAR(job.totalAmount)} QAR</span>
      </div>
    </div>

    <div class="signatures">
      <div>
        <div class="sign-line"></div>
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5px;">
          <span>Customer Intake Authorization</span>
          <span>Date</span>
        </div>
      </div>
      <div>
        <div class="sign-line"></div>
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5px;">
          <span>Service Advisor / Quality Inspector</span>
          <span>Date</span>
        </div>
      </div>
    </div>

    <div class="footer">
      ${BRAND_INFO.legalName} • ${BRAND_INFO.address.street}, ${BRAND_INFO.address.area}, ${BRAND_INFO.address.city}, ${BRAND_INFO.address.country} • Tel: ${BRAND_INFO.contacts.phones.join(' / ')} • Web: ${BRAND_INFO.web}
    </div>
  `;
};

/**
 * Generate 80mm Thermal Receipt HTML
 */
export const generateThermalReceiptHtml = (invoice: Invoice): string => {
  return `
    <div style="width: 72mm; margin: 0 auto; font-family: monospace; font-size: 11px; text-align: center;">
      <div style="font-weight: 900; font-size: 15px; color: #8A1538;">QPLANETCAR QATAR</div>
      <div style="font-size: 9px; margin-top: 2px;">DOHA - STATE OF QATAR</div>
      <div style="font-size: 9px;">CR: ${BRAND_INFO.crNumber} | Tel: ${BRAND_INFO.contacts.phones[0]}</div>
      <div style="border-top: 1px dashed #000; margin: 8px 0;"></div>

      <div style="text-align: left; font-size: 10px;">
        <div>INVOICE: <strong>${invoice.invoiceNumber}</strong></div>
        <div>DATE: ${new Date(invoice.issuedDate).toLocaleString()}</div>
        <div>CLIENT: ${invoice.customerName} (${invoice.customerPhone})</div>
        <div>PLATE: <strong>${invoice.vehiclePlate}</strong></div>
        <div>VEHICLE: ${invoice.vehicleMakeModel || ''}</div>
      </div>

      <div style="border-top: 1px dashed #000; margin: 8px 0;"></div>

      <table style="width: 100%; font-size: 10px; text-align: left; border-collapse: collapse;">
        <thead>
          <tr style="border-bottom: 1px solid #000;">
            <th style="padding: 2px 0;">ITEM</th>
            <th style="text-align: right; padding: 2px 0;">QAR</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items.map(item => `
            <tr>
              <td style="padding: 3px 0;">${item.description} x${item.quantity}</td>
              <td style="text-align: right; padding: 3px 0;">${formatQAR(item.total)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div style="border-top: 1px dashed #000; margin: 8px 0;"></div>

      <div style="text-align: right; font-size: 11px;">
        <div>Subtotal: ${formatQAR(invoice.subtotal)} QAR</div>
        ${invoice.discountAmount > 0 ? `<div>Discount: -${formatQAR(invoice.discountAmount)} QAR</div>` : ''}
        <div>Tax (${invoice.taxRatePercentage}%): ${formatQAR(invoice.taxAmount)} QAR</div>
        <div style="font-weight: 900; font-size: 13px; margin-top: 4px; border-top: 1px solid #000; padding-top: 3px;">
          TOTAL: ${formatQAR(invoice.grandTotal)} QAR
        </div>
        <div style="font-weight: 700; color: #15803d;">
          PAID: ${formatQAR(invoice.amountPaid)} QAR
        </div>
        ${(invoice.grandTotal - invoice.amountPaid) > 0 ? `
          <div style="font-weight: 900; color: #b91c1c;">
            BALANCE DUE: ${formatQAR(invoice.grandTotal - invoice.amountPaid)} QAR
          </div>
        ` : ''}
      </div>

      <div style="border-top: 1px dashed #000; margin: 8px 0;"></div>
      <div style="font-size: 9px; line-height: 1.3;">
        Thank you for choosing QPlanetCar!
        <br />Follow @qplanetcar on Instagram
      </div>
    </div>
  `;
};
