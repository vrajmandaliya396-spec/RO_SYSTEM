// ============================================================
//  app.js  — Darshan Enterprises RO Service Management
//  All data operations use window.DB (defined in supabase.js)
// ============================================================

const { useState, useEffect, useCallback } = React;

const RO_BRANDS = ['Kent', 'Aquaguard', 'Pureit', 'HUL', 'Livpure', 'AO Smith', 'Whirlpool', 'Blue Star', 'Other'];

// ═══════════════════════════════════════════════════════
//  ICONS
// ═══════════════════════════════════════════════════════
const Icon = ({ name, size = 18, color = 'currentColor' }) => {
  const icons = {
    droplet:   <svg width={size} height={size} fill={color} viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 8 2 13a10 10 0 0020 0c0-5-4.5-11-10-11zm0 18a8 8 0 01-8-8c0-3.5 3.2-8 8-8s8 4.5 8 8a8 8 0 01-8 8z"/></svg>,
    home:      <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
    calendar:  <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    users:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    check:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
    x:         <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    tool:      <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
    phone:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .32h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.25a16 16 0 006.29 6.29l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2z"/></svg>,
    settings:  <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    logout:    <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
    plus:      <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    edit:      <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>,
    trash:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path strokeLinecap="round" strokeLinejoin="round" d="M19 6l-1 14H6L5 6m5 0V4h4v2"/></svg>,
    clipboard: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>,
    chart:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    shield:    <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    pdf:       <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    arrow:     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    map:       <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
    star:      <svg width={size} height={size} fill={color} viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    eye:       <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    refresh:   <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path strokeLinecap="round" strokeLinejoin="round" d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>,
    whatsapp:  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
    info:      <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  };
  return icons[name] || null;
};

// ═══════════════════════════════════════════════════════
//  TOAST SYSTEM
// ═══════════════════════════════════════════════════════
let toastRef = null;
const Toast = () => {
  const [toasts, setToasts] = useState([]);
  toastRef = setToasts;
  useEffect(() => {
    if (toasts.length > 0) {
      const t = setTimeout(() => setToasts(p => p.slice(1)), 3200);
      return () => clearTimeout(t);
    }
  }, [toasts]);
  return (
    <div className="toast-container">
      {toasts.map((t, i) => (
        <div key={i} className={`toast toast-${t.type}`}>
          <Icon name={t.type === 'success' ? 'check' : t.type === 'error' ? 'x' : 'info'} size={16} />
          {t.msg}
        </div>
      ))}
    </div>
  );
};
const toast = (msg, type = 'info') => {
  if (toastRef) toastRef(p => [...p, { msg, type }]);
};

// ═══════════════════════════════════════════════════════
//  LOADING SPINNER
// ═══════════════════════════════════════════════════════
const Spinner = ({ size = 24, color = 'var(--aqua-bright)' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: 'spin 0.9s linear infinite' }}>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="3" strokeDasharray="40" strokeDashoffset="10" strokeLinecap="round"/>
  </svg>
);

const LoadingRow = ({ cols = 6 }) => (
  <tr>
    <td colSpan={cols} style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.75rem' }}>
        <Spinner /> Loading from Supabase…
      </div>
    </td>
  </tr>
);

// ═══════════════════════════════════════════════════════
//  STATUS BADGE
// ═══════════════════════════════════════════════════════
const StatusBadge = ({ status }) => {
  const map = {
    pending:  ['badge-yellow', '⏳ Pending'],
    assigned: ['badge-blue',   '🔧 Assigned'],
    completed:['badge-green',  '✅ Completed'],
    active:   ['badge-green',  '● Active'],
    inactive: ['badge-gray',   '● Inactive'],
  };
  const [cls, label] = map[status] || ['badge-gray', status];
  return <span className={`badge ${cls}`}>{label}</span>;
};

// ═══════════════════════════════════════════════════════
//  INVOICE GENERATOR (text/plain download)
// ═══════════════════════════════════════════════════════
const generateInvoice = (req) => {
  const invoiceNum = `DE-${Date.now().toString().slice(-6)}`;
  const content = `
DARSHAN ENTERPRISES
RO Water Purifier Service
Ahmedabad, Gujarat | +91 9825275347
================================================
INVOICE: ${invoiceNum}
Date: ${new Date().toLocaleDateString('en-IN')}
================================================

CUSTOMER DETAILS
Name    : ${req.name}
Phone   : ${req.phone}
Address : ${req.address}

SERVICE DETAILS
RO Brand   : ${req.brand}
Problem    : ${req.problem}
Technician : ${req.technician || 'N/A'}
Parts Used : ${req.parts || 'None'}
Notes      : ${req.notes || 'None'}

================================================
SERVICE AMOUNT : ₹${req.amount || 0}
================================================

Thank you for choosing Darshan Enterprises!
For queries: 9825275347
`;
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Invoice_${req.name.replace(/\s/g, '_')}_${invoiceNum}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  toast('Invoice downloaded!', 'success');
};

const buildWhatsAppMsg = (req) => encodeURIComponent(
  `✅ *Service Completed - Darshan Enterprises*\n\nDear ${req.name},\n\nYour RO service has been completed.\n🔧 Brand: ${req.brand}\n👨‍🔧 Technician: ${req.technician}\n💰 Amount: ₹${req.amount}\n\nThank you for choosing us!\n📞 9825275347`
);

