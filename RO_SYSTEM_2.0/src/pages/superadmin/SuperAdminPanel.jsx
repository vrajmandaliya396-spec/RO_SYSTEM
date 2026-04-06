import { useState, useEffect, useCallback } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Badge, Spinner } from "../../components/ui/index.jsx";
import { Card, Loader, Empty, PageHeader } from "../../components/ui/Layout.jsx";

export function SuperAdminPanel({ A, session, logout, toast }) {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    if (!A) return setLoading(false);
    A.get("businesses", "select=*&order=id.desc").then(d => setBusinesses(d || [])).catch(() => {}).finally(() => setLoading(false));
  }, [A]);

  useEffect(() => { load(); }, [load]);

  const toggleActive = async (b) => {
    try {
      const ns = !b.is_active;
      await A.patch("businesses", b.id, { is_active: ns });
      toast(`Business ${ns ? "Activated" : "Deactivated"}!`);
      load();
    } catch (e) { toast("Error: " + e.message); }
  };

  const changePlan = async (b, plan) => {
    try {
      // Free trial 14 days, others 1 year from now for simplicity. 
      // A full SaaS would use Stripe subscriptions here.
      const expires = new Date();
      if (plan === "trial") expires.setDate(expires.getDate() + 14);
      else if (plan === "lifetime") expires.setFullYear(expires.getFullYear() + 100);
      else expires.setFullYear(expires.getFullYear() + 1);

      await A.patch("businesses", b.id, { subscription_plan: plan, subscription_expires: expires.toISOString() });
      toast(`${b.name} upgraded to ${plan.toUpperCase()}!`);
      load();
    } catch (e) { toast("Error: " + e.message); }
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 min-h-screen fixed left-0 top-0 z-30 bg-indigo-950/98 border-r border-indigo-500/20 flex flex-col p-3">
        <div className="px-3 py-4 mb-2">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="text-2xl">👑</div>
            <div>
              <div className="ff font-extrabold text-white text-sm leading-tight">God Mode</div>
              <div className="text-[9px] text-indigo-400 uppercase tracking-widest">SaaS Founder</div>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-0.5">
          <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border cursor-pointer text-left text-indigo-300 bg-indigo-500/20 border-indigo-500/30">
            <span className="text-base w-5 text-center">🏢</span>All Clients
          </button>
        </div>

        <div className="mt-auto pt-2 border-t border-indigo-500/20">
          <div className="px-3 py-2 text-xs text-indigo-400/70 truncate">{session.userName}</div>
          <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/8 transition-all cursor-pointer border-0 bg-transparent text-left">
            <span className="text-base w-5 text-center">🚪</span>Logout
          </button>
        </div>
      </aside>

      <main className="ml-56 flex-1 p-6 min-h-screen">
        <PageHeader title="Platform Businesses" sub={`Managing ${businesses.length} Total SaaS Clients`} />

        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-5 text-center border-indigo-500/20 bg-indigo-500/5 text-indigo-400">
            <div className="text-2xl mb-1">📈</div>
            <div className="ff text-3xl font-black mb-0.5">{businesses.length}</div>
            <div className="text-xs uppercase tracking-widest opacity-60">Total Businesses</div>
          </Card>
          <Card className="p-5 text-center border-emerald-500/20 bg-emerald-500/5 text-emerald-400">
            <div className="text-2xl mb-1">💰</div>
            <div className="ff text-3xl font-black mb-0.5">{businesses.filter(b => b.subscription_plan !== "trial").length}</div>
            <div className="text-xs uppercase tracking-widest opacity-60">Paying Clients</div>
          </Card>
          <Card className="p-5 text-center border-red-500/20 bg-red-500/5 text-red-400">
            <div className="text-2xl mb-1">⚠️</div>
            <div className="ff text-3xl font-black mb-0.5">{businesses.filter(b => !b.is_active).length}</div>
            <div className="text-xs uppercase tracking-widest opacity-60">Deactivated</div>
          </Card>
        </div>

        <Card className="overflow-x-auto border-indigo-500/20">
          {loading ? <Loader /> : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-indigo-500/20 bg-indigo-950/40">{["ID", "Business", "Contact", "Location", "Plan", "Expires", "Status", "Actions"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-indigo-300/80">{h}</th>)}</tr></thead>
              <tbody>
                {businesses.length === 0 && <tr><td colSpan={8}><Empty msg="No businesses have registered yet." /></td></tr>}
                {businesses.map(b => (
                  <tr key={b.id} className={`border-b border-white/[0.03] hover:bg-white/[0.02] ${!b.is_active ? "opacity-50" : ""}`}>
                    <td className="px-4 py-3 text-indigo-400 font-bold">#{b.id}</td>
                    <td className="px-4 py-3">
                      <div className="text-white font-semibold">{b.name}</div>
                      <div className="text-slate-500 text-xs">👤 {b.owner_name}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      <div>{b.phone}</div>
                      <div className="text-cyan-400/70 text-xs">{b.email}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{b.city}</td>
                    <td className="px-4 py-3"><Badge s={b.subscription_plan} /></td>
                    <td className="px-4 py-3 text-slate-500">
                      {b.subscription_expires ? new Date(b.subscription_expires).toLocaleDateString("en-IN") : "—"}
                    </td>
                    <td className="px-4 py-3"><Badge s={b.is_active ? "active" : "inactive"} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 flex-wrap">
                        {b.subscription_plan === "trial" && <Btn variant="success" size="sm" onClick={() => changePlan(b, "yearly")}>★ Upgrade</Btn>}
                        <Btn variant={b.is_active ? "danger" : "secondary"} size="sm" onClick={() => toggleActive(b)}>{b.is_active ? "Deactivate" : "Activate"}</Btn>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      </main>
    </div>
  );
}
