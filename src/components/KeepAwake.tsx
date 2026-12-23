'use client';

// Evita que la pantalla se apague mientras la página está a la vista.
import { useEffect } from 'react';

export default function KeepAwake() {
  useEffect(() => {
    if (!('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let mounted = true;

    const request = async () => {
      if (document.visibilityState !== 'visible' || (lock && !lock.released)) return;
      try {
        const next = await navigator.wakeLock.request('screen');
        if (mounted) lock = next;
        else await next.release();
      } catch {
        // Rechazado (por ejemplo, con ahorro de batería): la tarjeta funciona igual.
      }
    };

    request();
    document.addEventListener('visibilitychange', request);
    return () => {
      mounted = false;
      document.removeEventListener('visibilitychange', request);
      lock?.release().catch(() => {});
    };
  }, []);

  return null;
}
