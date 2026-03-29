// ============================================================
//  supabase.js  — Darshan Enterprises
//  No bundler needed. Loaded via CDN <script> in index.html.
//  All other files access `window.supabase` directly.
// ============================================================

const SUPABASE_URL      = 'https://rxpvqxuounsyaxyievsz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cHZxeHVvdW5zeWF4eWlldnN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3OTkwNDAsImV4cCI6MjA5MDM3NTA0MH0.3NJlOpI9-AZXoCXtltt2p62s8UbdwYREATo10mwhymE';

// The Supabase JS v2 CDN exposes `supabase` on window.
// We create our client and attach to window so app.js can use it.
window._db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── HELPER WRAPPERS ────────────────────────────────────────
// These thin wrappers return { data, error } like native Supabase
// but also log errors to console so debugging is easy.

const db = window._db;

window.DB = {

  // ── SERVICE REQUESTS ──────────────────────────────────────

  async getRequests() {
    const { data, error } = await db
      .from('service_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) console.error('getRequests:', error.message);
    return data || [];
  },

  async addRequest(req) {
    // req: { name, phone, address, brand, problem, date }
    const { data, error } = await db
      .from('service_requests')
      .insert([{
        name:    req.name,
        phone:   req.phone,
        address: req.address,
        brand:   req.brand,
        problem: req.problem,
        date:    req.date,
        status:  'pending',
      }])
      .select()
      .single();
    if (error) console.error('addRequest:', error.message);
    return { data, error };
  },

  async updateRequest(id, patch) {
    // patch: any subset of columns
    const { data, error } = await db
      .from('service_requests')
      .update(patch)
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('updateRequest:', error.message);
    return { data, error };
  },

  async assignTechnician(id, technicianName) {
    return window.DB.updateRequest(id, { technician: technicianName, status: 'assigned' });
  },

  async completeRequest(id, { amount, parts, notes }) {
    return window.DB.updateRequest(id, {
      status:       'completed',
      amount:       Number(amount),
      parts:        parts || '',
      notes:        notes || '',
      completed_at: new Date().toISOString().split('T')[0],
    });
  },

  async deleteRequest(id) {
    const { error } = await db
      .from('service_requests')
      .delete()
      .eq('id', id);
    if (error) console.error('deleteRequest:', error.message);
    return { error };
  },

  // ── TECHNICIANS ───────────────────────────────────────────

  async getTechnicians() {
    const { data, error } = await db
      .from('technicians')
      .select('*')
      .order('id');
    if (error) console.error('getTechnicians:', error.message);
    return data || [];
  },

  async addTechnician({ name, phone, area }) {
    const { data, error } = await db
      .from('technicians')
      .insert([{ name, phone, area: area || '', status: 'active' }])
      .select()
      .single();
    if (error) console.error('addTechnician:', error.message);
    return { data, error };
  },

  async toggleTechnicianStatus(id, currentStatus) {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const { data, error } = await db
      .from('technicians')
      .update({ status: newStatus })
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('toggleTechnician:', error.message);
    return { data, error };
  },

  // ── AMC PLANS ─────────────────────────────────────────────

  async getAmcPlans() {
    const { data, error } = await db
      .from('amc_plans')
      .select('*')
      .order('price');
    if (error) console.error('getAmcPlans:', error.message);
    return data || [];
  },

  async addAmcPlan(plan) {
    const { data, error } = await db
      .from('amc_plans')
      .insert([plan])
      .select()
      .single();
    if (error) console.error('addAmcPlan:', error.message);
    return { data, error };
  },

  async updateAmcPlan(id, plan) {
    const { data, error } = await db
      .from('amc_plans')
      .update(plan)
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('updateAmcPlan:', error.message);
    return { data, error };
  },

  async deleteAmcPlan(id) {
    const { error } = await db
      .from('amc_plans')
      .delete()
      .eq('id', id);
    if (error) console.error('deleteAmcPlan:', error.message);
    return { error };
  },

  // ── REALTIME SUBSCRIPTION ─────────────────────────────────
  // Call this once in App to get live updates on service_requests.
  subscribeRequests(callback) {
    return db
      .channel('service_requests_changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'service_requests' },
        () => callback()
      )
      .subscribe();
  },
};
