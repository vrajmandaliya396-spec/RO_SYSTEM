import { Card } from "../../components/ui/Layout.jsx";
import { Btn } from "../../components/ui/Btn.jsx";

export function HomePage({ nav, cfg }) {
  const bizName = cfg?.bizInfo?.name || "Darshan Enterprises";
  const bizPhone = cfg?.bizInfo?.phone || "9825275347";
  const services = [
    { ic: "🔧", t: "RO Repair", d: "Expert repair for all major brands." },
    { ic: "🔄", t: "Filter Replacement", d: "Genuine filters & membranes, same day." },
    { ic: "🧪", t: "Water Quality Test", d: "Free TDS check with every visit." },
    { ic: "⚡", t: "Emergency Service", d: "Priority same-day service across the city." },
    { ic: "📋", t: "AMC Contracts", d: "Worry-free annual maintenance plans." },
    { ic: "🏠", t: "New Installation", d: "Pro RO installation at home or office." },
  ];
  const stats = [{ v: "5,000+", l: "Customers" }, { v: "10+", l: "Years" }, { v: "15+", l: "Technicians" }, { v: "99%", l: "Satisfaction" }];
  const brands = ["Kent", "Aquaguard", "Pureit", "Livpure", "Whirlpool", "Havells", "Blue Star", "AO Smith"];

  return (
    <div className="pt-[62px] ani">
      <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.12),transparent_70%)]" />
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-cyan-500/8 border border-cyan-500/20 rounded-full px-4 py-1.5 text-xs text-cyan-300 mb-8 flt">
            📍 Serving {cfg?.bizInfo?.city || "Ahmedabad"} Since 2014
          </div>
          <h1 className="ff text-5xl md:text-7xl font-black leading-[1.03] text-white mb-6 tracking-tight">
            Pure Water,<br />
            <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">Pure Living.</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed mb-10">
            {bizName}'s most trusted RO water purifier service. Fast repairs, genuine parts, certified technicians at your doorstep.
          </p>
          <div className="flex gap-3 justify-center flex-wrap mb-16">
            <Btn variant="primary" size="lg" onClick={() => nav("book")}>🔧 Book Service Now</Btn>
            <Btn variant="secondary" size="lg" onClick={() => nav("amc")}>📋 View AMC Plans</Btn>
          </div>
          <div className="flex gap-10 justify-center flex-wrap">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="ff text-3xl font-black text-cyan-400">{s.v}</div>
                <div className="text-slate-600 text-xs mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="ff text-4xl font-black text-white mb-2">Our Services</h2>
          <p className="text-slate-500">Complete RO solutions for every need</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Card key={i} className="p-6 hover:border-cyan-500/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center text-2xl mb-4">{s.ic}</div>
              <h3 className="ff font-bold text-white mb-1.5">{s.t}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.d}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="border-y border-white/[0.05] py-10 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-slate-600 text-xs uppercase tracking-widest mb-5">All Major Brands Serviced</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {brands.map((b, i) => <span key={i} className="bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-2 text-sm text-slate-400">{b}</span>)}
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <div className="bg-gradient-to-br from-cyan-500/8 to-sky-500/5 border border-cyan-500/15 rounded-3xl p-12">
          <h2 className="ff text-3xl font-black text-white mb-3">Book a Service Today</h2>
          <p className="text-slate-500 mb-8">Fast, reliable, affordable — at your doorstep.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Btn variant="primary" size="lg" onClick={() => nav("book")}>Book Now →</Btn>
            <a href={`tel:${bizPhone}`}><Btn variant="secondary" size="lg">📞 {bizPhone}</Btn></a>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/[0.05] py-8 px-6 text-center">
        <p className="text-slate-700 text-xs">💧 {bizName} · {cfg?.bizInfo?.city || "Ahmedabad"}, Gujarat · © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
