import { useSyncExternalStore } from 'react';

const subscribe = (notify: () => void) => {
  document.addEventListener('visibilitychange', notify);
  return () => document.removeEventListener('visibilitychange', notify);
};

/** False while the browser tab is in the background. */
export const usePageVisible = () => useSyncExternalStore(subscribe, () => !document.hidden);
