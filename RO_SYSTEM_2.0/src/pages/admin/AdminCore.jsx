import { useState, useEffect } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Badge } from "../../components/ui/index.jsx";
import { Card, Loader, PageHeader } from "../../components/ui/Layout.jsx";
import { wa } from "../../utils/helpers.js";
import { AdminRequests, AdminAssign, AdminAMC, AdminCustomers, AdminCompleted, AdminTechs } from "./AdminFeatures.jsx";

export function AdminPanel({ A, session, tab, setTab, logout, toast }) {
  const tabs = [
    { id: "dash",     l: "Dashboard",        ic: "📊" },
    { id: "requests", l: "Service Requests", ic: "🔧" },
    { id: "assign",   l: "Assign Jobs",      ic: "👤" },
    { id: "amc",      l: "AMC Plans",        ic: "📋" },
    { id: "customers",l: "Customers",        ic: "👥" },
    { id: "done",     l: "Completed",        ic: "✅" },
    { id: "techs",    l: "Technicians",      ic: "🏗️" },
    { id: "settings", l: "Settings",         ic: "⚙️" },
  ];
  const isExpired = session.subscription === "trial" && new Date(session.subExpires) < new Date();

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 min-h-screen fixed left-0 top-0 z-30 bg-slate-950/98 border-r border-white/[0.06] flex flex-col p-3">
        <div className="px-3 py-4 mb-2">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="text-2xl">💧</div>
            <div>
              <div className="ff font-extrabold text-white text-sm leading-tight">{session.businessName}</div>
              <div className="text-[9px] text-cyan-400 uppercase tracking-widest">Admin Panel</div>
            </div>
          </div>
          <Badge s={session.subscription} />
        </div>

        {isExpired && (
          <div className="mx-2 mb-3 bg-red-500/10 border border-red-500/20 rounded-xl p-2.5 text-xs text-red-400">
            ⚠️ Trial expired. Please upgrade.
          </div>
        )}

        <div className="flex-1 space-y-0.5">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border cursor-pointer text-left ${tab === t.id ? "text-cyan-300 bg-cyan-500/10 border-cyan-500/20" : "text-slate-500 hover:text-slate-200 hover:bg-white/5 border-transparent bg-transparent"}`}>
              <span className="text-base w-5 text-center">{t.ic}</span>{t.l}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-2 border-t border-white/[0.05]">
          <div className="px-3 py-2 text-xs text-slate-600 truncate">{session.userName}</div>
          <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/8 transition-all cursor-pointer border-0 bg-transparent text-left">
            <span className="text-base w-5 text-center">🚪</span>Logout
          </button>
        </div>
      </aside>

      <main className="ml-56 flex-1 p-6 min-h-screen">
        {tab === "dash"     && <AdminDash      A={A} session={session} setTab={setTab} />}
        {tab === "requests" && <AdminRequests  A={A} session={session} toast={toast} />}
        {tab === "assign"   && <AdminAssign    A={A} session={session} toast={toast} />}
        {tab === "amc"      && <AdminAMC       A={A} session={session} toast={toast} />}
        {tab === "customers"&& <AdminCustomers A={A} session={session} />}
        {tab === "done"     && <AdminCompleted A={A} session={session} />}
        {tab === "techs"    && <AdminTechs     A={A} session={session} toast={toast} />}
        {tab === "settings" && <AdminSettings  A={A} session={session} toast={toast} />}
      </main>
    </div>
  );
}

export function AdminDash({ A, session, setTab }) {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const bid = session.businessId;

  useEffect(() => {
    if (!A) return;
    Promise.all([
      A.get("service_requests", `select=status,amount&business_id=eq.${bid}`),
      A.get("service_requests", `select=*&business_id=eq.${bid}&order=id.desc&limit=7`),
    ]).then(([all, rec]) => {
      const p = all.filter(r => r.status === "pending").length;
      const a = all.filter(r => r.status === "assigned").length;
      const c = all.filter(r => r.status === "completed").length;
      const rev = all.filter(r => r.status === "completed").reduce((s, r) => s + (r.amount || 0), 0);
      setStats([
        { l: "Pending",   v: p,   col: "amber",   ic: "⏳" },
        { l: "Assigned",  v: a,   col: "blue",    ic: "👷" },
        { l: "Completed", v: c,   col: "emerald", ic: "✅" },
        { l: "Revenue",   v: `₹${rev.toLocaleString("en-IN")}`, col: "cyan", ic: "💰" },
      ]);
      setRecent(rec);
    }).catch(() => {});
  }, [bid, A]);

  const colMap = { amber: "text-amber-400 bg-amber-500/8 border-amber-500/15", blue: "text-blue-400 bg-blue-500/8 border-blue-500/15", emerald: "text-emerald-400 bg-emerald-500/8 border-emerald-500/15", cyan: "text-cyan-400 bg-cyan-500/8 border-cyan-500/15" };

  return (
    <div className="ani">
      <PageHeader title="Dashboard" sub={`Welcome back, ${session.userName}!`} />
      {!stats ? <Loader /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((s, i) => (
            <div key={i} className={`border rounded-2xl p-5 ${colMap[s.col]}`}>
              <div className="text-2xl mb-2">{s.ic}</div>
              <div className={`ff text-3xl font-black mb-0.5 ${colMap[s.col].split(" ")[0]}`}>{s.v}</div>
              <div className="text-xs uppercase tracking-widest opacity-60">{s.l}</div>
            </div>
          ))}
        </div>
      )}
      <Card>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
          <h3 className="ff font-bold text-white">Recent Requests</h3>
          <Btn variant="ghost" size="sm" onClick={() => setTab("requests")}>View All →</Btn>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left border-b border-white/[0.05]">{["ID","Customer","Brand","Problem","Date","Status"].map(h=><th key={h} className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-cyan-400/60">{h}</th>)}</tr></thead>
            <tbody>
              {recent.map(r => (
                <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-5 py-3 text-cyan-400 font-bold">#{r.id}</td>
                  <td className="px-5 py-3 text-white font-semibold">{r.name}</td>
                  <td className="px-5 py-3 text-slate-400">{r.brand}</td>
                  <td className="px-5 py-3 text-slate-400 max-w-[140px] truncate">{r.problem}</td>
                  <td className="px-5 py-3 text-slate-500">{r.date}</td>
                  <td className="px-5 py-3"><Badge s={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function AdminSettings({ A, session, toast }) {
  const plans = [
    { id: "trial",    l: "Free Trial",    price: "₹0",      dur: "14 days",   badge: "trial"    },
    { id: "monthly",  l: "Monthly",       price: "₹999",    dur: "/month",    badge: "monthly"  },
    { id: "yearly",   l: "Yearly",        price: "₹8,999",  dur: "/year",     badge: "yearly"   },
    { id: "lifetime", l: "Lifetime",      price: "₹24,999", dur: "one-time",  badge: "lifetime" },
  ];
  const expired = session.subscription === "trial" && new Date(session.subExpires) < new Date();

  return (
    <div className="ani">
      <PageHeader title="Settings & Subscription" />
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="ff font-bold text-white mb-4">Business Info</h3>
          {[["Business", session.businessName], ["Admin", session.userName], ["Subscription", session.subscription], ["Expires", session.subExpires ? new Date(session.subExpires).toLocaleDateString("en-IN") : "Never"]].map(([l, v]) => (
            <div key={l} className="flex justify-between py-2.5 border-b border-white/[0.05] text-sm">
              <span className="text-slate-500">{l}</span>
              <span className="text-white font-medium">{v}</span>
            </div>
          ))}
        </Card>
        <Card className="p-6">
          <h3 className="ff font-bold text-white mb-2">Subscription Plans</h3>
          {expired && <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4 text-xs text-red-400">⚠️ Your trial has expired. Upgrade to continue using the app.</div>}
          <div className="space-y-3">
            {plans.map(p => (
              <div key={p.id} className={`flex items-center justify-between p-3 rounded-xl border ${session.subscription === p.id ? "border-cyan-500/30 bg-cyan-500/5" : "border-white/[0.07]"}`}>
                <div>
                  <div className="text-white text-sm font-semibold">{p.l} <Badge s={p.badge} /></div>
                  <div className="text-slate-500 text-xs">{p.price} {p.dur}</div>
                </div>
                {session.subscription === p.id ? <span className="text-cyan-400 text-xs">✓ Current</span>
                  : <Btn variant="secondary" size="sm" onClick={() => wa(session.businessPhone || "9825275347", `Hi, I want to upgrade to the ${p.l} plan for Darshan Enterprises SaaS app.`)}>
                    Upgrade
                  </Btn>
                }
              </div>
            ))}
          </div>
          <p className="text-slate-600 text-xs mt-4">To upgrade, contact us on WhatsApp. Payment integration coming soon.</p>
        </Card>
      </div>
    </div>
  );
}
