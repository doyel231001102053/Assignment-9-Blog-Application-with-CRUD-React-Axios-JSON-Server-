import { createContext, useContext, useState, useCallback } from 'react';
const Ctx = createContext(() => {});
export const useToast = () => useContext(Ctx);
export function ToastProvider({ children }) {
  const [t, setT] = useState(null);
  const show = useCallback((msg, type = 'success') => { setT({ msg, type }); setTimeout(() => setT(null), 3500); }, []);
  return <Ctx.Provider value={show}>{children}{t && <div className={`toast ${t.type}`} role="status">{t.msg}</div>}</Ctx.Provider>;
}
