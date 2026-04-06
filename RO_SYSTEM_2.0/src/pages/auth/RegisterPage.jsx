import { useState } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Input } from "../../components/ui/Forms.jsx";
import { Card } from "../../components/ui/Layout.jsx";
import { Spinner } from "../../components/ui/index.jsx";
import { makeApi } from "../../api/supabase.js";

export function RegisterPage({ A, cfg, nav, toast, onCfgUpdate }) {
  const [f, setF] = useState({ bizName: "", ownerName: "", phone: "", city: "Ahmedabad", email: "", password: "", confirm: "" });
  const [busy, setBusy] = useState(false);
  const [err,  setErr]  = useState("");
  const upd = k => e => setF(p => ({ ...p, [k]: e.target.value }));

  const register = async () => {
    setErr("");
    if (!f.bizName || !f.email || !f.password) { setErr("Business name, email & password are required"); return; }
    if (f.password !== f.confirm) { setErr("Passwords do not match"); return; }
    if (f.password.length < 6) { setErr("Password must be at least 6 characters"); return; }
    setBusy(true);
    try {
      const authRes = await A.signUp(f.email, f.password, { business_name: f.bizName });
      if (authRes.error) throw new Error(authRes.error.message || authRes.error);
      const accessToken = authRes.access_token;
      const userId = authRes.user?.id;
      if (!userId || !accessToken) throw new Error("Registration failed. This email may already be registered, or an invalid email format was provided.");

      const authApi = makeApi(accessToken);
      const biz = await authApi.post("businesses", {
        name: f.bizName, owner_name: f.ownerName,
        phone: f.phone, city: f.city, email: f.email,
        subscription_plan: "trial",
        subscription_expires: new Date(Date.now() + 14 * 86400000).toISOString(),
        is_active: true,
      });

      await authApi.post("admin_profiles", { user_id: userId, business_id: biz.id, name: f.ownerName || f.bizName, role: "admin" });

      const updatedCfg = { ...cfg, bizInfo: { name: biz.name, phone: f.phone, city: f.city, businessId: biz.id } };
      onCfgUpdate(updatedCfg);

      toast(`Business "${f.bizName}" registered! You can now log in.`);
      nav("admin-login");
    } catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg ani">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🏢</div>
          <h1 className="ff text-3xl font-black text-white">Register Your Business</h1>
          <p className="text-slate-500 text-sm mt-1">Start your 14-day free trial — no credit card needed</p>
        </div>
        <Card className="p-7">
          <div className="grid grid-cols-2 gap-x-4">
            <Input label="Business Name *" placeholder="Darshan Enterprises" value={f.bizName} onChange={upd("bizName")} className="col-span-2" />
            <Input label="Owner Name" placeholder="Your Name" value={f.ownerName} onChange={upd("ownerName")} />
            <Input label="Phone" placeholder="9825275347" value={f.phone} onChange={upd("phone")} />
            <Input label="City" placeholder="Ahmedabad" value={f.city} onChange={upd("city")} />
            <Input label="Email *" type="email" placeholder="you@company.com" value={f.email} onChange={upd("email")} />
          </div>
          <Input label="Password *" type="password" placeholder="Min 6 characters" value={f.password} onChange={upd("password")} />
          <Input label="Confirm Password *" type="password" placeholder="Repeat password" value={f.confirm} onChange={upd("confirm")} />
          {err && <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">{err}</div>}
          <Btn variant="primary" size="lg" onClick={register} disabled={busy} className="w-full">
            {busy ? <><Spinner /> Creating account...</> : "Create Account & Start Free Trial →"}
          </Btn>
        </Card>
      </div>
    </div>
  );
}
