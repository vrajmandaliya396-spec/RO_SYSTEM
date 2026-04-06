import { Btn } from "../ui/Btn.jsx";

export function PublicNav({ nav, page }) {
  const links = [
    { id: "home", l: "Home" },
    { id: "book", l: "Book Service" },
    { id: "amc", l: "AMC Plans" },
    { id: "contact", l: "Contact" }
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-white/[0.06] h-[62px] flex items-center justify-between px-6">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => nav("home")}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-lg shadow-lg shadow-cyan-500/25">💧</div>
        <div>
          <div className="ff font-extrabold text-white text-sm leading-none">Darshan Enterprises</div>
          <div className="text-[10px] text-cyan-400 uppercase tracking-widest leading-none mt-0.5">RO Water Purifier Service</div>
        </div>
      </div>
      
      {/* Centered Navigation Links */}
      <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
        {links.map(l => (
          <button key={l.id} onClick={() => nav(l.id)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer border-0 bg-transparent ${page === l.id ? "text-cyan-300 bg-cyan-500/10" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>{l.l}</button>
        ))}
      </div>

      {/* Right Side Auth / Call to Action */}
      <div className="flex items-center gap-2">
        <Btn variant="ghost" size="sm" onClick={() => nav("portal")} className="hidden md:flex">Sign In</Btn>
        <Btn variant="primary" size="sm" onClick={() => nav("register")} className="hidden md:flex">Register Business</Btn>
        <div className="w-px h-5 bg-white/10 mx-2 hidden md:block" />
        <Btn variant="secondary" size="sm" onClick={() => nav("book")}>🔧 Book Service</Btn>
      </div>
    </nav>
  );
}
