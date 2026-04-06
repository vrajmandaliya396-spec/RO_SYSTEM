import { Card } from "../../components/ui/Layout.jsx";

export function AuthGateway({ nav }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 ani">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-3xl shadow-lg shadow-cyan-500/25 mx-auto mb-5 flt">💧</div>
          <h1 className="ff text-4xl font-black text-white mb-2">Welcome Back</h1>
          <p className="text-slate-500 text-sm">Select your portal to securely sign in to your dashboard</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Admin Login Card */}
          <div 
            onClick={() => nav("admin-login")}
            className="group relative bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 hover:bg-cyan-500/5 hover:border-cyan-500/30 transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all">🛡️</div>
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-2xl mb-6 group-hover:bg-cyan-500/20 transition-colors">🛡️</div>
            <h2 className="ff text-2xl font-bold text-white mb-2">Business Admin</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">Access your business dashboard, assign jobs, view statistics, and manage your RO enterprise.</p>
            <div className="text-cyan-400 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
              Sign In to Admin Portal →
            </div>
          </div>

          {/* Technician Login Card */}
          <div 
            onClick={() => nav("tech-login")}
            className="group relative bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 hover:bg-amber-500/5 hover:border-amber-500/30 transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all">👷</div>
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-500/20 transition-colors">👷</div>
            <h2 className="ff text-2xl font-bold text-white mb-2">Field Technician</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">Access your assigned daily jobs, mark service completions, and generate customer invoices.</p>
            <div className="text-amber-400 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
              Sign In to Staff Portal →
            </div>
          </div>
        </div>
        
        <div className="text-center mt-10">
          <button onClick={() => nav("home")} className="text-slate-500 hover:text-white text-sm transition-colors cursor-pointer bg-transparent border-0">
            ← Return to Website
          </button>
        </div>
      </div>
    </div>
  );
}
