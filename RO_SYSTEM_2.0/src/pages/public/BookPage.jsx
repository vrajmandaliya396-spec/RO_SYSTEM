import { useState } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Input, Select, Textarea } from "../../components/ui/Forms.jsx";
import { Card } from "../../components/ui/Layout.jsx";
import { Spinner } from "../../components/ui/index.jsx";
import { wa } from "../../utils/helpers.js";

export function BookPage({ nav, A, cfg, toast }) {
  const [f, setF] = useState({ name: "", phone: "", address: "", brand: "", problem: "", date: "" });
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);
  const brands = ["Kent", "Aquaguard", "Pureit", "Livpure", "Whirlpool", "Havells", "Blue Star", "AO Smith", "Other"];
  const today = new Date().toISOString().split("T")[0];
  const upd = k => e => setF(p => ({ ...p, [k]: e.target.value }));

  const submit = async () => {
    if (Object.values(f).some(v => !v.trim())) { toast("Please fill all fields"); return; }
    setBusy(true);
    try {
      const row = await A.post("service_requests", { ...f, business_id: cfg?.bizInfo?.businessId, status: "pending", technician: null, technician_phone: null, amount: 0, parts: "", notes: "", completed_at: null });
      setDone(row);
    } catch (e) { toast("Error: " + e.message); }
    finally { setBusy(false); }
  };

  if (done) return (
    <div className="pt-[62px] min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center ani">
        <div className="text-6xl mb-5">✅</div>
        <h2 className="ff text-3xl font-black text-white mb-3">Request Submitted!</h2>
        <p className="text-slate-500 mb-6">We'll call <strong className="text-cyan-300">{f.phone}</strong> to confirm within 1 hour. Reference: <strong className="text-cyan-300">#{done.id}</strong></p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Btn variant="primary" size="md" onClick={() => nav("home")}>← Back to Home</Btn>
          <Btn variant="wa" size="md" onClick={() => wa(cfg?.bizInfo?.phone || "9825275347", `Hi, I just booked a service for my ${f.brand}. Name: ${f.name}, Date: ${f.date}. Ref #${done.id}`)}>
            💬 WhatsApp Us
          </Btn>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-[62px] min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg ani">
        <div className="text-center mb-8">
          <h1 className="ff text-3xl font-black text-white mb-1">Book a Service</h1>
          <p className="text-slate-500 text-sm">We'll confirm your appointment within 1 hour</p>
        </div>
        <Card className="p-7">
          <div className="grid grid-cols-2 gap-x-4">
            <Input label="Full Name *" placeholder="Raj Patel" value={f.name} onChange={upd("name")} />
            <Input label="Phone *" type="tel" placeholder="98765 43210" value={f.phone} onChange={upd("phone")} />
          </div>
          <Input label="Address *" placeholder="Flat, Society, Area" value={f.address} onChange={upd("address")} />
          <div className="grid grid-cols-2 gap-x-4">
            <Select label="RO Brand *" value={f.brand} onChange={upd("brand")}>
              <option value="">Select...</option>
              {brands.map(b => <option key={b}>{b}</option>)}
            </Select>
            <Input label="Preferred Date *" type="date" min={today} value={f.date} onChange={upd("date")} />
          </div>
          <Textarea label="Problem Description *" placeholder="Describe the issue..." value={f.problem} onChange={upd("problem")} rows={3} />
          <Btn variant="primary" size="lg" onClick={submit} disabled={busy} className="w-full mt-1">
            {busy ? <><Spinner /> Submitting...</> : "Submit Service Request →"}
          </Btn>
        </Card>
      </div>
    </div>
  );
}
