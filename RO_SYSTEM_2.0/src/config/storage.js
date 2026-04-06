// Just stores the business info or session info now since keys are in .env
export const CFG_KEY = "de_saas_biz";

export const loadCfg = () => {
  try {
    return JSON.parse(localStorage.getItem(CFG_KEY) || "null") || {};
  } catch {
    return {};
  }
};

export const saveCfg = (c) => {
  if (!c) {
    localStorage.removeItem(CFG_KEY);
  } else {
    localStorage.setItem(CFG_KEY, JSON.stringify(c));
  }
};
