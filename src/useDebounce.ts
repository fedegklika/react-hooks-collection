import { useState, useEffect } from "react";

/**
 * Debounce a fast-changing value.
 * Returns the value only after it has stopped changing for `delay` ms.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
