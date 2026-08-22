import React, { useState } from 'react';
import { 
  Database, 
  Code, 
  ShieldCheck, 
  Copy, 
  Check, 
  Server, 
  Key, 
  Sparkles, 
  Layers,
  Download,
  FileCode
} from 'lucide-react';
import { downloadFile } from '../../utils/exportAndPrintUtils';

const SQL_SCHEMA_CONTENT = `-- ==========================================================
-- APEX AUTO DETAILING & WORKSHOP ENTERPRISE SCHEMA (POSTGRESQL / SUPABASE)
-- Multi-Tenant & Multi-Role Access with Row-Level Security (RLS)
-- ==========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ENUMS
CREATE TYPE user_role AS ENUM ('admin', 'service_advisor', 'technician');
CREATE TYPE vehicle_segment AS ENUM ('Hatchback', 'Sedan', 'SUV', 'Coupe', 'Supercar', 'Truck');
CREATE TYPE job_status AS ENUM ('intake', 'wash_decon', 'paint_correction', 'coating_ppf', 'qc_check', 'ready', 'delivered');
CREATE TYPE job_priority AS ENUM ('normal', 'high', 'vip_express');
CREATE TYPE payment_status AS ENUM ('unpaid', 'partially_paid', 'paid');
CREATE TYPE payment_method AS ENUM ('cash', 'card', 'stripe', 'bank_transfer');
CREATE TYPE damage_type AS ENUM ('Scratch', 'Dent', 'Repaint', 'Swirl', 'Crack', 'Stone Chip');
CREATE TYPE damage_severity AS ENUM ('minor', 'moderate', 'severe');

-- 2. USERS & PROFILES TABLE
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE,
    full_name TEXT NOT NULL,
    role user_role DEFAULT 'technician',
    pin_code VARCHAR(4),
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CUSTOMERS TABLE
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    email TEXT,
    address TEXT,
    vip_tier TEXT DEFAULT 'Standard',
    total_spent NUMERIC(10,2) DEFAULT 0.00,
    total_visits INT DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. VEHICLES TABLE
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    plate_number TEXT NOT NULL UNIQUE,
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    year INT NOT NULL,
    color TEXT NOT NULL,
    segment vehicle_segment DEFAULT 'Sedan',
    vin_chassis TEXT,
    istimara_expiry_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SERVICES CATALOG
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    base_price NUMERIC(10,2) NOT NULL,
    duration_minutes INT DEFAULT 180,
    popular BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. INVENTORY / CHEMICAL CONSUMABLES
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sku TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    current_stock NUMERIC(10,2) NOT NULL DEFAULT 0,
    min_threshold NUMERIC(10,2) NOT NULL DEFAULT 5,
    unit TEXT NOT NULL,
    cost_per_unit NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. JOB CARDS TABLE
CREATE TABLE job_cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_code TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    vehicle_id UUID REFERENCES vehicles(id),
    status job_status DEFAULT 'intake',
    priority job_priority DEFAULT 'normal',
    bay_number TEXT,
    intake_advisor_id UUID REFERENCES profiles(id),
    fuel_level INT DEFAULT 50,
    odometer_reading INT,
    inventory_check_json JSONB DEFAULT '{}',
    is_timer_running BOOLEAN DEFAULT false,
    timer_seconds_elapsed INT DEFAULT 0,
    estimated_delivery_date TIMESTAMPTZ,
    subtotal NUMERIC(10,2) DEFAULT 0.00,
    discount NUMERIC(10,2) DEFAULT 0.00,
    tax_amount NUMERIC(10,2) DEFAULT 0.00,
    total_amount NUMERIC(10,2) DEFAULT 0.00,
    is_paid BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. JOB DAMAGE MARKERS
CREATE TABLE job_damage_markers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_card_id UUID REFERENCES job_cards(id) ON DELETE CASCADE,
    view TEXT NOT NULL,
    x NUMERIC(5,2) NOT NULL,
    y NUMERIC(5,2) NOT NULL,
    type damage_type NOT NULL,
    severity damage_severity DEFAULT 'minor',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. JOB PHOTOS (BEFORE / AFTER / PROGRESS)
CREATE TABLE job_photos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_card_id UUID REFERENCES job_cards(id) ON DELETE CASCADE,
    zone TEXT NOT NULL,
    stage TEXT NOT NULL, -- 'before', 'in_progress', 'after'
    url TEXT NOT NULL,
    caption TEXT,
    uploaded_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. INVOICES & PAYMENTS
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_number TEXT UNIQUE NOT NULL,
    job_card_id UUID REFERENCES job_cards(id),
    customer_id UUID REFERENCES customers(id),
    subtotal NUMERIC(10,2) NOT NULL,
    discount NUMERIC(10,2) DEFAULT 0.00,
    tax_amount NUMERIC(10,2) DEFAULT 0.00,
    total_amount NUMERIC(10,2) NOT NULL,
    amount_paid NUMERIC(10,2) DEFAULT 0.00,
    payment_status payment_status DEFAULT 'unpaid',
    issued_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Admins and Service Advisors have full CRUD on job cards
CREATE POLICY "Admins full access on job cards"
ON job_cards FOR ALL
USING (auth.jwt() ->> 'role' IN ('admin', 'service_advisor'));

-- Floor Technicians can read all job cards and update checklist / status / timers
CREATE POLICY "Technicians view and update job cards"
ON job_cards FOR SELECT
USING (true);

CREATE POLICY "Technicians update active job timers"
ON job_cards FOR UPDATE
USING (auth.jwt() ->> 'role' = 'technician')
WITH CHECK (true);
`;

