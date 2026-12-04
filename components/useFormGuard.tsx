'use client';

import { useEffect, useRef } from 'react';

// Protezione anti-spam lato client per i form che inviano a /api/contact:
// - honeypot: campo invisibile che gli umani non compilano, i bot sì
// - timestamp: momento in cui il form è stato mostrato (i bot inviano in pochi ms)
export function useFormGuard() {
  const startedAt = useRef<number>(0);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const honeypot = (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}
    >
      <label>
        Sito web
        <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );

  const guard = () => ({
    website: honeypotRef.current?.value ?? '',
    t: startedAt.current,
  });

  return { honeypot, guard };
}