// ═══════════════════════════════════════════════════════
//  CLIENT WEBSITE
// ═══════════════════════════════════════════════════════
const ClientSite = ({ onSwitchPanel, amcPlans, amcLoading }) => {
  const [page, setPage]       = useState('home');
  const [bookForm, setBookForm] = useState({ name: '', phone: '', address: '', brand: '', problem: '', date: '' });
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState(false);

  const handleBook = async () => {
    if (!bookForm.name || !bookForm.phone || !bookForm.address || !bookForm.brand || !bookForm.date) {
      toast('Please fill all required fields', 'error'); return;
    }
    setBooking(true);
    const { data, error } = await window.DB.addRequest(bookForm);
    setBooking(false);
    if (error) { toast('Failed to submit. Please try again.', 'error'); return; }
    setSubmitted(true);
    toast('Service booked successfully! 🎉', 'success');
  };

  const WaterDrop = ({ top, left, size, delay }) => (
    <div className="water-drop" style={{ width: size, height: size, top, left, animationDelay: delay }} />
  );

  return (
    <div style={{ background: 'white', minHeight: '100vh' }}>
      {/* NAV */}
      <nav className="client-nav">
        <div className="client-nav-logo">
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #1a8fe3, #00c9b1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="droplet" size={18} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem', color: 'white', lineHeight: 1 }}>Darshan Enterprises</div>
            <div style={{ fontSize: '.68rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.2 }}>RO Water Purifier Service</div>
          </div>
        </div>
        <div className="client-nav-links">
          {['home', 'book', 'amc', 'contact'].map(p => (
            <button key={p} className={`nav-link ${page === p ? 'active' : ''}`} onClick={() => { setPage(p); setSubmitted(false); }}>
              {p === 'home' ? 'Home' : p === 'book' ? 'Book Service' : p === 'amc' ? 'AMC Plans' : 'Contact'}
            </button>
          ))}
          <button className="btn btn-primary btn-sm" style={{ marginLeft: '.5rem' }} onClick={onSwitchPanel}>
            Admin Login
          </button>
        </div>
      </nav>

      {/* HOME */}
      {page === 'home' && (
        <>
          <div className="hero" style={{ minHeight: '88vh', display: 'flex', alignItems: 'center', position: 'relative', padding: '4rem 2rem' }}>
            <WaterDrop top="10%" left="5%"  size="120px" delay="0s" />
            <WaterDrop top="60%" left="80%" size="200px" delay="1s" />
            <WaterDrop top="20%" left="70%" size="80px"  delay=".5s" />
            <WaterDrop top="75%" left="15%" size="60px"  delay="1.5s" />
            <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 2 }}>
              <div className="anim-fade-up">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 99, padding: '.35rem .9rem', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.85)', fontFamily: 'Outfit', fontWeight: 600 }}>✨ Ahmedabad's Trusted RO Service</span>
                </div>
                <h1 style={{ fontSize: '3.2rem', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.2rem' }}>
                  Pure Water,<br /><span style={{ color: '#4fc3f7' }}>Pure Life</span> 💧
                </h1>
                <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,.75)', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Expert RO Water Purifier service, repair &amp; annual maintenance in Ahmedabad. Fast, reliable, and affordable.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-lg" style={{ background: 'white', color: '#0a2540', fontWeight: 700 }} onClick={() => setPage('book')}>
                    Book Service Now <Icon name="arrow" size={16} />
                  </button>
                  <button className="btn btn-lg btn-ghost" style={{ borderColor: 'rgba(255,255,255,.4)', color: 'white' }} onClick={() => setPage('amc')}>
                    View AMC Plans
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem' }}>
                  {[['500+', 'Customers Served'], ['10+', 'Years Experience'], ['All Brands', 'RO Serviced']].map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>{n}</div>
                      <div style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.6)' }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }} className="anim-float">
                <div style={{ width: 320, height: 320, borderRadius: '50%', background: 'rgba(255,255,255,.07)', border: '2px solid rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem' }}>💧</div>
                  {['🔧','⚙️','✅','🏆'].map((emoji, i) => (
                    <div key={i} style={{ position: 'absolute', top: `${[10,50,80,30][i]}%`, left: `${[-8,95,60,0][i]}%`, width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,.15)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', animation: `float ${3 + i * .5}s ease-in-out infinite`, animationDelay: `${i * .4}s` }}>{emoji}</div>
                  ))}
                </div>
              </div>
            </div>
            <svg style={{ position: 'absolute', bottom: -1, left: 0, width: '100%' }} viewBox="0 0 1440 80" fill="white">
              <path d="M0,40 C360,80 720,0 1080,40 L1080,80 L0,80 Z" opacity=".3"/>
              <path d="M0,60 C480,20 960,80 1440,40 L1440,80 L0,80 Z"/>
            </svg>
          </div>

          <section className="section" style={{ background: 'white' }}>
            <div className="section-inner">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div style={{ display: 'inline-block', background: 'var(--aqua-pale)', color: 'var(--aqua-mid)', padding: '.3rem 1rem', borderRadius: 99, fontSize: '.8rem', fontWeight: 700, fontFamily: 'Outfit', marginBottom: '1rem' }}>OUR SERVICES</div>
                <h2 className="section-title">What We Do</h2>
                <p className="section-sub">Complete RO Water Purifier solutions for your home &amp; office</p>
              </div>
              <div className="grid-3" style={{ gap: '1.5rem' }}>
                {[
                  { icon: '🔧', title: 'RO Repair',          desc: 'Quick diagnosis and repair for all brands. Same-day service available.' },
                  { icon: '🧹', title: 'Deep Cleaning',       desc: 'Full internal cleaning and sanitization for healthier, better tasting water.' },
                  { icon: '🔄', title: 'Filter Replacement',  desc: 'Genuine filters for all RO brands. Kent, Aquaguard, Pureit & more.' },
                  { icon: '📋', title: 'Annual Maintenance',  desc: 'Preventive servicing to keep your purifier running at peak performance.' },
                  { icon: '⚙️', title: 'Parts Replacement',   desc: 'Pumps, membranes, UV lamps and all RO spare parts available.' },
                  { icon: '🏠', title: 'New Installation',    desc: 'Professional installation at your home or office. All brands covered.' },
                ].map(s => (
                  <div key={s.title} className="service-card">
                    <div className="service-icon">{s.icon}</div>
                    <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.1rem', marginBottom: '.5rem', color: 'var(--aqua-deep)' }}>{s.title}</h3>
                    <p style={{ color: 'var(--gray-600)', fontSize: '.9rem', lineHeight: 1.6 }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section" style={{ background: 'var(--aqua-foam)' }}>
            <div className="section-inner">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 className="section-title">How It Works</h2>
                <p className="section-sub">Get your RO serviced in 3 simple steps</p>
              </div>
              <div className="grid-3" style={{ gap: '2rem' }}>
                {[
                  { n: '01', title: 'Book Online',       desc: 'Fill the service form with your RO details and preferred date.' },
                  { n: '02', title: 'Technician Arrives',desc: 'Our expert technician visits your location on the scheduled date.' },
                  { n: '03', title: 'Service Done',      desc: 'Your RO is serviced and you receive a detailed invoice.' },
                ].map(s => (
                  <div key={s.n} style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, var(--aqua-bright), var(--accent-teal))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem', fontSize: '1.4rem', fontWeight: 900, fontFamily: 'Outfit', boxShadow: '0 8px 24px rgba(26,143,227,.3)' }}>{s.n}</div>
                    <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, marginBottom: '.5rem', color: 'var(--aqua-deep)' }}>{s.title}</h3>
                    <p style={{ color: 'var(--gray-600)', fontSize: '.9rem', lineHeight: 1.6 }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* BOOK SERVICE */}
      {page === 'book' && (
        <section className="section" style={{ background: 'var(--aqua-foam)', minHeight: '80vh' }}>
          <div className="section-inner" style={{ maxWidth: 700 }}>
            {submitted ? (
              <div className="card anim-fade-up" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.8rem', color: 'var(--aqua-deep)', marginBottom: '.75rem' }}>Booking Confirmed!</h2>
                <p style={{ color: 'var(--gray-600)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>
                  Thank you <strong>{bookForm.name}</strong>! Your service request has been saved to our system.
                  Our team will contact you on <strong>{bookForm.phone}</strong> to confirm the appointment.
                </p>
                <div style={{ background: 'var(--aqua-pale)', borderRadius: 16, padding: '1.5rem', marginBottom: '2rem', textAlign: 'left' }}>
                  <div style={{ fontFamily: 'Outfit', fontWeight: 700, color: 'var(--aqua-mid)', marginBottom: '1rem' }}>📋 Booking Summary</div>
                  {[['Brand', bookForm.brand], ['Problem', bookForm.problem], ['Date', bookForm.date], ['Address', bookForm.address]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', gap: '1rem', marginBottom: '.5rem', fontSize: '.9rem' }}>
                      <span style={{ color: 'var(--gray-400)', width: 80, flexShrink: 0 }}>{k}</span>
                      <span style={{ color: 'var(--gray-800)', fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" onClick={() => { setSubmitted(false); setBookForm({ name: '', phone: '', address: '', brand: '', problem: '', date: '' }); }}>
                    Book Another Service
                  </button>
                  <a href={`https://wa.me/919825275347?text=${encodeURIComponent(`Hi! I just booked a service for my ${bookForm.brand} RO. Name: ${bookForm.name}`)}`} target="_blank" className="btn btn-teal">
                    <Icon name="whatsapp" size={16} /> WhatsApp Us
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <h2 className="section-title">Book a Service</h2>
                  <p style={{ color: 'var(--gray-400)' }}>Fill in the details and we'll reach you shortly</p>
                </div>
                <div className="card">
                  <div className="card-body">
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className="form-control" placeholder="Your name" value={bookForm.name} onChange={e => setBookForm(p => ({ ...p, name: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number *</label>
                        <input className="form-control" placeholder="10-digit number" value={bookForm.phone} onChange={e => setBookForm(p => ({ ...p, phone: e.target.value }))} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address *</label>
                      <textarea className="form-control" placeholder="Full address with area" value={bookForm.address} onChange={e => setBookForm(p => ({ ...p, address: e.target.value }))} style={{ minHeight: 80 }} />
                    </div>
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label">RO Brand *</label>
                        <select className="form-control" value={bookForm.brand} onChange={e => setBookForm(p => ({ ...p, brand: e.target.value }))}>
                          <option value="">Select brand</option>
                          {RO_BRANDS.map(b => <option key={b}>{b}</option>)}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Preferred Date *</label>
                        <input type="date" className="form-control" value={bookForm.date} onChange={e => setBookForm(p => ({ ...p, date: e.target.value }))} min={new Date().toISOString().split('T')[0]} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Problem Description *</label>
                      <textarea className="form-control" placeholder="Describe the issue (e.g., low flow, leaking, bad taste...)" value={bookForm.problem} onChange={e => setBookForm(p => ({ ...p, problem: e.target.value }))} />
                    </div>
                    <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handleBook} disabled={booking}>
                      {booking ? <><Spinner size={18} color="white" /> Submitting…</> : <><Icon name="check" size={18} /> Confirm Booking</>}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* AMC PLANS — live from Supabase */}
      {page === 'amc' && (
        <section className="section" style={{ background: 'var(--aqua-foam)', minHeight: '80vh' }}>
          <div className="section-inner">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 className="section-title">AMC Plans</h2>
              <p className="section-sub">Annual Maintenance Contracts — hassle-free coverage all year</p>
            </div>
            {amcLoading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}><Spinner size={36} /></div>
            ) : (
              <div className="grid-3" style={{ gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
                {amcPlans.map(plan => (
                  <div key={plan.id} className={`plan-card ${plan.featured ? 'featured' : ''}`} style={{ position: 'relative', paddingTop: plan.featured ? '2.5rem' : '2rem' }}>
                    {plan.featured && <div className="plan-badge">⭐ Most Popular</div>}
                    <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.2rem', color: 'var(--aqua-deep)', marginBottom: '.5rem' }}>{plan.name}</div>
                    <div className="plan-price">₹{Number(plan.price).toLocaleString()} <span>/ year</span></div>
                    <div className="divider" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem', marginBottom: '1.5rem' }}>
                      {[`📅 ${plan.services} Services/Year`, `🔧 ${plan.parts}`, `📋 ${plan.description}`, `⏰ ${plan.duration} Coverage`].map(f => (
                        <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '.5rem', fontSize: '.88rem', color: 'var(--gray-600)' }}><span>{f}</span></div>
                      ))}
                    </div>
                    <button className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => setPage('book')}>
                      Get This Plan
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--gray-400)', fontSize: '.9rem' }}>
              * Contact us for custom plans &amp; corporate packages. Call 9825275347
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      {page === 'contact' && (
        <section className="section" style={{ background: 'var(--aqua-foam)', minHeight: '80vh' }}>
          <div className="section-inner" style={{ maxWidth: 800 }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 className="section-title">Contact Us</h2>
              <p className="section-sub">We're here to help — reach us anytime</p>
            </div>
            <div className="grid-2" style={{ gap: '1.5rem' }}>
              <div className="card">
                <div className="card-body">
                  <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, color: 'var(--aqua-deep)', marginBottom: '1.5rem' }}>📍 Contact Details</h3>
                  {[
                    { icon: 'phone', label: 'Phone',    val: '+91 9825275347' },
                    { icon: 'map',   label: 'Location', val: 'Ahmedabad, Gujarat' },
                    { icon: 'calendar', label: 'Timing', val: 'Mon–Sat, 9am – 7pm' },
                  ].map(c => (
                    <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--aqua-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon name={c.icon} size={18} color="var(--aqua-mid)" />
                      </div>
                      <div>
                        <div style={{ fontSize: '.75rem', color: 'var(--gray-400)', fontWeight: 600 }}>{c.label}</div>
                        <div style={{ fontWeight: 500, color: 'var(--gray-800)' }}>{c.val}</div>
                      </div>
                    </div>
                  ))}
                  <div className="divider" />
                  <a href="https://wa.me/919825275347" target="_blank" className="btn btn-teal btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    <Icon name="whatsapp" size={20} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, color: 'var(--aqua-deep)', marginBottom: '1.5rem' }}>🛠️ RO Brands We Service</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
                    {RO_BRANDS.map(b => <span key={b} className="badge badge-blue" style={{ fontSize: '.82rem' }}>{b}</span>)}
                  </div>
                  <div className="divider" />
                  <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, color: 'var(--aqua-deep)', marginBottom: '1rem' }}>⚡ Quick Info</h3>
                  {['Same-day service available','Genuine parts only','Trained technicians','Service warranty provided','Affordable rates'].map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.5rem', fontSize: '.9rem', color: 'var(--gray-600)' }}>
                      <Icon name="check" size={14} color="var(--success)" />{f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer style={{ background: 'var(--aqua-deep)', padding: '2rem', textAlign: 'center', color: 'rgba(255,255,255,.5)', fontSize: '.85rem' }}>
        <div style={{ fontFamily: 'Outfit', fontWeight: 700, color: 'white', fontSize: '1rem', marginBottom: '.5rem' }}>Darshan Enterprises</div>
        © 2024 Darshan Enterprises, Ahmedabad. All rights reserved.
      </footer>

      <a href="https://wa.me/919825275347" target="_blank" className="wa-float" title="WhatsApp">
        <Icon name="whatsapp" size={28} color="white" />
      </a>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
//  ADMIN PANEL
// ═══════════════════════════════════════════════════════
const AdminPanel = ({ onLogout }) => {
  const [tab, setTab] = useState('dashboard');

  // ── Data state ──
  const [requests,    setRequests]    = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [amcPlans,    setAmcPlans]    = useState([]);
  const [loading,     setLoading]     = useState({ req: true, tech: true, amc: true });

  // ── Modal state ──
  const [assignModal,   setAssignModal]   = useState(null);
  const [selectedTech,  setSelectedTech]  = useState('');
  const [addTechModal,  setAddTechModal]  = useState(false);
  const [newTech,       setNewTech]       = useState({ name: '', phone: '', area: '' });
  const [planModal,     setPlanModal]     = useState(false);
  const [editPlan,      setEditPlan]      = useState(null);
  const [saving,        setSaving]        = useState(false);

  // ── Load data ──
  const loadAll = useCallback(async () => {
    setLoading({ req: true, tech: true, amc: true });
    const [reqs, techs, plans] = await Promise.all([
      window.DB.getRequests(),
      window.DB.getTechnicians(),
      window.DB.getAmcPlans(),
    ]);
    setRequests(reqs);
    setTechnicians(techs);
    setAmcPlans(plans);
    setLoading({ req: false, tech: false, amc: false });
  }, []);

  useEffect(() => {
    loadAll();
    // Live updates via Realtime
    const sub = window.DB.subscribeRequests(() => {
      window.DB.getRequests().then(setRequests);
    });
    return () => sub?.unsubscribe?.();
  }, [loadAll]);

  const pending   = requests.filter(r => r.status === 'pending').length;
  const assigned  = requests.filter(r => r.status === 'assigned').length;
  const completed = requests.filter(r => r.status === 'completed').length;
  const revenue   = requests.filter(r => r.status === 'completed').reduce((s, r) => s + (Number(r.amount) || 0), 0);

  // ── Assign ──
  const handleAssign = async () => {
    if (!selectedTech) { toast('Select a technician', 'error'); return; }
    setSaving(true);
    const { error } = await window.DB.assignTechnician(assignModal.id, selectedTech);
    setSaving(false);
    if (error) { toast('Failed to assign. Try again.', 'error'); return; }
    setRequests(p => p.map(r => r.id === assignModal.id ? { ...r, status: 'assigned', technician: selectedTech } : r));
    toast(`Assigned to ${selectedTech}`, 'success');
    setAssignModal(null); setSelectedTech('');
  };

  // ── Delete request ──
  const handleDeleteReq = async (id) => {
    if (!confirm('Delete this request?')) return;
    const { error } = await window.DB.deleteRequest(id);
    if (error) { toast('Delete failed', 'error'); return; }
    setRequests(p => p.filter(r => r.id !== id));
    toast('Request deleted', 'info');
  };

  // ── Add tech ──
  const handleAddTech = async () => {
    if (!newTech.name || !newTech.phone) { toast('Fill required fields', 'error'); return; }
    setSaving(true);
    const { data, error } = await window.DB.addTechnician(newTech);
    setSaving(false);
    if (error) { toast('Failed to add technician', 'error'); return; }
    setTechnicians(p => [...p, data]);
    setNewTech({ name: '', phone: '', area: '' });
    setAddTechModal(false);
    toast('Technician added!', 'success');
  };

  // ── Toggle tech status ──
  const handleToggleTech = async (t) => {
    const { data, error } = await window.DB.toggleTechnicianStatus(t.id, t.status);
    if (error) { toast('Update failed', 'error'); return; }
    setTechnicians(p => p.map(x => x.id === t.id ? data : x));
    toast(`Technician ${data.status === 'active' ? 'activated' : 'deactivated'}`, 'success');
  };

  // ── AMC plan save ──
  const handleSavePlan = async () => {
    if (!editPlan.name || !editPlan.price) { toast('Fill required fields', 'error'); return; }
    setSaving(true);
    if (editPlan.id) {
      const { data, error } = await window.DB.updateAmcPlan(editPlan.id, editPlan);
      setSaving(false);
      if (error) { toast('Update failed', 'error'); return; }
      setAmcPlans(p => p.map(pl => pl.id === editPlan.id ? data : pl));
      toast('Plan updated!', 'success');
    } else {
      const { data, error } = await window.DB.addAmcPlan(editPlan);
      setSaving(false);
      if (error) { toast('Add failed', 'error'); return; }
      setAmcPlans(p => [...p, data]);
      toast('Plan added!', 'success');
    }
    setPlanModal(false); setEditPlan(null);
  };

  // ── Delete plan ──
  const handleDeletePlan = async (id) => {
    const { error } = await window.DB.deleteAmcPlan(id);
    if (error) { toast('Delete failed', 'error'); return; }
    setAmcPlans(p => p.filter(pl => pl.id !== id));
    toast('Plan removed', 'info');
  };

  const SideItem = ({ icon, label, id }) => (
    <button className={`sidebar-nav-item ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
      <Icon name={icon} size={17} />{label}
    </button>
  );

  return (
    <div style={{ display: 'flex' }}>
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--aqua-bright), var(--accent-teal))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="shield" size={18} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: 'Outfit', fontWeight: 800, color: 'white', fontSize: '.9rem', lineHeight: 1 }}>Admin Panel</div>
              <div style={{ fontSize: '.68rem', color: 'rgba(255,255,255,.4)', lineHeight: 1.3 }}>Darshan Enterprises</div>
            </div>
          </div>
        </div>
        <div className="sidebar-nav">
          <SideItem icon="chart"     label="Dashboard"        id="dashboard" />
          <SideItem icon="clipboard" label="Service Requests"  id="requests" />
          <SideItem icon="users"     label="Technicians"       id="technicians" />
          <SideItem icon="shield"    label="AMC Plans"         id="amc" />
          <SideItem icon="users"     label="Customers"         id="customers" />
          <SideItem icon="check"     label="Completed"         id="completed" />
        </div>
        <div className="sidebar-footer">
          <button className="sidebar-nav-item" style={{ color: 'rgba(79,195,247,.7)', marginBottom: '.25rem' }} onClick={loadAll}>
            <Icon name="refresh" size={15} /> Refresh Data
          </button>
          <button className="sidebar-nav-item" onClick={onLogout} style={{ color: '#ef4444' }}>
            <Icon name="logout" size={17} /> Logout
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className="main-content">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.8rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.5rem', color: 'var(--aqua-deep)' }}>
              {tab === 'dashboard' ? '📊 Dashboard' : tab === 'requests' ? '📋 Service Requests' : tab === 'technicians' ? '👨‍🔧 Technicians' : tab === 'amc' ? '🛡️ AMC Plans' : tab === 'customers' ? '👥 Customers' : '✅ Completed Services'}
            </h2>
            <div style={{ fontSize: '.85rem', color: 'var(--gray-400)' }}>Darshan Enterprises — Ahmedabad · Powered by Supabase</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
            <div className="avatar">A</div>
            <div>
              <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '.9rem' }}>Admin</div>
              <div style={{ fontSize: '.75rem', color: 'var(--gray-400)' }}>Super Admin</div>
            </div>
          </div>
        </div>

        {/* DASHBOARD */}
        {tab === 'dashboard' && (
          <div className="anim-fade-up">
            <div className="grid-4" style={{ marginBottom: '2rem' }}>
              {[
                { icon: '⏳', label: 'Pending',   val: loading.req ? '…' : pending,   bg: '#fef3c7', color: '#92400e' },
                { icon: '🔧', label: 'Assigned',  val: loading.req ? '…' : assigned,  bg: 'var(--aqua-pale)', color: 'var(--aqua-mid)' },
                { icon: '✅', label: 'Completed', val: loading.req ? '…' : completed, bg: '#d1fae5', color: '#065f46' },
                { icon: '💰', label: 'Revenue',   val: loading.req ? '…' : `₹${revenue.toLocaleString()}`, bg: '#e0e7ff', color: '#3730a3' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-icon" style={{ background: s.bg }}><span style={{ fontSize: '1.4rem' }}>{s.icon}</span></div>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, fontFamily: 'Outfit', color: s.color, lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: '.8rem', color: 'var(--gray-400)', marginTop: '.2rem' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid-2" style={{ gap: '1.5rem' }}>
              <div className="card">
                <div className="card-header"><span style={{ fontFamily: 'Outfit', fontWeight: 700 }}>Recent Requests</span></div>
                <div className="card-body" style={{ padding: '1rem' }}>
                  {loading.req
                    ? <div style={{ textAlign: 'center', padding: '1.5rem' }}><Spinner /></div>
                    : requests.slice(0, 5).map(r => (
                      <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '.65rem .5rem', borderBottom: '1px solid var(--gray-100)' }}>
                        <div className="avatar" style={{ width: 32, height: 32, fontSize: '.75rem' }}>{r.name[0]}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: '.88rem' }}>{r.name}</div>
                          <div style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>{r.brand} • {r.date}</div>
                        </div>
                        <StatusBadge status={r.status} />
                      </div>
                    ))
                  }
                </div>
              </div>
              <div className="card">
                <div className="card-header"><span style={{ fontFamily: 'Outfit', fontWeight: 700 }}>Technician Status</span></div>
                <div className="card-body" style={{ padding: '1rem' }}>
                  {loading.tech
                    ? <div style={{ textAlign: 'center', padding: '1.5rem' }}><Spinner /></div>
                    : technicians.map(t => (
                      <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '.65rem .5rem', borderBottom: '1px solid var(--gray-100)' }}>
                        <div className="avatar" style={{ width: 32, height: 32, fontSize: '.75rem' }}>{t.name[0]}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: '.88rem' }}>{t.name}</div>
                          <div style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>{t.area}</div>
                        </div>
                        <div style={{ fontSize: '.75rem' }}>
                          {requests.filter(r => r.technician === t.name && r.status === 'assigned').length} jobs
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        )}

        {/* REQUESTS */}
        {tab === 'requests' && (
          <div className="card anim-fade-up">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>#</th><th>Customer</th><th>Phone</th><th>Brand</th><th>Problem</th><th>Date</th><th>Status</th><th>Technician</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {loading.req
                    ? <LoadingRow cols={9} />
                    : requests.filter(r => r.status !== 'completed').map((r, i) => (
                      <tr key={r.id}>
                        <td style={{ color: 'var(--gray-400)', fontSize: '.8rem' }}>{i + 1}</td>
                        <td><div style={{ fontWeight: 600 }}>{r.name}</div><div style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>{String(r.address).slice(0, 28)}…</div></td>
                        <td>{r.phone}</td>
                        <td><span className="badge badge-blue">{r.brand}</span></td>
                        <td style={{ maxWidth: 150, fontSize: '.88rem' }}>{r.problem}</td>
                        <td style={{ fontSize: '.85rem' }}>{r.date}</td>
                        <td><StatusBadge status={r.status} /></td>
                        <td style={{ fontSize: '.85rem' }}>{r.technician || <span style={{ color: 'var(--gray-400)' }}>—</span>}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '.4rem' }}>
                            <button className="btn btn-primary btn-sm" onClick={() => { setAssignModal(r); setSelectedTech(r.technician || ''); }}>
                              <Icon name="tool" size={13} /> {r.status === 'assigned' ? 'Reassign' : 'Assign'}
                            </button>
                            <button className="btn btn-ghost btn-sm" onClick={() => handleDeleteReq(r.id)}>
                              <Icon name="trash" size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  }
                  {!loading.req && requests.filter(r => r.status !== 'completed').length === 0 && (
                    <tr><td colSpan={9}><div className="empty-state"><div className="es-icon">📋</div>No pending requests</div></td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TECHNICIANS */}
        {tab === 'technicians' && (
          <div className="anim-fade-up">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button className="btn btn-primary" onClick={() => setAddTechModal(true)}>
                <Icon name="plus" size={16} /> Add Technician
              </button>
            </div>
            {loading.tech
              ? <div style={{ textAlign: 'center', padding: '3rem' }}><Spinner size={36} /></div>
              : <div className="grid-3" style={{ gap: '1.2rem' }}>
                {technicians.map(t => (
                  <div key={t.id} className="card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <div className="avatar" style={{ width: 48, height: 48, fontSize: '1.1rem' }}>{t.name[0]}</div>
                      <div>
                        <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1rem' }}>{t.name}</div>
                        <StatusBadge status={t.status} />
                      </div>
                    </div>
                    <div style={{ fontSize: '.85rem', color: 'var(--gray-600)', display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '.5rem' }}><Icon name="phone" size={14} color="var(--gray-400)" />{t.phone}</div>
                      <div style={{ display: 'flex', gap: '.5rem' }}><Icon name="map" size={14} color="var(--gray-400)" />{t.area}</div>
                      <div style={{ display: 'flex', gap: '.5rem' }}><Icon name="clipboard" size={14} color="var(--gray-400)" />
                        {requests.filter(r => r.technician === t.name && r.status === 'assigned').length} active jobs
                      </div>
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleToggleTech(t)}>
                      {t.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                ))}
              </div>
            }
          </div>
        )}

        {/* AMC PLANS */}
        {tab === 'amc' && (
          <div className="anim-fade-up">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button className="btn btn-primary" onClick={() => { setEditPlan({ name: '', price: '', duration: '1 Year', services: 2, parts: '', description: '', featured: false }); setPlanModal(true); }}>
                <Icon name="plus" size={16} /> Add Plan
              </button>
            </div>
            {loading.amc
              ? <div style={{ textAlign: 'center', padding: '3rem' }}><Spinner size={36} /></div>
              : <div className="grid-3" style={{ gap: '1.2rem' }}>
                {amcPlans.map(plan => (
                  <div key={plan.id} className="card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.75rem' }}>
                      <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.1rem', color: 'var(--aqua-deep)' }}>{plan.name}</div>
                      {plan.featured && <span className="badge badge-teal">Popular</span>}
                    </div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, fontFamily: 'Outfit', color: 'var(--aqua-mid)', marginBottom: '1rem' }}>₹{Number(plan.price).toLocaleString()}</div>
                    <div style={{ fontSize: '.85rem', color: 'var(--gray-600)', marginBottom: '1.2rem' }}>
                      <div>📅 {plan.services} services/year</div>
                      <div>🔧 {plan.parts}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '.5rem' }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => { setEditPlan(plan); setPlanModal(true); }}>
                        <Icon name="edit" size={13} /> Edit
                      </button>
                      <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#991b1b' }} onClick={() => handleDeletePlan(plan.id)}>
                        <Icon name="trash" size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        )}

        {/* CUSTOMERS */}
        {tab === 'customers' && (
          <div className="card anim-fade-up">
            <div className="table-wrap">
              <table>
                <thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Address</th><th>RO Brand</th><th>Services</th></tr></thead>
                <tbody>
                  {loading.req
                    ? <LoadingRow cols={6} />
                    : [...new Map(requests.map(r => [r.phone, r])).values()].map((r, i) => (
                      <tr key={r.id}>
                        <td style={{ color: 'var(--gray-400)' }}>{i + 1}</td>
                        <td><div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}><div className="avatar" style={{ width: 30, height: 30, fontSize: '.75rem' }}>{r.name[0]}</div><span style={{ fontWeight: 600 }}>{r.name}</span></div></td>
                        <td>{r.phone}</td>
                        <td style={{ fontSize: '.85rem', color: 'var(--gray-600)' }}>{r.address}</td>
                        <td><span className="badge badge-blue">{r.brand}</span></td>
                        <td>{requests.filter(sr => sr.phone === r.phone).length}</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* COMPLETED */}
        {tab === 'completed' && (
          <div className="card anim-fade-up">
            <div className="table-wrap">
              <table>
                <thead><tr><th>#</th><th>Customer</th><th>Brand</th><th>Technician</th><th>Parts</th><th>Amount</th><th>Date</th><th>Invoice</th></tr></thead>
                <tbody>
                  {loading.req
                    ? <LoadingRow cols={8} />
                    : requests.filter(r => r.status === 'completed').map((r, i) => (
                      <tr key={r.id}>
                        <td style={{ color: 'var(--gray-400)' }}>{i + 1}</td>
                        <td><div style={{ fontWeight: 600 }}>{r.name}</div><div style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>{r.phone}</div></td>
                        <td><span className="badge badge-blue">{r.brand}</span></td>
                        <td>{r.technician}</td>
                        <td style={{ fontSize: '.82rem' }}>{r.parts || '—'}</td>
                        <td style={{ fontWeight: 700, color: 'var(--success)' }}>₹{r.amount || 0}</td>
                        <td style={{ fontSize: '.85rem' }}>{r.completed_at}</td>
                        <td><button className="btn btn-ghost btn-sm" onClick={() => generateInvoice(r)}><Icon name="pdf" size={13} /> Invoice</button></td>
                      </tr>
                    ))
                  }
                  {!loading.req && requests.filter(r => r.status === 'completed').length === 0 && (
                    <tr><td colSpan={8}><div className="empty-state"><div className="es-icon">✅</div>No completed services yet</div></td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── ASSIGN MODAL ── */}
      {assignModal && (
        <div className="modal-overlay" onClick={() => setAssignModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 700 }}>Assign Technician</h3>
              <button className="close-btn" onClick={() => setAssignModal(null)}><Icon name="x" size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'var(--aqua-pale)', borderRadius: 12, padding: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ fontWeight: 600 }}>{assignModal.name}</div>
                <div style={{ fontSize: '.85rem', color: 'var(--gray-600)' }}>{assignModal.brand} • {assignModal.problem}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Select Technician</label>
                <select className="form-control" value={selectedTech} onChange={e => setSelectedTech(e.target.value)}>
                  <option value="">-- Choose --</option>
                  {technicians.filter(t => t.status === 'active').map(t => (
                    <option key={t.id} value={t.name}>{t.name} — {t.area}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setAssignModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAssign} disabled={saving}>
                {saving ? <Spinner size={16} color="white" /> : 'Assign'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── ADD TECH MODAL ── */}
      {addTechModal && (
        <div className="modal-overlay" onClick={() => setAddTechModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 700 }}>Add Technician</h3>
              <button className="close-btn" onClick={() => setAddTechModal(false)}><Icon name="x" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Name *</label><input className="form-control" value={newTech.name} onChange={e => setNewTech(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">Phone *</label><input className="form-control" value={newTech.phone} onChange={e => setNewTech(p => ({ ...p, phone: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">Service Area</label><input className="form-control" value={newTech.area} onChange={e => setNewTech(p => ({ ...p, area: e.target.value }))} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setAddTechModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddTech} disabled={saving}>
                {saving ? <Spinner size={16} color="white" /> : 'Add Technician'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PLAN MODAL ── */}
      {planModal && editPlan && (
        <div className="modal-overlay" onClick={() => setPlanModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 700 }}>{editPlan.id ? 'Edit Plan' : 'Add AMC Plan'}</h3>
              <button className="close-btn" onClick={() => setPlanModal(false)}><Icon name="x" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Plan Name *</label><input className="form-control" value={editPlan.name} onChange={e => setEditPlan(p => ({ ...p, name: e.target.value }))} /></div>
                <div className="form-group"><label className="form-label">Price (₹) *</label><input type="number" className="form-control" value={editPlan.price} onChange={e => setEditPlan(p => ({ ...p, price: +e.target.value }))} /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Services/Year</label><input type="number" className="form-control" value={editPlan.services} onChange={e => setEditPlan(p => ({ ...p, services: +e.target.value }))} /></div>
                <div className="form-group"><label className="form-label">Duration</label><input className="form-control" value={editPlan.duration} onChange={e => setEditPlan(p => ({ ...p, duration: e.target.value }))} /></div>
              </div>
              <div className="form-group"><label className="form-label">Parts Included</label><input className="form-control" value={editPlan.parts} onChange={e => setEditPlan(p => ({ ...p, parts: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">Description</label><input className="form-control" value={editPlan.description} onChange={e => setEditPlan(p => ({ ...p, description: e.target.value }))} /></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                <input type="checkbox" id="featured" checked={editPlan.featured} onChange={e => setEditPlan(p => ({ ...p, featured: e.target.checked }))} />
                <label htmlFor="featured" style={{ fontWeight: 600, fontSize: '.9rem' }}>Mark as Featured / Popular</label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setPlanModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSavePlan} disabled={saving}>
                {saving ? <Spinner size={16} color="white" /> : 'Save Plan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
//  TECHNICIAN PANEL
// ═══════════════════════════════════════════════════════
const TechnicianPanel = ({ onLogout, currentTech }) => {
  const [tab, setTab] = useState('jobs');
  const [allRequests, setAllRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateModal, setUpdateModal] = useState(null);
  const [form, setForm] = useState({ amount: '', parts: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const [confirmMsg, setConfirmMsg] = useState(null);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    const data = await window.DB.getRequests();
    setAllRequests(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadRequests();
    const sub = window.DB.subscribeRequests(loadRequests);
    return () => sub?.unsubscribe?.();
  }, [loadRequests]);

  const myJobs = allRequests.filter(r => r.technician === currentTech && r.status === 'assigned');
  const myDone = allRequests.filter(r => r.technician === currentTech && r.status === 'completed');

  const openUpdate = (r) => {
    setUpdateModal(r);
    setForm({ amount: r.amount || '', parts: r.parts || '', notes: r.notes || '' });
  };

  const handleComplete = async () => {
    if (!form.amount) { toast('Enter service amount', 'error'); return; }
    setSaving(true);
    const { data, error } = await window.DB.completeRequest(updateModal.id, form);
    setSaving(false);
    if (error) { toast('Failed to complete. Try again.', 'error'); return; }
    setAllRequests(p => p.map(r => r.id === updateModal.id ? data : r));
    setUpdateModal(null);
    setConfirmMsg(data);
    toast('Service marked complete! ✅', 'success');
  };

  const SideItem = ({ icon, label, id }) => (
    <button className={`sidebar-nav-item ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
      <Icon name={icon} size={17} />{label}
    </button>
  );

  return (
    <div style={{ display: 'flex' }}>
      <div className="sidebar">
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent-teal), #00a896)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="tool" size={18} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: 'Outfit', fontWeight: 800, color: 'white', fontSize: '.9rem', lineHeight: 1 }}>Technician</div>
              <div style={{ fontSize: '.68rem', color: 'rgba(255,255,255,.4)', lineHeight: 1.3 }}>{currentTech}</div>
            </div>
          </div>
        </div>
        <div className="sidebar-nav">
          <SideItem icon="clipboard" label="My Jobs"   id="jobs" />
          <SideItem icon="check"     label="Completed" id="done" />
        </div>
        <div className="sidebar-footer">
          <button className="sidebar-nav-item" style={{ color: 'rgba(79,195,247,.7)', marginBottom: '.25rem' }} onClick={loadRequests}>
            <Icon name="refresh" size={15} /> Refresh
          </button>
          <button className="sidebar-nav-item" onClick={onLogout} style={{ color: '#ef4444' }}>
            <Icon name="logout" size={17} /> Logout
          </button>
        </div>
      </div>

      <div className="main-content">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.8rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.5rem', color: 'var(--aqua-deep)' }}>
              {tab === 'jobs' ? '🔧 My Assigned Jobs' : '✅ Completed Jobs'}
            </h2>
            <div style={{ fontSize: '.85rem', color: 'var(--gray-400)' }}>Welcome back, {currentTech}!</div>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="stat-card" style={{ padding: '.8rem 1.2rem', minWidth: 'auto' }}>
              <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.3rem', color: 'var(--aqua-mid)' }}>{loading ? '…' : myJobs.length}</span>
              <span style={{ fontSize: '.8rem', color: 'var(--gray-400)', marginLeft: '.4rem' }}>Active</span>
            </div>
            <div className="stat-card" style={{ padding: '.8rem 1.2rem', minWidth: 'auto' }}>
              <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.3rem', color: 'var(--success)' }}>{loading ? '…' : myDone.length}</span>
              <span style={{ fontSize: '.8rem', color: 'var(--gray-400)', marginLeft: '.4rem' }}>Done</span>
            </div>
          </div>
        </div>

        {/* JOBS */}
        {tab === 'jobs' && (
          <div className="anim-fade-up">
            {loading
              ? <div style={{ textAlign: 'center', padding: '4rem' }}><Spinner size={40} /></div>
              : myJobs.length === 0
                ? <div className="card"><div className="empty-state"><div className="es-icon">🔧</div><div style={{ fontWeight: 600 }}>No jobs assigned yet</div><div style={{ fontSize: '.85rem' }}>Check back later or press Refresh</div></div></div>
                : <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {myJobs.map(r => (
                    <div key={r.id} className="card" style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.75rem' }}>
                            <div className="avatar">{r.name[0]}</div>
                            <div>
                              <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.05rem' }}>{r.name}</div>
                              <div style={{ fontSize: '.82rem', color: 'var(--gray-400)' }}>{r.phone}</div>
                            </div>
                            <StatusBadge status={r.status} />
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.6rem .75rem', fontSize: '.88rem', color: 'var(--gray-600)' }}>
                            <div><span style={{ fontWeight: 600, color: 'var(--gray-400)', fontSize: '.75rem' }}>BRAND</span><br />{r.brand}</div>
                            <div><span style={{ fontWeight: 600, color: 'var(--gray-400)', fontSize: '.75rem' }}>DATE</span><br />{r.date}</div>
                            <div style={{ gridColumn: '1/-1' }}><span style={{ fontWeight: 600, color: 'var(--gray-400)', fontSize: '.75rem' }}>PROBLEM</span><br />{r.problem}</div>
                            <div style={{ gridColumn: '1/-1' }}><span style={{ fontWeight: 600, color: 'var(--gray-400)', fontSize: '.75rem' }}>ADDRESS</span><br />{r.address}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                          <button className="btn btn-primary" onClick={() => openUpdate(r)}>
                            <Icon name="edit" size={15} /> Update Service
                          </button>
                          <a href={`tel:${r.phone}`} className="btn btn-ghost btn-sm" style={{ justifyContent: 'center' }}>
                            <Icon name="phone" size={14} /> Call Customer
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
            }
          </div>
        )}

        {/* DONE */}
        {tab === 'done' && (
          <div className="anim-fade-up">
            {loading
              ? <div style={{ textAlign: 'center', padding: '4rem' }}><Spinner size={40} /></div>
              : myDone.length === 0
                ? <div className="card"><div className="empty-state"><div className="es-icon">✅</div>No completed jobs yet</div></div>
                : <div className="card">
                  <div className="table-wrap">
                    <table>
                      <thead><tr><th>#</th><th>Customer</th><th>Brand</th><th>Parts</th><th>Amount</th><th>Date</th><th>Invoice</th></tr></thead>
                      <tbody>
                        {myDone.map((r, i) => (
                          <tr key={r.id}>
                            <td style={{ color: 'var(--gray-400)' }}>{i + 1}</td>
                            <td><div style={{ fontWeight: 600 }}>{r.name}</div><div style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>{r.phone}</div></td>
                            <td><span className="badge badge-blue">{r.brand}</span></td>
                            <td style={{ fontSize: '.82rem' }}>{r.parts || '—'}</td>
                            <td style={{ fontWeight: 700, color: 'var(--success)' }}>₹{r.amount}</td>
                            <td style={{ fontSize: '.85rem' }}>{r.completed_at}</td>
                            <td><button className="btn btn-ghost btn-sm" onClick={() => generateInvoice(r)}><Icon name="pdf" size={13} /> PDF</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
            }
          </div>
        )}
      </div>

      {/* UPDATE MODAL */}
      {updateModal && (
        <div className="modal-overlay" onClick={() => setUpdateModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 700 }}>Update Service</h3>
              <button className="close-btn" onClick={() => setUpdateModal(null)}><Icon name="x" size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'var(--aqua-pale)', borderRadius: 12, padding: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ fontWeight: 700 }}>{updateModal.name}</div>
                <div style={{ fontSize: '.85rem', color: 'var(--gray-600)' }}>{updateModal.brand} • {updateModal.problem}</div>
                <div style={{ fontSize: '.82rem', color: 'var(--gray-500)', marginTop: '.3rem' }}>{updateModal.address}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Parts Changed</label>
                <input className="form-control" placeholder="e.g., Sediment filter, Carbon filter" value={form.parts} onChange={e => setForm(p => ({ ...p, parts: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Service Amount (₹) *</label>
                <input type="number" className="form-control" placeholder="Enter amount" value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Technician Notes</label>
                <textarea className="form-control" placeholder="Any observations or notes..." value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setUpdateModal(null)}>Cancel</button>
              <button className="btn btn-teal" onClick={handleComplete} disabled={saving}>
                {saving ? <><Spinner size={16} color="white" /> Saving…</> : <><Icon name="check" size={16} /> Mark Complete</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPLETION CONFIRM */}
      {confirmMsg && (
        <div className="modal-overlay" onClick={() => setConfirmMsg(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 460 }}>
            <div className="modal-body" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.4rem', color: 'var(--aqua-deep)', marginBottom: '.5rem' }}>Service Completed!</h3>
              <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Service for <strong>{confirmMsg.name}</strong> has been marked complete.<br />
                Amount collected: <strong>₹{confirmMsg.amount}</strong>
              </p>
              <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => generateInvoice(confirmMsg)}>
                  <Icon name="pdf" size={15} /> Download Invoice
                </button>
                <a href={`https://wa.me/91${confirmMsg.phone}?text=${buildWhatsAppMsg(confirmMsg)}`} target="_blank" className="btn btn-teal">
                  <Icon name="whatsapp" size={15} /> Send WhatsApp
                </a>
                <button className="btn btn-ghost" onClick={() => setConfirmMsg(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
//  LOGIN PAGE
// ═══════════════════════════════════════════════════════
const LoginPage = ({ onLogin, mode, technicians }) => {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [techName, setTechName] = useState('');

  const handleLogin = () => {
    if (mode === 'admin') {
      if (creds.username === 'admin' && creds.password === 'admin123') { onLogin(); }
      else toast('Invalid credentials', 'error');
    } else {
      if (!techName) { toast('Select your name', 'error'); return; }
      onLogin(techName);
    }
  };

  return (
    <div className="login-page">
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {[120, 200, 80, 160].map((s, i) => (
          <div key={i} className="water-drop" style={{ width: s, height: s, top: `${[10,55,25,75][i]}%`, left: `${[5,80,65,15][i]}%`, animationDelay: `${i * .7}s` }} />
        ))}
      </div>
      <div className="login-card" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, var(--aqua-bright), var(--accent-teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '1.8rem', boxShadow: '0 8px 24px rgba(26,143,227,.35)' }}>
            {mode === 'admin' ? '🛡️' : '🔧'}
          </div>
          <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.5rem', color: 'var(--aqua-deep)' }}>
            {mode === 'admin' ? 'Admin Login' : 'Technician Login'}
          </h2>
          <p style={{ color: 'var(--gray-400)', fontSize: '.9rem', marginTop: '.25rem' }}>Darshan Enterprises</p>
        </div>
        {mode === 'admin' ? (
          <>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input className="form-control" value={creds.username} onChange={e => setCreds(p => ({ ...p, username: e.target.value }))} placeholder="admin" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={creds.password} onChange={e => setCreds(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            </div>
          </>
        ) : (
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <select className="form-control" value={techName} onChange={e => setTechName(e.target.value)}>
              <option value="">-- Select Name --</option>
              {technicians.filter(t => t.status === 'active').map(t => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </div>
        )}
        <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '.5rem' }} onClick={handleLogin}>
          <Icon name="arrow" size={18} /> Login
        </button>
        {mode === 'admin' && (
          <div style={{ marginTop: '1rem', padding: '.75rem', background: 'var(--aqua-pale)', borderRadius: 10, fontSize: '.8rem', color: 'var(--aqua-mid)', textAlign: 'center' }}>
            Demo: <strong>admin</strong> / <strong>admin123</strong>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
//  APP ROOT
// ═══════════════════════════════════════════════════════
const App = () => {
  const [panel, setPanel]     = useState('client');
  const [currentTech, setCurrentTech] = useState('');

  // AMC plans for client site — loaded once at root
  const [amcPlans,  setAmcPlans]  = useState([]);
  const [amcLoading, setAmcLoading] = useState(true);
  // Technician list for tech login dropdown
  const [techs, setTechs] = useState([]);

  useEffect(() => {
    window.DB.getAmcPlans().then(d => { setAmcPlans(d); setAmcLoading(false); });
    window.DB.getTechnicians().then(setTechs);
  }, []);

  return (
    <>
      {panel === 'client' && (
        <ClientSite
          onSwitchPanel={() => setPanel('adminLogin')}
          amcPlans={amcPlans}
          amcLoading={amcLoading}
        />
      )}
      {panel === 'adminLogin' && (
        <LoginPage mode="admin" onLogin={() => setPanel('admin')} technicians={techs} />
      )}
      {panel === 'admin' && (
        <AdminPanel onLogout={() => setPanel('client')} />
      )}
      {panel === 'techLogin' && (
        <LoginPage mode="tech" onLogin={(name) => { setCurrentTech(name); setPanel('tech'); }} technicians={techs} />
      )}
      {panel === 'tech' && (
        <TechnicianPanel onLogout={() => setPanel('client')} currentTech={currentTech} />
      )}

      {/* Tech Portal quick-link shown in admin */}
      {panel === 'admin' && (
        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 200 }}>
          <button className="btn btn-teal" onClick={() => setPanel('techLogin')}>
            <Icon name="tool" size={15} /> Tech Portal
          </button>
        </div>
      )}

      <Toast />
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
