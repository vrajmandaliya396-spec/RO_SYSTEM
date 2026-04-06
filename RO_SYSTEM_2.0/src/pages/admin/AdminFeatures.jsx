import { useState, useEffect, useCallback, useMemo } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Badge } from "../../components/ui/index.jsx";
import { Card, Loader, Empty, PageHeader, Modal } from "../../components/ui/Layout.jsx";
import { Input, Select, Textarea } from "../../components/ui/Forms.jsx";
import { exportCSV, wa, waMsgCustomer, waMsgTech, printInv } from "../../utils/helpers.js";

export function AdminRequests({ A, session, toast }) {
  const [rows, setRows] = useState([]);
  const [techs, setTechs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [selTech, setSelTech] = useState("");
  const [filter, setFilter] = useState({ status: "", brand: "", q: "" });
  const bid = session.businessId;

  const load = useCallback(() => {
    setLoading(true);
    if (!A) return setLoading(false);
    Promise.all([
      A.get("service_requests", `select=*&business_id=eq.${bid}&status=neq.completed&order=id.desc`),
      A.get("technicians",      `select=*&business_id=eq.${bid}&status=eq.active`),
    ]).then(([r, t]) => { setRows(r || []); setTechs(t || []); }).finally(() => setLoading(false));
  }, [bid, A]);
  useEffect(() => { load(); }, [load]);

  const assign = async () => {
    if (!selTech) { toast("Select a technician"); return; }
    const t = techs.find(x => x.id === parseInt(selTech));
    try {
      await A.patch("service_requests", modal.id, { technician: t.name, technician_phone: t.phone, status: "assigned" });
      toast(`Assigned to ${t.name}`); setModal(null); load();
    } catch (e) { toast("Error: " + e.message); }
  };

  const filtered = rows.filter(r =>
    (!filter.status || r.status === filter.status) &&
    (!filter.brand  || r.brand === filter.brand) &&
    (!filter.q || r.name.toLowerCase().includes(filter.q.toLowerCase()) || r.phone.includes(filter.q))
  );
  const brands = [...new Set(rows.map(r => r.brand).filter(Boolean))];

  return (
    <div className="ani">
      <PageHeader title="Service Requests" sub="All pending & assigned requests" action={<Btn variant="secondary" size="sm" onClick={() => exportCSV(filtered, "service_requests")}>⬇ Export CSV</Btn>} />
      <Card className="mb-4 p-4 flex flex-wrap gap-3">
        <input placeholder="🔍 Search name / phone" value={filter.q} onChange={e => setFilter(p => ({ ...p, q: e.target.value }))} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/40 w-52" />
        <select value={filter.status} onChange={e => setFilter(p => ({ ...p, status: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none">
          <option value="">All Status</option><option value="pending">Pending</option><option value="assigned">Assigned</option>
        </select>
        <select value={filter.brand} onChange={e => setFilter(p => ({ ...p, brand: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none">
          <option value="">All Brands</option>{brands.map(b => <option key={b}>{b}</option>)}
        </select>
        <Btn variant="ghost" size="sm" onClick={() => setFilter({ status: "", brand: "", q: "" })}>Clear</Btn>
      </Card>
      <Card className="overflow-x-auto">
        {loading ? <Loader /> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/[0.05]">{["ID","Customer","Phone","Brand","Problem","Date","Status","Tech",""].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-cyan-400/60">{h}</th>)}</tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={9}><Empty msg="No requests found" /></td></tr>}
              {filtered.map(r => (
                <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-cyan-400 font-bold">#{r.id}</td>
                  <td className="px-4 py-3 text-white font-semibold">{r.name}</td>
                  <td className="px-4 py-3 text-slate-400">{r.phone}</td>
                  <td className="px-4 py-3 text-slate-400">{r.brand}</td>
                  <td className="px-4 py-3 text-slate-400 max-w-[130px] truncate">{r.problem}</td>
                  <td className="px-4 py-3 text-slate-500">{r.date}</td>
                  <td className="px-4 py-3"><Badge s={r.status}/></td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{r.technician || "—"}</td>
                  <td className="px-4 py-3"><Btn variant="secondary" size="sm" onClick={() => { setModal(r); setSelTech(techs.find(t=>t.name===r.technician)?.id?.toString()||""); }}>Assign</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={`Assign Technician — #${modal?.id}`}>
        {modal && <>
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-4 mb-5 text-sm text-slate-400">
            <strong className="text-white">{modal.name}</strong> · {modal.phone}<br />{modal.address}<br />{modal.brand} — {modal.problem}
          </div>
          <Select label="Select Technician" value={selTech} onChange={e => setSelTech(e.target.value)}>
            <option value="">Choose technician...</option>
            {techs.map(t => <option key={t.id} value={t.id}>{t.name} — {t.area}</option>)}
          </Select>
          <div className="flex gap-2">
            <Btn variant="primary" size="md" onClick={assign} className="flex-1">✓ Assign Job</Btn>
            <Btn variant="secondary" size="md" onClick={() => setModal(null)}>Cancel</Btn>
          </div>
        </>}
      </Modal>
    </div>
  );
}

export function AdminAssign({ A, session, toast }) {
  const [rows,  setRows]  = useState([]);
  const [techs, setTechs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selTech, setSelTech] = useState("");
  const [waModal, setWaModal] = useState(null);
  const bid = session.businessId;

  const load = useCallback(() => {
    setLoading(true);
    if (!A) return setLoading(false);
    Promise.all([
      A.get("service_requests", `select=*&business_id=eq.${bid}&status=eq.pending&order=id.asc`),
      A.get("technicians",      `select=*&business_id=eq.${bid}&status=eq.active`),
    ]).then(([r, t]) => { setRows(r || []); setTechs(t || []); }).finally(() => setLoading(false));
  }, [bid, A]);
  useEffect(() => { load(); }, [load]);

  const assignAndNotify = async (req) => {
    if (!selTech) { toast("Select a technician first"); return; }
    const t = techs.find(x => x.id === parseInt(selTech));
    try {
      await A.patch("service_requests", req.id, { technician: t.name, technician_phone: t.phone, status: "assigned" });
      toast(`#${req.id} assigned to ${t.name} ✅`);
      setWaModal({ req: { ...req, technician: t.name, technician_phone: t.phone }, tech: t });
      load();
    } catch (e) { toast("Error: " + e.message); }
  };

  return (
    <div className="ani">
      <PageHeader title="Assign Jobs" sub="Assign pending requests to technicians" />
      <Card className="p-4 mb-5 flex items-center gap-4 flex-wrap">
        <span className="text-sm text-slate-400 font-semibold whitespace-nowrap">Assign to:</span>
        <select value={selTech} onChange={e => setSelTech(e.target.value)} className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/40 max-w-xs">
          <option value="">Select technician...</option>
          {techs.map(t => <option key={t.id} value={t.id}>{t.name} — {t.area}</option>)}
        </select>
      </Card>
      {loading ? <Loader /> : rows.length === 0 ? <Empty msg="🎉 No pending requests to assign!" /> : (
        <div className="space-y-3">
          {rows.map(r => (
            <Card key={r.id} className="p-5 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5"><span className="ff text-cyan-400 font-bold">#{r.id}</span><Badge s="pending" /><span className="text-slate-600 text-xs">{r.date}</span></div>
                <div className="text-white font-semibold">{r.name} <span className="text-slate-500 font-normal">· {r.phone}</span></div>
                <div className="text-slate-500 text-sm">{r.brand} · {r.problem} · {r.address}</div>
              </div>
              <Btn variant="primary" size="sm" onClick={() => assignAndNotify(r)} disabled={!selTech}>Assign & Notify →</Btn>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!waModal} onClose={() => setWaModal(null)} title="📱 Send WhatsApp Notifications">
        {waModal && (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-sm text-slate-400">
              <div className="text-white font-semibold mb-0.5">Assignment Confirmed</div>
              <span className="text-cyan-300">{waModal.req.name}</span> → <span className="text-emerald-300">{waModal.tech.name}</span>
            </div>
            <div className="bg-green-950/30 border border-green-500/20 rounded-xl p-4">
              <div className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">Message to Customer ({waModal.req.phone})</div>
              <pre className="text-slate-300 text-xs whitespace-pre-wrap font-sans leading-relaxed">{waMsgCustomer(waModal.req, session.businessName, session.businessPhone)}</pre>
              <Btn variant="wa" size="sm" onClick={() => wa(waModal.req.phone, waMsgCustomer(waModal.req, session.businessName, session.businessPhone))} className="mt-3">💬 Open WhatsApp → Customer</Btn>
            </div>
            <div className="bg-blue-950/30 border border-blue-500/20 rounded-xl p-4">
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">Message to Technician ({waModal.tech.phone})</div>
              <pre className="text-slate-300 text-xs whitespace-pre-wrap font-sans leading-relaxed">{waMsgTech(waModal.req, session.businessName)}</pre>
              <Btn variant="primary" size="sm" onClick={() => wa(waModal.tech.phone, waMsgTech(waModal.req, session.businessName))} className="mt-3">💬 Open WhatsApp → Technician</Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function AdminAMC({ A, session, toast }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(null);
  const empty = { name: "", price: "", duration: "1 Year", services: "", parts: "", description: "", featured: false };
  const [f, setF] = useState(empty);
  const bid = session.businessId;
  const icons = ["🌱", "⭐", "👑"];

  const load = useCallback(() => { setLoading(true); if(A) A.get("amc_plans", `select=*&business_id=eq.${bid}&order=price.asc`).then(d => setPlans(d || [])).finally(() => setLoading(false)); }, [bid, A]);
  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!f.name || !f.price) { toast("Name & price required"); return; }
    const body = { ...f, price: Number(f.price), services: Number(f.services) || 0, business_id: bid };
    delete body.id;
    try { editing ? await A.patch("amc_plans", editing.id, body) : await A.post("amc_plans", body); toast("Plan saved!"); setShow(false); load(); }
    catch (e) { toast("Error: " + e.message); }
  };
  const del = async (id) => { try { await A.del("amc_plans", id); toast("Plan deleted"); load(); } catch (e) { toast("Error: " + e.message); } };

  return (
    <div className="ani">
      <PageHeader title="AMC Plans" action={<Btn variant="primary" size="sm" onClick={() => { setEditing(null); setF(empty); setShow(true); }}>+ Add Plan</Btn>} />
      {loading ? <Loader /> : (
        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <Card key={p.id} className="p-6">
              <div className="text-3xl mb-3">{icons[i % 3]}</div>
              <h3 className="ff font-bold text-white text-lg">{p.name}</h3>
              <div className="ff text-3xl font-black text-cyan-400 my-1">₹{Number(p.price).toLocaleString("en-IN")}<span className="text-sm font-normal text-slate-500">/yr</span></div>
              <div className="text-slate-500 text-xs mb-2">{p.services} visits · {p.duration}</div>
              <p className="text-slate-500 text-xs leading-relaxed mb-2">{p.description}</p>
              {p.parts && <div className="text-emerald-400 text-xs mb-3">🔩 {p.parts}</div>}
              {p.featured && <Badge s="active" />}
              <div className="flex gap-2 mt-4">
                <Btn variant="secondary" size="sm" className="flex-1" onClick={() => { setEditing(p); setF({ ...p, price: String(p.price), services: String(p.services) }); setShow(true); }}>Edit</Btn>
                <Btn variant="danger" size="sm" onClick={() => del(p.id)}>Del</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={show} onClose={() => setShow(false)} title={`${editing ? "Edit" : "Add"} AMC Plan`}>
        <div className="grid grid-cols-2 gap-x-4">
          <Input label="Plan Name" value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} placeholder="Gold Plan" />
          <Input label="Price (₹)" type="number" value={f.price} onChange={e => setF(p => ({ ...p, price: e.target.value }))} placeholder="2499" />
          <Input label="Duration" value={f.duration} onChange={e => setF(p => ({ ...p, duration: e.target.value }))} placeholder="1 Year" />
          <Input label="Service Visits" type="number" value={f.services} onChange={e => setF(p => ({ ...p, services: e.target.value }))} placeholder="4" />
        </div>
        <Input label="Parts Included" value={f.parts} onChange={e => setF(p => ({ ...p, parts: e.target.value }))} placeholder="All Filters + Membrane" />
        <Textarea label="Description" value={f.description} onChange={e => setF(p => ({ ...p, description: e.target.value }))} placeholder="Plan description..." />
        <label className="flex items-center gap-2.5 cursor-pointer mb-5"><input type="checkbox" checked={f.featured} onChange={e => setF(p => ({ ...p, featured: e.target.checked }))} className="w-4 h-4 accent-cyan-500 rounded" /><span className="text-sm text-slate-300">Mark as Featured / Most Popular</span></label>
        <div className="flex gap-2"><Btn variant="primary" size="md" onClick={save} className="flex-1">Save Plan</Btn><Btn variant="secondary" size="md" onClick={() => setShow(false)}>Cancel</Btn></div>
      </Modal>
    </div>
  );
}

export function AdminCustomers({ A, session }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [f, setF] = useState({ q: "", brand: "", from: "", to: "" });
  const bid = session.businessId;

  useEffect(() => {
    if (A) A.get("service_requests", `select=id,name,phone,address,brand,date,status,amount,created_at&business_id=eq.${bid}&order=id.desc`).then(d => setRows(d || [])).finally(() => setLoading(false));
  }, [bid, A]);

  const customers = useMemo(() => {
    const unique = []; const seen = new Set();
    for (const r of rows) {
      if (!seen.has(r.phone)) {
        seen.add(r.phone); const all = rows.filter(x => x.phone === r.phone);
        unique.push({ ...r, total_requests: all.length, total_spent: all.reduce((s, x) => s + (x.amount || 0), 0), brands: [...new Set(all.map(x => x.brand))].join(", "), last_date: all.map(x => x.date).sort().pop() });
      }
    }
    return unique;
  }, [rows]);

  const filtered = customers.filter(c => {
    return (!f.q || c.name.toLowerCase().includes(f.q.toLowerCase()) || c.phone.includes(f.q)) && (!f.brand || c.brands.includes(f.brand)) && (!f.from || c.last_date >= f.from) && (!f.to || c.last_date <= f.to);
  });
  const allBrands = [...new Set(rows.map(r => r.brand).filter(Boolean))];

  return (
    <div className="ani">
      <PageHeader title="Customers" sub={`${filtered.length} unique customers`} action={<Btn variant="secondary" size="sm" onClick={() => exportCSV(filtered, "customers")}>⬇ Export CSV</Btn>} />
      <Card className="p-4 mb-4 flex flex-wrap gap-3">
        <input placeholder="🔍 Name or phone" value={f.q} onChange={e => setF(p => ({ ...p, q: e.target.value }))} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none w-48" />
        <select value={f.brand} onChange={e => setF(p => ({ ...p, brand: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none"><option value="">All Brands</option>{allBrands.map(b => <option key={b}>{b}</option>)}</select>
        <div className="flex items-center gap-2 text-xs text-slate-500"><span>From</span><input type="date" value={f.from} onChange={e => setF(p => ({ ...p, from: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none" /><span>To</span><input type="date" value={f.to} onChange={e => setF(p => ({ ...p, to: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none" /></div>
        <Btn variant="ghost" size="sm" onClick={() => setF({ q: "", brand: "", from: "", to: "" })}>Clear</Btn>
      </Card>
      <Card className="overflow-x-auto">
        {loading ? <Loader /> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/[0.05]">{["#","Name","Phone","Address","Brands","Requests","Total Spent","Last Service"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-cyan-400/60">{h}</th>)}</tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8}><Empty msg="No customers found" /></td></tr>}
              {filtered.map((c, i) => (
                <tr key={c.phone} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-slate-600">{i + 1}</td>
                  <td className="px-4 py-3 text-white font-semibold">{c.name}</td>
                  <td className="px-4 py-3"><a href={`tel:${c.phone}`} className="text-cyan-400 hover:underline">{c.phone}</a></td>
                  <td className="px-4 py-3 text-slate-400 max-w-[160px] truncate">{c.address}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{c.brands}</td>
                  <td className="px-4 py-3 text-center"><span className="text-blue-400 font-bold">{c.total_requests}</span></td>
                  <td className="px-4 py-3 text-emerald-400 font-semibold">₹{Number(c.total_spent).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3 text-slate-500">{c.last_date || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

export function AdminCompleted({ A, session }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [f, setF] = useState({ q: "", tech: "", brand: "", from: "", to: "" });
  const bid = session.businessId;

  useEffect(() => {
    if (A) A.get("service_requests", `select=*&business_id=eq.${bid}&status=eq.completed&order=id.desc`).then(d => setRows(d || [])).finally(() => setLoading(false));
  }, [bid, A]);

  const filtered = rows.filter(r => {
    return (!f.q || r.name.toLowerCase().includes(f.q.toLowerCase()) || r.phone.includes(f.q)) && (!f.tech || r.technician === f.tech) && (!f.brand || r.brand === f.brand) && (!f.from || r.completed_at >= f.from) && (!f.to || r.completed_at <= f.to);
  });

  const revenue = filtered.reduce((s, r) => s + (r.amount || 0), 0);
  const allTechs = [...new Set(rows.map(r => r.technician).filter(Boolean))];
  const allBrands= [...new Set(rows.map(r => r.brand).filter(Boolean))];

  return (
    <div className="ani">
      <PageHeader title="Completed Services" action={<Btn variant="secondary" size="sm" onClick={() => exportCSV(filtered, "completed_services")}>⬇ CSV</Btn>} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {[{ l: "Total Jobs", v: filtered.length, col: "text-cyan-400" }, { l: "Total Revenue", v: `₹${revenue.toLocaleString("en-IN")}`, col: "text-emerald-400"}, { l: "Avg. Amount", v: `₹${filtered.length ? Math.round(revenue/filtered.length).toLocaleString("en-IN") : 0}`, col: "text-sky-400" }, { l: "This Month", v: filtered.filter(r => r.completed_at?.startsWith(new Date().toISOString().slice(0,7))).length, col: "text-amber-400" }].map((s, i) => (
          <Card key={i} className="p-4 text-center"><div className={`ff text-2xl font-black ${s.col}`}>{s.v}</div><div className="text-slate-600 text-xs mt-0.5">{s.l}</div></Card>
        ))}
      </div>
      <Card className="p-4 mb-4 flex flex-wrap gap-3">
        <input placeholder="🔍 Customer name / phone" value={f.q} onChange={e => setF(p => ({ ...p, q: e.target.value }))} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none w-48" />
        <select value={f.tech} onChange={e => setF(p => ({ ...p, tech: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none"><option value="">All Technicians</option>{allTechs.map(t => <option key={t}>{t}</option>)}</select>
        <select value={f.brand} onChange={e => setF(p => ({ ...p, brand: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none"><option value="">All Brands</option>{allBrands.map(b => <option key={b}>{b}</option>)}</select>
        <div className="flex items-center gap-1.5 text-xs text-slate-500"><span>Date:</span><input type="date" value={f.from} onChange={e => setF(p => ({ ...p, from: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-2 py-2 text-xs text-slate-300 focus:outline-none" /><span>—</span><input type="date" value={f.to} onChange={e => setF(p => ({ ...p, to: e.target.value }))} className="bg-slate-900 border border-white/10 rounded-xl px-2 py-2 text-xs text-slate-300 focus:outline-none" /></div>
        <Btn variant="ghost" size="sm" onClick={() => setF({ q: "", tech: "", brand: "", from: "", to: "" })}>Clear</Btn>
      </Card>
      <Card className="overflow-x-auto">
        {loading ? <Loader /> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/[0.05]">{["ID","Customer","Brand","Tech","Parts","Amount","Completed",""].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-cyan-400/60">{h}</th>)}</tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8}><Empty msg="No completed services" /></td></tr>}
              {filtered.map(r => (
                <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-cyan-400 font-bold">#{r.id}</td>
                  <td className="px-4 py-3 text-white font-semibold">{r.name}</td>
                  <td className="px-4 py-3 text-slate-400">{r.brand}</td>
                  <td className="px-4 py-3 text-slate-400">{r.technician || "—"}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-[120px] truncate">{r.parts || "—"}</td>
                  <td className="px-4 py-3 text-emerald-400 font-bold">₹{r.amount}</td>
                  <td className="px-4 py-3 text-slate-500">{r.completed_at || "—"}</td>
                  <td className="px-4 py-3"><Btn variant="ghost" size="sm" onClick={() => printInv(r, session.businessName, session.businessPhone)}>🖨️</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

export function AdminTechs({ A, session, toast }) {
  const [techs, setTechs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", area: "" });
  const bid = session.businessId;

  const load = useCallback(() => { setLoading(true); if(A) A.get("technicians", `select=*&business_id=eq.${bid}&order=id.asc`).then(d => setTechs(d || [])).finally(() => setLoading(false)); }, [bid, A]);
  useEffect(() => { load(); }, [load]);

  const add = async () => {
    if (!f.name || !f.phone) { toast("Name & phone required"); return; }
    try { await A.post("technicians", { ...f, business_id: bid, status: "active" }); toast("Technician added!"); setF({ name: "", phone: "", area: "" }); setShow(false); load(); }
    catch (e) { toast("Error: " + e.message); }
  };
  const toggle = async (t) => {
    const ns = t.status === "active" ? "inactive" : "active";
    try { await A.patch("technicians", t.id, { status: ns }); toast(`${t.name} → ${ns}`); load(); }
    catch (e) { toast("Error: " + e.message); }
  };

  return (
    <div className="ani">
      <PageHeader title="Technicians" action={<Btn variant="primary" size="sm" onClick={() => setShow(true)}>+ Add Technician</Btn>} />
      {loading ? <Loader /> : (
        <div className="space-y-3">
          {techs.map(t => (
            <Card key={t.id} className="p-5 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-xl">👷</div>
                <div><div className="text-white font-bold">{t.name}</div><div className="text-slate-500 text-sm">📞 {t.phone} · 📍 {t.area}</div><Badge s={t.status} /></div>
              </div>
              <div className="flex items-center gap-2"><Btn variant="secondary" size="sm" onClick={() => wa(t.phone, `Hi ${t.name}!`)}>💬 WA</Btn><Btn variant={t.status === "active" ? "danger" : "success"} size="sm" onClick={() => toggle(t)}>{t.status === "active" ? "Deactivate" : "Activate"}</Btn></div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={show} onClose={() => setShow(false)} title="Add Technician">
        <div className="grid grid-cols-2 gap-x-4"><Input label="Full Name" value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} placeholder="Raj Patel" /><Input label="Phone" value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} placeholder="9876543210" /></div>
        <Input label="Service Area" value={f.area} onChange={e => setF(p => ({ ...p, area: e.target.value }))} placeholder="Vastrapur, Satellite..." />
        <div className="flex gap-2"><Btn variant="primary" size="md" onClick={add} className="flex-1">Add Technician</Btn><Btn variant="secondary" size="md" onClick={() => setShow(false)}>Cancel</Btn></div>
      </Modal>
    </div>
  );
}
