import { useState, useCallback } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: () => T
): [T, (value: T | ((prev: T) => T)) => void, string | null] {
  const [error, setError] = useState<string | null>(null);

  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item) as T;
      }
      const fallback = initialValue();
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    } catch {
      return initialValue();
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue));
          setError(null);
        } catch {
          setError('Unable to save changes to browser storage.');
        }
        return nextValue;
      });
    },
    [key]
  );

  return [storedValue, setValue, error];
}
