import { useState, useCallback } from "react";

export function useToast() {
  const [t, setT] = useState(null);
  
  const toast = useCallback((msg, ms = 3200) => {
    setT(msg);
    setTimeout(() => setT(null), ms);
  }, []);
  
  return [t, toast];
}
