export const Btn = ({ children, onClick, variant = "primary", size = "md", disabled, className = "", type = "button" }) => {
  const base = "inline-flex items-center justify-center gap-1.5 font-semibold rounded-xl transition-all duration-200 cursor-pointer border-0 disabled:opacity-50 disabled:cursor-not-allowed";
  const vars = {
    primary: "bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5",
    secondary: "bg-white/5 text-cyan-300 border border-cyan-500/20 hover:bg-white/10",
    success: "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5",
    danger: "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",
    ghost: "text-slate-400 hover:text-white hover:bg-white/5",
    wa: "bg-green-500 text-white rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5",
  };
  const sizes = { sm: "text-xs px-3 py-1.5", md: "text-sm px-4 py-2", lg: "text-base px-6 py-3" };
  
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${vars[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};
