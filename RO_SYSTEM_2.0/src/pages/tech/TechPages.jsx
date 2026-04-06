import { useState, useEffect, useCallback } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Badge, Spinner } from "../../components/ui/index.jsx";
import { Card, Loader, Empty } from "../../components/ui/Layout.jsx";
import { Input, Textarea } from "../../components/ui/Forms.jsx";
import { printInv } from "../../utils/helpers.js";

export function TechPanel({ A, session, logout, toast }) {
  const [active, setActive] = useState([]);
  const [done,   setDone]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [job, setJob] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    if (!A) return setLoading(false);
    Promise.all([
      A.get("service_requests", `select=*&technician=eq.${encodeURIComponent(session.name)}&status=eq.assigned&order=id.desc`),
      A.get("service_requests", `select=*&technician=eq.${encodeURIComponent(session.name)}&status=eq.completed&order=id.desc`),
    ]).then(([a, d]) => { setActive(a || []); setDone(d || []); }).finally(() => setLoading(false));
  }, [session.name, A]);
  
  useEffect(() => { load(); }, [load]);

  if (job) return <JobDetail job={job} A={A} session={session} onBack={() => { setJob(null); load(); }} toast={toast} />;

  const rev = done.reduce((s, r) => s + (r.amount || 0), 0);

  return (
    <div className="min-h-screen p-6 ani">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="ff text-2xl font-bold text-white">👷 {session.name}</h1>
          <p className="text-slate-500 text-sm">{session.area} · {session.businessName}</p>
        </div>
        <Btn variant="danger" size="sm" onClick={logout}>Logout</Btn>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[["Active Jobs", active.length, "text-blue-400 bg-blue-500/8 border-blue-500/15"], ["Completed", done.length, "text-emerald-400 bg-emerald-500/8 border-emerald-500/15"], ["Revenue", `₹${rev.toLocaleString("en-IN")}`, "text-cyan-400 bg-cyan-500/8 border-cyan-500/15"]].map(([l, v, c]) => (
          <div key={l} className={`border rounded-2xl p-5 text-center ${c}`}>
            <div className={`ff text-2xl font-black mb-0.5 ${c.split(" ")[0]}`}>{v}</div>
            <div className="text-xs uppercase tracking-widest opacity-60">{l}</div>
          </div>
        ))}
      </div>

      <h2 className="ff text-lg font-bold text-white mb-4">Active Jobs</h2>
      {loading ? <Loader /> : active.length === 0 ? <Empty msg="🎉 No active jobs right now!" /> : (
        <div className="space-y-3 mb-8">
          {active.map(r => (
            <Card key={r.id} className="p-5 cursor-pointer hover:border-cyan-500/20 transition-colors" onClick={() => setJob(r)}>
              <div className="flex justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="ff text-cyan-400 font-bold text-lg">#{r.id}</span>
                    <Badge s="assigned" />
                  </div>
                  <div className="text-white font-bold text-base">{r.name}</div>
                  <div className="text-slate-500 text-sm">📞 <a href={`tel:${r.phone}`} className="text-cyan-400 hover:underline" onClick={e => e.stopPropagation()}>{r.phone}</a></div>
                  <div className="text-slate-500 text-sm">📍 {r.address}</div>
                  <div className="text-slate-400 text-sm mt-1">🔧 {r.brand} — {r.problem}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-600 text-xs mb-2">📅 {r.date}</div>
                  <Btn variant="primary" size="sm">Open Job →</Btn>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {done.length > 0 && <>
        <h2 className="ff text-lg font-bold text-white mb-4">Completed Jobs</h2>
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/[0.05]">{["ID","Customer","Brand","Parts","Amount","Date",""].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-cyan-400/60">{h}</th>)}</tr></thead>
            <tbody>
              {done.map(r => (
                <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-cyan-400 font-bold">#{r.id}</td>
                  <td className="px-4 py-3 text-white">{r.name}</td>
                  <td className="px-4 py-3 text-slate-400">{r.brand}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-[130px] truncate">{r.parts || "—"}</td>
                  <td className="px-4 py-3 text-emerald-400 font-bold">₹{r.amount}</td>
                  <td className="px-4 py-3 text-slate-500">{r.completed_at}</td>
                  <td className="px-4 py-3"><Btn variant="ghost" size="sm" onClick={() => printInv(r, session.businessName, session.businessPhone)}>🖨️</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </>}
    </div>
  );
}

export function JobDetail({ job, A, session, onBack, toast }) {
  const [f, setF] = useState({ notes: job.notes || "", amount: job.amount || "", parts: job.parts || "", np: "" });
  const [saving, setSaving] = useState(false);
  const [completing, setCompleting] = useState(false);
  const partsArr = f.parts ? f.parts.split(",").filter(p => p.trim()) : [];

  const addPart = () => {
    if (!f.np.trim()) return;
    const updated = f.parts ? `${f.parts},${f.np.trim()}` : f.np.trim();
    setF(p => ({ ...p, parts: updated, np: "" }));
  };
  const removePart = (i) => {
    const arr = [...partsArr]; arr.splice(i, 1);
    setF(p => ({ ...p, parts: arr.join(",") }));
  };
  const save = async () => {
    setSaving(true);
    try { await A.patch("service_requests", job.id, { notes: f.notes, amount: Number(f.amount) || 0, parts: f.parts }); toast("Details saved ✅"); }
    catch (e) { toast("Error: " + e.message); } finally { setSaving(false); }
  };
  const complete = async () => {
    if (!f.amount) { toast("Enter service amount first"); return; }
    setCompleting(true);
    try {
      await A.patch("service_requests", job.id, { notes: f.notes, amount: Number(f.amount), parts: f.parts, status: "completed", completed_at: new Date().toISOString().split("T")[0] });
      toast("Service completed! 🎉"); onBack();
    } catch (e) { toast("Error: " + e.message); } finally { setCompleting(false); }
  };

  return (
    <div className="min-h-screen p-6 ani">
      <Btn variant="ghost" size="sm" onClick={onBack} className="mb-5">← Back to Jobs</Btn>
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h1 className="ff text-2xl font-bold text-white">Job #{job.id}</h1>
          <Badge s="assigned" />
        </div>
        <p className="text-slate-500 text-sm mb-6">Update service details and mark complete when finished.</p>

        <Card className="p-5 mb-4">
          <div className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-3">Customer Info</div>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <span className="text-slate-500">Name:</span><span className="text-white font-semibold">{job.name}</span>
            <span className="text-slate-500">Phone:</span><a href={`tel:${job.phone}`} className="text-cyan-400">{job.phone}</a>
            <span className="text-slate-500">Address:</span><span className="text-slate-200">{job.address}</span>
            <span className="text-slate-500">Brand:</span><span className="text-slate-200">{job.brand}</span>
            <span className="text-slate-500">Date:</span><span className="text-slate-200">{job.date}</span>
            <span className="text-slate-500">Problem:</span><span className="text-slate-200">{job.problem}</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-4">Service Details</div>

          <div className="mb-4">
            <label className="block text-xs font-bold text-cyan-300 uppercase tracking-widest mb-1.5">Parts Changed</label>
            <div className="flex gap-2 mb-2">
              <input value={f.np} onChange={e => setF(p => ({ ...p, np: e.target.value }))} onKeyDown={e => e.key === "Enter" && addPart()} placeholder="e.g. Sediment Filter..." className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/40" />
              <Btn variant="secondary" size="sm" onClick={addPart}>+ Add</Btn>
            </div>
            <div className="flex flex-wrap gap-2">
              {partsArr.length === 0 ? <span className="text-slate-600 text-xs">No parts added yet</span>
                : partsArr.map((p, i) => (
                  <span key={i} className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs rounded-full px-3 py-1 flex items-center gap-1.5">
                    🔩 {p.trim()} <button onClick={() => removePart(i)} className="text-cyan-400/60 hover:text-cyan-300 text-base leading-none bg-transparent border-0 cursor-pointer">×</button>
                  </span>
                ))}
            </div>
          </div>

          <Textarea label="Service Notes" value={f.notes} onChange={e => setF(p => ({ ...p, notes: e.target.value }))} placeholder="Describe work done, observations..." rows={3} />
          <div className="mb-5">
            <label className="block text-xs font-bold text-cyan-300 uppercase tracking-widest mb-1.5">Service Amount (₹)</label>
            <input type="number" value={f.amount} onChange={e => setF(p => ({ ...p, amount: e.target.value }))} placeholder="0" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500/40 w-44" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Btn variant="secondary" size="md" onClick={save} disabled={saving}>{saving ? <><Spinner /> Saving...</> : "💾 Save"}</Btn>
            <Btn variant="success" size="md" onClick={complete} disabled={completing}>{completing ? <><Spinner /> Completing...</> : "✅ Mark Complete"}</Btn>
            <Btn variant="ghost" size="md" onClick={() => printInv({ ...job, notes: f.notes, amount: Number(f.amount) || 0, parts: f.parts, completed_at: new Date().toLocaleDateString("en-IN") }, session.businessName, session.businessPhone)}>🖨️ Preview Invoice</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}
