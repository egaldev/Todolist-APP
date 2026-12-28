import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const stored = window.localStorage.getItem(key);
      if (stored === null) {
        return initialValue;
      }

      const parsed = JSON.parse(stored);
      if (Array.isArray(initialValue) && !Array.isArray(parsed)) {
        return initialValue;
      }

      return parsed;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan error kuota/storage penuh agar UI tetap responsif
    }
  }, [key, value]);

  return [value, setValue];
}