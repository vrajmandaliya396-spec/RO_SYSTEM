import { Spinner } from "./index.jsx";

export const Card = ({ children, className = "" }) => (
  <div className={`bg-white/[0.03] border border-white/[0.07] rounded-2xl backdrop-blur-sm ${className}`}>
    {children}
  </div>
);

export const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto ani">
        <div className="flex items-center justify-between p-5 border-b border-white/[0.07]">
          <h3 className="ff font-bold text-white text-lg">{title}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-xl leading-none">×</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const Loader = ({ msg = "Loading..." }) => (
  <div className="flex items-center gap-3 justify-center py-12 text-slate-500 text-sm">
    <Spinner />{msg}
  </div>
);

export const Empty = ({ msg }) => (
  <div className="text-center py-12 text-slate-600 text-sm">{msg}</div>
);

export const PageHeader = ({ title, sub, action }) => (
  <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 className="ff text-2xl font-bold text-white mb-0.5">{title}</h1>
      {sub && <p className="text-slate-500 text-sm">{sub}</p>}
    </div>
    {action}
  </div>
);
