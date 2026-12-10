'use client';

import { useEffect } from 'react';

export default function ViewportScaler() {
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const root = document.documentElement;

      if (w >= 1024) {
        // Header height scales gently between 72px (compact laptops) and 92px (large desktops)
        const headerH = Math.round(Math.min(Math.max(h * 0.095, 72), 92));
        const availH = Math.max(h - headerH, 480);

        // Reference design frame: 1440px wide x 760px content height per slide.
        // Never zoom above 1.0 on larger desktops so nothing becomes oversized;
        // scale down gently (min 0.78) on shorter laptop screens so every slide fits.
        const rawZoom = Math.min(w / 1440, availH / 760);
        const pageZoom = Math.min(Math.max(rawZoom, 0.78), 1.0);

        // Exact unzoomed section min-height so each slide fills 100% of the browser viewport
        const sectionMinH = Math.round(availH / pageZoom);

        root.style.setProperty('--header-h', `${headerH}px`);
        root.style.setProperty('--page-zoom', pageZoom.toFixed(4));
        root.style.setProperty('--section-min-h', `${sectionMinH}px`);
      } else {
        root.style.setProperty('--header-h', '76px');
        root.style.setProperty('--page-zoom', '1');
        root.style.setProperty('--section-min-h', 'auto');
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return null;
}
