import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// Single-row-open enforcement: stores close function for the active row and calls it when another opens.

type CoordinationContext = {
  activeRowId: string | null;
  register: (id: string, closeFn: CloseFn) => void;
  unregister: (id: string) => void;
  setActiveRow: (id: string | null) => void;
  closeActiveRow: () => void;
};

const Context = createContext<CoordinationContext | undefined>(undefined);

export const SwipeCoordinationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRowId, setActiveRowId] = useState<string | null>(null);
  const activeRowIdRef = useRef<string | null>(null);
  const registryRef = useRef<Map<string, CloseFn>>(new Map());

  // Mirror state to ref so callbacks always have the current value
  useEffect(() => {
    activeRowIdRef.current = activeRowId;
  }, [activeRowId]);

  const register = useCallback((id: string, closeFn: CloseFn) => {
    registryRef.current.set(id, closeFn);
  }, []);

  const unregister = useCallback((id: string) => {
    registryRef.current.delete(id);
    // if the unregistered row was active, clear active
    setActiveRowId((prev) => (prev === id ? null : prev));
  }, []);

  const closeActiveRow = useCallback(() => {
    if (!activeRowIdRef.current) return;
    activeRowIdRef.current = null;
    setActiveRowId(null);
  }, []);

  const setActiveRow = useCallback((id: string | null) => {
    if (id === activeRowIdRef.current) return;
    activeRowIdRef.current = id;
    setActiveRowId(id);
  }, []);

  return (
    <Context.Provider value={{ activeRowId, register, unregister, setActiveRow, closeActiveRow }}>
      {children}
    </Context.Provider>
  );
};

export function useSwipeCoordination() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error('useSwipeCoordination must be used within SwipeCoordinationProvider');
  return ctx;
}

export default useSwipeCoordination;
