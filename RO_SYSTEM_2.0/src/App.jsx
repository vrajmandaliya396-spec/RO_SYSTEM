import { useState, useEffect, useCallback, useMemo } from "react";
import { loadCfg, saveCfg } from "./config/storage.js";
import { makeApi } from "./api/supabase.js";
import { useToast } from "./hooks/useToast.js";
import { PublicNav } from "./components/layout/PublicNav.jsx";
import { HomePage } from "./pages/public/HomePage.jsx";
import { BookPage } from "./pages/public/BookPage.jsx";
import { AMCPage, ContactPage } from "./pages/public/PublicPages.jsx";
import { AuthGateway } from "./pages/auth/AuthGateway.jsx";
import { RegisterPage } from "./pages/auth/RegisterPage.jsx";
import { AdminLoginPage, TechLoginPage } from "./pages/auth/Logins.jsx";
import { AdminPanel } from "./pages/admin/AdminCore.jsx";
import { TechPanel } from "./pages/tech/TechPages.jsx";
import { SuperAdminPanel } from "./pages/superadmin/SuperAdminPanel.jsx";

export default function App() {
  const [cfg, setCfgState] = useState(loadCfg); // Now only contains bizInfo
  const [page, setPage] = useState(window.location.hash.replace("#", "") || "home");
  
  const [session, setSessState] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ro_session")) || null; } catch { return null; }
  });

  const setSess = useCallback((s) => {
    setSessState(s);
    if (s) localStorage.setItem("ro_session", JSON.stringify(s));
    else localStorage.removeItem("ro_session");
  }, []);

  const [adminTab, setAdminTab] = useState("dash");
  const [toast, toastFn] = useToast();

  const A = useMemo(() => makeApi(session?.token || null), [session?.token]);

  // Handle Chrome Back Arrow / History native routing
  useEffect(() => {
    const handlePop = () => {
      const p = window.location.hash.replace("#", "") || "home";
      setPage(p);
    };
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const nav = useCallback((p) => {
    // Standardize URL
    window.history.pushState(null, "", p === "home" ? "/" : `#${p}`);
    setPage(p);
    window.scrollTo(0, 0);
  }, []);

  const logout = useCallback(() => {
    setSess(null);
    nav("home");
    toastFn("Logged out successfully");
  }, [nav, toastFn]);

  const persistCfg = (c) => {
    saveCfg(c);
    setCfgState(c);
  };

  // Auth Guards
  useEffect(() => {
    if (page === "admin" && session?.type !== "admin") nav("admin-login");
    if (page === "tech"  && session?.type !== "tech")  nav("tech-login");
    if (page === "superadmin" && session?.type !== "superadmin") nav("admin-login");
  }, [page, session, nav]);

  // Handle missing physical .env file explicitly
  if (!A) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-red-400 text-3xl font-bold mb-4">Missing Environment Variables</h1>
        <p className="text-slate-400 max-w-md">You must define <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your <code>.env</code> file at the root of the project to launch the application.</p>
      </div>
    );
  }

  const isPublic = ["home", "book", "amc", "contact"].includes(page);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {isPublic && <PublicNav nav={nav} page={page} />}

      {page === "home"    && <HomePage    nav={nav} A={A} cfg={cfg} />}
      {page === "book"    && <BookPage    nav={nav} A={A} cfg={cfg} toast={toastFn} />}
      {page === "amc"     && <AMCPage     nav={nav} A={A} cfg={cfg} />}
      {page === "contact" && <ContactPage cfg={cfg} />}

      {page === "portal"      && <AuthGateway     nav={nav} />}
      {page === "register"    && <RegisterPage    A={A} cfg={cfg} nav={nav} toast={toastFn} onCfgUpdate={persistCfg} />}
      {page === "admin-login" && <AdminLoginPage  A={A} cfg={cfg} nav={nav} toast={toastFn} setSession={setSess} />}
      {page === "tech-login"  && <TechLoginPage   A={A} cfg={cfg} nav={nav} toast={toastFn} setSession={setSess} />}

      {page === "admin" && session?.type === "admin" && (
        <AdminPanel A={A} session={session} tab={adminTab} setTab={setAdminTab} logout={logout} toast={toastFn} />
      )}

      {page === "superadmin" && session?.type === "superadmin" && (
        <SuperAdminPanel A={A} session={session} logout={logout} toast={toastFn} />
      )}

      {page === "tech" && session?.type === "tech" && (
        <TechPanel A={A} session={session} logout={logout} toast={toastFn} />
      )}

      {isPublic && (
        <a href={`https://wa.me/91${cfg?.bizInfo?.phone || "9825275347"}`} target="_blank" rel="noreferrer">
          <button className="fixed bottom-6 right-6 w-[52px] h-[52px] rounded-full bg-green-500 text-white text-2xl shadow-xl shadow-green-500/30 hover:scale-110 transition-transform z-50 flex items-center justify-center flt">💬</button>
        </a>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-800 border border-cyan-500/20 text-cyan-300 px-5 py-3 rounded-2xl text-sm z-[100] shadow-2xl whitespace-nowrap ani">
          ✦ {toast}
        </div>
      )}
    </div>
  );
}
