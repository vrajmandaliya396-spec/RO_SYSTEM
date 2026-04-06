export function exportCSV(rows, name) {
  if (!rows?.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [
    keys.join(","),
    ...rows.map(r => keys.map(k => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(","))
  ].join("\n");
  
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })),
    download: `${name}_${new Date().toISOString().slice(0, 10)}.csv`,
  });
  
  a.click();
  URL.revokeObjectURL(a.href);
}

export function wa(phone, msg) {
  const n = String(phone).replace(/\D/g, "");
  window.open(`https://wa.me/${n.startsWith("91") ? n : "91" + n}?text=${encodeURIComponent(msg)}`, "_blank");
}

export function waMsgCustomer(req, bizName, bizPhone) {
  return `Hi ${req.name}! 👋\n\nYour RO service request *#${req.id}* is confirmed.\n\n` +
    `🔧 *Technician:* ${req.technician}\n📞 *Contact:* ${req.technician_phone}\n📅 *Date:* ${req.date}\n\n` +
    `For queries call ${bizPhone}\n— ${bizName}`;
}

export function waMsgTech(req, bizName) {
  return `Hi ${req.technician}! 👋\n\nNew job assigned to you.\n\n` +
    `👤 *Customer:* ${req.name}\n📞 *Phone:* ${req.phone}\n📍 *Address:* ${req.address}\n` +
    `🔧 *Brand:* ${req.brand}\n⚠️ *Problem:* ${req.problem}\n📅 *Date:* ${req.date}\n\n— ${bizName} Admin`;
}

export function printInv(req, bizName = "Darshan Enterprises", bizPhone = "9825275347") {
  const w = window.open("", "_blank");
  const parts = (req.parts || "").split(",").filter(Boolean);
  
  w.document.write(`<!DOCTYPE html><html><head><title>Invoice #${req.id}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#f0f9ff;padding:40px}
.c{background:#fff;border-radius:16px;padding:40px;max-width:720px;margin:0 auto;box-shadow:0 4px 24px rgba(0,0,0,.08)}
.hd{background:linear-gradient(135deg,#0369a1,#06b6d4);border-radius:12px;padding:28px;color:#fff;margin-bottom:24px}
.hn{font-size:20px;font-weight:800}.ht{opacity:.8;font-size:12px;margin-top:3px}
.hm{display:flex;justify-content:space-between;font-size:12px;margin-top:10px;opacity:.8}
h3{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#0891b2;margin:16px 0 7px}
.rw{display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid #f1f5f9}
.lb{color:#64748b}.vl{font-weight:600}
.pts{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.pt{background:#e0f2fe;color:#0369a1;border-radius:20px;padding:3px 10px;font-size:12px}
.tot{background:linear-gradient(135deg,#e0f2fe,#bae6fd);border-radius:12px;padding:18px 24px;text-align:right;margin-top:22px}
.ta{font-size:28px;font-weight:900;color:#0369a1}
.ft{text-align:center;font-size:11px;color:#94a3b8;margin-top:22px}
.btn{display:block;margin:16px auto 0;background:#0ea5e9;color:#fff;border:none;border-radius:8px;padding:10px 24px;font-size:14px;font-weight:600;cursor:pointer}
@media print{.btn{display:none}}</style></head><body>
<div class="c">
<div class="hd"><div class="hn">💧 ${bizName}</div><div class="ht">RO Water Purifier Service</div>
<div class="hm"><span>📞 ${bizPhone}</span><span>INV-${String(req.id).padStart(4, "0")}</span></div></div>
<h3>Customer</h3>
<div class="rw"><span class="lb">Name</span><span class="vl">${req.name}</span></div>
<div class="rw"><span class="lb">Phone</span><span class="vl">${req.phone}</span></div>
<div class="rw"><span class="lb">Address</span><span class="vl">${req.address}</span></div>
<div class="rw"><span class="lb">RO Brand</span><span class="vl">${req.brand}</span></div>
<h3>Service</h3>
<div class="rw"><span class="lb">Problem</span><span class="vl">${req.problem}</span></div>
<div class="rw"><span class="lb">Technician</span><span class="vl">${req.technician || "N/A"}</span></div>
<div class="rw"><span class="lb">Date</span><span class="vl">${req.completed_at || req.date || ""}</span></div>
${req.notes ? `<div class="rw"><span class="lb">Notes</span><span class="vl">${req.notes}</span></div>` : ""}
${parts.length ? `<h3>Parts Replaced</h3><div class="pts">${parts.map(p => `<span class="pt">🔩 ${p.trim()}</span>`).join("")}</div>` : ""}
<div class="tot"><div style="font-size:11px;color:#0369a1;margin-bottom:3px">Total Amount</div>
<div class="ta">₹${Number(req.amount || 0).toLocaleString("en-IN")}</div></div>
<div class="ft">Thank you for choosing ${bizName}! · 📞 ${bizPhone}</div>
<button class="btn" onclick="window.print()">🖨️ Print Invoice</button>
</div></body></html>`);
  
  w.document.close();
}
