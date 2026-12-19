import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { API_URL } from "./api/config";

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => localStorage.getItem("currency") || "USD");
  const [bcv, setBcv] = useState({ rate: null, loading: true, error: null });

  useEffect(() => {
    fetch(`${API_URL}/currency/bcv`)
      .then((response) => {
        if (!response.ok) throw new Error("Tasa BCV no disponible");
        return response.json();
      })
      .then((data) => setBcv({ rate: data.rate, loading: false, error: null }))
      .catch((error) => setBcv({ rate: null, loading: false, error: error.message }));
  }, []);

  const changeCurrency = (nextCurrency) => {
    setCurrency(nextCurrency);
    localStorage.setItem("currency", nextCurrency);
  };

  const formatPrice = (usdAmount) => {
    const amount = Number(usdAmount) || 0;
    if (currency === "VES" && bcv.rate) {
      return `Bs. ${(amount * bcv.rate).toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const value = useMemo(
    () => ({ currency, changeCurrency, formatPrice, bcv }),
    [currency, bcv]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency debe usarse dentro de CurrencyProvider");
  return context;
}
