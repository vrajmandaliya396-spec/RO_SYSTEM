import { useState, useEffect } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Card, Loader } from "../../components/ui/Layout.jsx";
import { wa } from "../../utils/helpers.js";

export function AMCPage({ nav, A, cfg }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const icons = ["🌱", "⭐", "👑"];
  const bizId = cfg?.bizInfo?.businessId;

  useEffect(() => {
    const q = bizId ? `select=*&business_id=eq.${bizId}&order=price.asc` : "select=*&order=price.asc&limit=6";
    if (A) {
      A.get("amc_plans", q).then(d => setPlans(d || [])).catch(() => {}).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [bizId, A]);

  return (
    <div className="pt-[62px] min-h-screen ani">
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="ff text-4xl font-black text-white mb-2">AMC Plans</h1>
        <p className="text-slate-500 mb-14">Annual Maintenance Contracts for worry-free water purification</p>
        {loading ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((p, i) => (
              <div key={p.id} className={`bg-white/[0.03] border rounded-2xl p-7 relative ${p.featured ? "border-cyan-500/40" : "border-white/[0.07]"}`}>
                {p.featured && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">Most Popular</div>}
                <div className="text-4xl mb-4">{icons[i % 3]}</div>
                <h3 className="ff text-xl font-black text-white mb-1">{p.name}</h3>
                <div className="ff text-4xl font-black text-cyan-400 mb-1">₹{Number(p.price).toLocaleString("en-IN")}<span className="text-base font-normal text-slate-500">/yr</span></div>
                <div className="text-slate-500 text-sm mb-4">{p.services} visits · {p.duration}</div>
                <p className="text-slate-400 text-sm leading-relaxed mb-3 text-left">{p.description}</p>
                {p.parts && <div className="text-emerald-400 text-sm mb-6 text-left">🔩 {p.parts}</div>}
                <Btn variant="primary" size="md" onClick={() => nav("book")} className="w-full">Get {p.name} →</Btn>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactPage({ cfg }) {
  const biz = cfg?.bizInfo || {};
  const phone = biz.phone || "9825275347";
  const name  = biz.name  || "Darshan Enterprises";
  return (
    <div className="pt-[62px] min-h-screen ani">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-14"><h1 className="ff text-4xl font-black text-white mb-2">Contact Us</h1><p className="text-slate-500">We're here to help — reach out anytime</p></div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {[["📞", "Phone", phone, `tel:${phone}`], ["💬", "WhatsApp", "Chat on WhatsApp", `https://wa.me/91${phone}`], ["📍", "Location", biz.city || "Ahmedabad, Gujarat", null], ["🕐", "Hours", "Mon–Sat: 9am–7pm", null]].map(([ic, l, v, h]) => (
              <Card key={l} className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center text-xl shrink-0">{ic}</div>
                <div><div className="text-cyan-300 text-[10px] font-bold uppercase tracking-widest">{l}</div>
                  {h ? <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-slate-100 text-sm hover:text-cyan-300 transition-colors">{v}</a>
                    : <div className="text-slate-100 text-sm">{v}</div>}
                </div>
              </Card>
            ))}
          </div>
          <Card className="p-7">
            <h3 className="ff font-bold text-white text-lg mb-3">Quick Connect</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{name} — your trusted RO water purifier service. Genuine parts, certified technicians, hassle-free service.</p>
            <Btn variant="wa" size="lg" onClick={() => wa(phone, "Hi, I need help with my RO purifier")} className="w-full mb-3">💬 Chat on WhatsApp</Btn>
            <a href={`tel:${phone}`} className="block"><Btn variant="secondary" size="lg" className="w-full">📞 Call: {phone}</Btn></a>
          </Card>
        </div>
      </div>
    </div>
  );
}
