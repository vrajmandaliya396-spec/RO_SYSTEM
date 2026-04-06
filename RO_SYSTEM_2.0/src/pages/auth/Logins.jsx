import { useState } from "react";
import { Btn } from "../../components/ui/Btn.jsx";
import { Input } from "../../components/ui/Forms.jsx";
import { Card } from "../../components/ui/Layout.jsx";
import { Spinner } from "../../components/ui/index.jsx";
import { makeApi } from "../../api/supabase.js";
import { saveCfg } from "../../config/storage.js";

export function AdminLoginPage({ A, cfg, nav, toast, setSession }) {
  const [email, setEmail] = useState("");
  const [pass,  setPass]  = useState("");
  const [busy,  setBusy]  = useState(false);
  const [err,   setErr]   = useState("");

  const login = async () => {
    if (!email || !pass) { setErr("Email and password required"); return; }
    setBusy(true); setErr("");
    try {
      const res = await A.signIn(email, pass);
      if (res.error) throw new Error(res.error.message || res.error);
      const token = res.access_token;
      
      // SUPER ADMIN INTERCEPT
      if (email === import.meta.env.VITE_SUPERADMIN_EMAIL) {
        setSession({ type: "superadmin", token, userId: res.user.id, userName: "Founder" });
        toast("Welcome to the Founder Super Admin Panel 👑");
        nav("superadmin");
        return;
      }

      const authApi = makeApi(token);

      const profiles = await authApi.get("admin_profiles", `select=*,businesses(*)&user_id=eq.${res.user.id}`);
      if (!profiles?.length) throw new Error("No admin profile found for this account.");
      const profile = profiles[0];
      const biz = profile.businesses;

      if (!biz.is_active) throw new Error("This business account has been deactivated.");

      setSession({ type: "admin", token, userId: res.user.id, businessId: biz.id, businessName: biz.name, businessPhone: biz.phone, userName: profile.name, subscription: biz.subscription_plan, subExpires: biz.subscription_expires });

      const updCfg = { ...cfg, bizInfo: { name: biz.name, phone: biz.phone, city: biz.city, businessId: biz.id } };
      saveCfg(updCfg);

      toast(`Welcome back, ${profile.name || "Admin"}! ✨`);
      nav("admin");
    } catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm ani">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🛡️</div>
          <h1 className="ff text-3xl font-black text-white">Staff Portal</h1>
          <p className="text-slate-500 text-sm mt-1">Admin access — not for customers</p>
        </div>
        <Card className="p-7">
          <Input label="Email" type="email" placeholder="admin@company.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} />
          <Input label="Password" type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} />
          {err && <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">{err}</div>}
          <Btn variant="primary" size="lg" onClick={login} disabled={busy} className="w-full">
            {busy ? <><Spinner /> Signing in...</> : "Sign In to Admin Panel"}
          </Btn>
        </Card>
      </div>
    </div>
  );
}

export function TechLoginPage({ A, cfg, nav, toast, setSession }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const login = async () => {
    if (!name.trim() || !phone.trim()) { setErr("Enter your name and phone"); return; }
    setBusy(true); setErr("");
    try {
      const rows = await A.get("technicians", `select=*&name=eq.${encodeURIComponent(name.trim())}&phone=eq.${phone.trim()}&status=eq.active`);
      if (!rows?.length) { setErr("No active technician found with these details. Check name & phone exactly."); return; }
      const t = rows[0];
      const bizRows = await A.get("businesses", `select=*&id=eq.${t.business_id}`);
      const biz = bizRows?.[0] || {};
      setSession({ type: "tech", id: t.id, name: t.name, phone: t.phone, area: t.area, businessId: t.business_id, businessName: biz.name, businessPhone: biz.phone });
      toast(`Welcome, ${t.name}! 👷`);
      nav("tech");
    } catch (e) { setErr("Error: " + e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm ani">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">👷</div>
          <h1 className="ff text-3xl font-black text-white">Technician Login</h1>
          <p className="text-slate-500 text-sm mt-1">Use your registered name & phone</p>
        </div>
        <Card className="p-7">
          <Input label="Full Name (exact)" placeholder="Ravi Kumar" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} />
          <Input label="Phone Number" placeholder="9911223344" value={phone} onChange={e => setPhone(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} />
          {err && <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">{err}</div>}
          <Btn variant="primary" size="lg" onClick={login} disabled={busy} className="w-full">
            {busy ? <><Spinner /> Verifying...</> : "Login"}
          </Btn>
        </Card>
      </div>
    </div>
  );
}
