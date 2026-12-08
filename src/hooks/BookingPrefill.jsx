import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/**
 * Lets any CTA (location cards, the quiz result, the region picker) pre-select
 * the booking form's "mode" or "level", like data-mode in the prototype.
 */
const BookingPrefillContext = createContext(null);

export function BookingPrefillProvider({ children }) {
  const [prefill, setPrefillState] = useState({ mode: null, level: null, stamp: 0 });
  const setPrefill = useCallback(
    (next) => setPrefillState((prev) => ({ ...prev, ...next, stamp: prev.stamp + 1 })),
    [],
  );
  const value = useMemo(() => ({ prefill, setPrefill }), [prefill, setPrefill]);
  return <BookingPrefillContext.Provider value={value}>{children}</BookingPrefillContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookingPrefill() {
  const ctx = useContext(BookingPrefillContext);
  if (!ctx) throw new Error('useBookingPrefill must be used inside BookingPrefillProvider');
  return ctx;
}
