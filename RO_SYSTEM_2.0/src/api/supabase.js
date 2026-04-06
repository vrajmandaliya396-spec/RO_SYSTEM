// Supabase API Factory utilizing Hardcoded Environment Variables
export function makeApi(token) {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("your-project")) {
    console.error("Missing valid Supabase URL or Key in .env file!");
    return null; // Will prevent app from crashing but API won't work
  }

  const base = `${url}/rest/v1`;
  const authBase = `${url}/auth/v1`;
  const bearer = token || key;
  
  const H = (extra = {}) => ({
    "apikey": key,
    "Authorization": `Bearer ${bearer}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation",
    ...extra,
  });

  const go = async (endpoint, opts = {}) => {
    const r = await fetch(endpoint, { headers: H(), ...opts });
    if (!r.ok) {
      const t = await r.text();
      try {
        let j = JSON.parse(t);
        if (Array.isArray(j)) j = j[0]; // PostgREST sometimes returns arrays
        
        if (j.code === "42501") {
          throw new Error("System configuration error. Registration is currently restricted by the administrator.");
        }
        
        throw new Error(j.msg || j.message || j.error_description || t);
      } catch (e) {
        throw new Error(e.message === "Unexpected token" ? t : e.message);
      }
    }
    return r.status === 204 ? null : r.json();
  };

  return {
    get: (t, q = "select=*&order=id.desc") => go(`${base}/${t}?${q}`),
    post: (t, b) => go(`${base}/${t}`, { method: "POST", body: JSON.stringify(b) }).then(d => Array.isArray(d) ? d[0] : d),
    patch: (t, id, b) => go(`${base}/${t}?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(b) }).then(d => Array.isArray(d) ? d[0] : d),
    del: (t, id) => fetch(`${base}/${t}?id=eq.${id}`, { method: "DELETE", headers: H({ Prefer: "" }) }),
    signUp: (email, pw, meta = {}) => go(`${authBase}/signup`, { method: "POST", body: JSON.stringify({ email, password: pw, data: meta }) }),
    signIn: (email, pw) => go(`${authBase}/token?grant_type=password`, { method: "POST", body: JSON.stringify({ email, password: pw }) }),
    getUser: () => go(`${authBase}/user`, { headers: H({ Authorization: `Bearer ${token}` }) }),
  };
}
