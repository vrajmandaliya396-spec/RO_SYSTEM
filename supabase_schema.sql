-- ============================================================
--  DARSHAN ENTERPRISES — RO Service Management
--  Supabase SQL Schema
--  Run this entire file in: Supabase Dashboard → SQL Editor
-- ============================================================


-- ─── 1. TECHNICIANS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS technicians (
  id         BIGSERIAL PRIMARY KEY,
  name       TEXT        NOT NULL,
  phone      TEXT        NOT NULL,
  area       TEXT        DEFAULT '',
  status     TEXT        NOT NULL DEFAULT 'active'
              CHECK (status IN ('active','inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed technicians
INSERT INTO technicians (name, phone, area, status) VALUES
  ('Ravi Kumar',    '9911223344', 'Vastrapur, Navrangpura', 'active'),
  ('Suresh Joshi',  '9922334455', 'Satellite, Bopal',       'active'),
  ('Manoj Singh',   '9933445566', 'Gota, Chandkheda',       'active');


-- ─── 2. SERVICE REQUESTS ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS service_requests (
  id             BIGSERIAL PRIMARY KEY,
  name           TEXT        NOT NULL,
  phone          TEXT        NOT NULL,
  address        TEXT        NOT NULL,
  brand          TEXT        NOT NULL,
  problem        TEXT        NOT NULL,
  date           DATE        NOT NULL,
  status         TEXT        NOT NULL DEFAULT 'pending'
                   CHECK (status IN ('pending','assigned','completed')),
  technician     TEXT        DEFAULT NULL,   -- technician name (FK-free for simplicity)
  amount         NUMERIC     DEFAULT NULL,
  parts          TEXT        DEFAULT '',
  notes          TEXT        DEFAULT '',
  completed_at   DATE        DEFAULT NULL,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- Seed sample requests
INSERT INTO service_requests (name, phone, address, brand, problem, date, status, technician, amount, parts, notes, completed_at) VALUES
  ('Rajesh Shah',  '9898123456', '14, Vastrapur, Ahmedabad',   'Kent',      'Low water flow',  '2024-07-10', 'pending',   NULL,           NULL, '',                              '',                  NULL),
  ('Priya Mehta',  '9712345678', '7, Navrangpura, Ahmedabad',  'Aquaguard', 'Leaking tap',     '2024-07-11', 'assigned',  'Ravi Kumar',   NULL, '',                              '',                  NULL),
  ('Amit Patel',   '9601234567', '22, Satellite, Ahmedabad',   'Pureit',    'Service due',     '2024-07-09', 'completed', 'Suresh Joshi',  650, 'Carbon Filter, Sediment Filter','Full service done', '2024-07-09'),
  ('Sona Verma',   '9823456789', '3, Bopal, Ahmedabad',        'HUL',       'Bad taste water', '2024-07-12', 'pending',   NULL,           NULL, '',                              '',                  NULL);


-- ─── 3. AMC PLANS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS amc_plans (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  price       NUMERIC     NOT NULL,
  duration    TEXT        DEFAULT '1 Year',
  services    INTEGER     DEFAULT 2,
  parts       TEXT        DEFAULT '',
  description TEXT        DEFAULT '',
  featured    BOOLEAN     DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO amc_plans (name, price, duration, services, parts, description, featured) VALUES
  ('Silver Plan',   1499, '1 Year', 2, 'Basic Filters',        'Basic annual maintenance',    FALSE),
  ('Gold Plan',     2499, '1 Year', 4, 'All Filters + Membrane','Complete annual coverage',   TRUE),
  ('Platinum Plan', 3999, '1 Year', 6, 'All Parts Included',   'Premium zero-worry plan',     FALSE);


-- ─── 4. ROW LEVEL SECURITY (RLS) ─────────────────────────────
-- Enable RLS on all tables
ALTER TABLE technicians       ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_requests  ENABLE ROW LEVEL SECURITY;
ALTER TABLE amc_plans         ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ policies (client website can read plans; no auth needed)
CREATE POLICY "Public read amc_plans"
  ON amc_plans FOR SELECT USING (true);

-- ANON FULL ACCESS policies (for demo without Supabase Auth)
-- In production, replace these with proper auth-based policies.
CREATE POLICY "Anon all service_requests"
  ON service_requests FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Anon all technicians"
  ON technicians FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Anon all amc_plans"
  ON amc_plans FOR ALL USING (true) WITH CHECK (true);


-- ─── 5. REALTIME (optional but nice) ─────────────────────────
-- Enable realtime for live dashboard updates
ALTER PUBLICATION supabase_realtime ADD TABLE service_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE technicians;