const API_ROUTES_EXAMPLE = `// ==========================================================
// NODE.JS / EXPRESS / NEXT.JS BACKEND API ROUTES PROXY
// ==========================================================

import express from 'express';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://xyz.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'service_key'
);

// 1. Intake New Job Card Endpoint
router.post('/api/jobs/intake', async (req, res) => {
  try {
    const { customerData, vehicleData, services, inventoryCheck, damageMarkers } = req.body;
    
    // Create or find customer
    let { data: customer } = await supabase
      .from('customers')
      .select('id')
      .eq('phone', customerData.phone)
      .single();

    if (!customer) {
      const { data: newCust, error } = await supabase
        .from('customers')
        .insert([customerData])
        .select()
        .single();
      customer = newCust;
    }

    // Insert Job Card
    const { data: job, error: jobError } = await supabase
      .from('job_cards')
      .insert([{
        job_code: 'JOB-' + Date.now(),
        customer_id: customer.id,
        inventory_check_json: inventoryCheck,
        status: 'intake'
      }])
      .select()
      .single();

    // Insert Damage Markers
    if (damageMarkers?.length > 0) {
      await supabase.from('job_damage_markers').insert(
        damageMarkers.map(m => ({ ...m, job_card_id: job.id }))
      );
    }

    res.json({ success: true, job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Technician PIN Quick Authentication
router.post('/api/auth/technician-pin', async (req, res) => {
  const { pin } = req.body;
  const { data: tech, error } = await supabase
    .from('profiles')
    .select('id, full_name, role, avatar_url')
    .eq('pin_code', pin)
    .single();

  if (error || !tech) {
    return res.status(401).json({ error: 'Invalid 4-digit PIN code' });
  }

  res.json({ token: 'jwt_technician_session', technician: tech });
});

export default router;
`;

export const DatabaseDocsView: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'sql' | 'api'>('sql');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <Database className="w-6 h-6 text-cyan-400" />
            <span>PostgreSQL / Supabase Schema & API Architecture</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise database blueprint with Row-Level Security (RLS) and Node API endpoints
          </p>
        </div>

        <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'sql' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            PostgreSQL Schema & RLS
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'api' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Node.js / Express Routes
          </button>
        </div>
      </div>

      {activeTab === 'sql' ? (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="font-extrabold text-sm text-white">PostgreSQL DDL & RLS Policies</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => downloadFile(SQL_SCHEMA_CONTENT, 'qplanet_postgres_schema.sql', 'application/sql;charset=utf-8')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-slate-700"
                title="Download SQL Schema file"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download .sql</span>
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard(SQL_SCHEMA_CONTENT, 'sql')}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-cyan-500/30"
              >
                {copiedSection === 'sql' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSection === 'sql' ? 'Copied' : 'Copy SQL'}</span>
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs font-mono text-cyan-300 overflow-x-auto max-h-[65vh] leading-relaxed">
            {SQL_SCHEMA_CONTENT}
          </pre>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <Server className="w-5 h-5 text-cyan-400" />
              <span className="font-extrabold text-sm text-white">Express / Next.js REST Handlers</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => downloadFile(API_ROUTES_EXAMPLE, 'qplanet_api_routes.ts', 'application/typescript;charset=utf-8')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-slate-700"
                title="Download Node.js API code"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download .ts</span>
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard(API_ROUTES_EXAMPLE, 'api')}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-cyan-500/30"
              >
                {copiedSection === 'api' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSection === 'api' ? 'Copied' : 'Copy API Code'}</span>
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs font-mono text-cyan-300 overflow-x-auto max-h-[65vh] leading-relaxed">
            {API_ROUTES_EXAMPLE}
          </pre>
        </div>
      )}
    </div>
  );
};
