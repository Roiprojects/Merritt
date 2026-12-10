'use client';

import { useEffect } from 'react';

export default function ViewportScaler() {
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w >= 1024) {
        const raw = Math.min(w / 1440, h / 840);
        const clamped = Math.min(Math.max(raw, 0.74), 1.16);
        document.documentElement.style.setProperty(
          '--vp-scale',
          clamped.toFixed(4)
        );
      } else {
        document.documentElement.style.setProperty('--vp-scale', '1');
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return null;
}
