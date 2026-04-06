export const Input = ({ label, className = "", ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-xs font-bold text-cyan-300 uppercase tracking-widest mb-1.5">{label}</label>}
    <input className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-950/30 transition-all ${className}`} {...props} />
  </div>
);

export const Select = ({ label, children, className = "", ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-xs font-bold text-cyan-300 uppercase tracking-widest mb-1.5">{label}</label>}
    <select className={`w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500/50 transition-all ${className}`} {...props}>
      {children}
    </select>
  </div>
);

export const Textarea = ({ label, ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-xs font-bold text-cyan-300 uppercase tracking-widest mb-1.5">{label}</label>}
    <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all resize-none" rows={3} {...props} />
  </div>
);
