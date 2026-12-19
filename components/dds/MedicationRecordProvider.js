"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEY } from "@/lib/medication";

const MedicationRecordContext = createContext(null);

export function MedicationRecordProvider({ children }) {
  const [records, setRecords] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setRecords(parsed);
        }
      } catch {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // Keep the app usable when browser storage is unavailable.
        }
      } finally {
        setReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Records remain available for the current session if storage is blocked.
    }
  }, [records, ready]);

  const saveRecord = useCallback((record) => {
    setRecords((current) => current.some((item) => item.id === record.id)
      ? current.map((item) => item.id === record.id ? record : item)
      : [record, ...current]);
  }, []);

  const deleteRecord = useCallback((id) => {
    setRecords((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(() => ({ records, ready, saveRecord, deleteRecord }), [records, ready, saveRecord, deleteRecord]);

  return <MedicationRecordContext.Provider value={value}>{children}</MedicationRecordContext.Provider>;
}

export function useMedicationRecords() {
  const context = useContext(MedicationRecordContext);
  if (!context) throw new Error("useMedicationRecords must be used inside MedicationRecordProvider");
  return context;
}
