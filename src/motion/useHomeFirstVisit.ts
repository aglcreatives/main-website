import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'agl-home-first-entrance-v1';

export function useHomeFirstVisit() {
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem(STORAGE_KEY);
  });

  const markHomeEntranceComplete = useCallback(() => {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
    setIsFirstVisit(false);
  }, []);

  useEffect(() => {
    if (!isFirstVisit) return;
    const timer = window.setTimeout(markHomeEntranceComplete, 2500);
    return () => window.clearTimeout(timer);
  }, [isFirstVisit, markHomeEntranceComplete]);

  return { isFirstVisit, markHomeEntranceComplete };
}