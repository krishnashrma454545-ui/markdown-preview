' use client';

import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T(value: T | ((prev: T)) => void]
{
  const [storage, setStored] = useState<T>(initialValue);
  const [isHydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) {
        const parsed = JSON.parse(raw) as T;
        setStored(parsed);
      }
    } catch {

    }
    setHydrated(true);
  }, [key]);

  const setValue = useCallback(
    (value)
  )
}
