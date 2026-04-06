export const Spinner = () => <span className="spin" />;

export const Badge = ({ s }) => {
  const m = {
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    assigned: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    inactive: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    trial: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    monthly: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    yearly: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    lifetime: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${m[s] || m.inactive}`}>{s}</span>;
};
