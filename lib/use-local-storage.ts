' use client';

import { useCallback, useState, useSyncExternalStore } from 'react';

export function useHydratedState<T>(fallback: T, read: () => T) {
  const hydrated = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [value, setValue] = useState(() => typeof window === 'undefined' ? fallback : read());
  return [hydrated ? value : fallback, setValue, hydrated] as const;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
):  [T, (value: T | ((prev: T) => T)) => void]
{
  const [stored, setStored, isHydrated] = useHydratedState(initialValue, () => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) {
        const parsed = JSON.parse(raw) as T;
        return parsed;
      }
    } catch {

    }
    return initialValue;
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      if (!isHydrated) return;
      const next = value instanceof Function ? value(stored) : value;
      setStored(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {

      }
    },
    [key, stored, isHydrated]
  );

  return [stored, setValue];
}
