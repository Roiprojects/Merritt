'use client';

import { useEffect } from 'react';

export default function ViewportScaler() {
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w >= 1024) {
        // Keep typography crisp & readable across all laptops/desktops (never tiny or oversized)
        const textRatio = Math.min(w / 1440, h / 840);
        const vpScale = Math.min(Math.max(textRatio, 0.94), 1.05);

        // Scale vertical spacing & padding smoothly to fit any display height
        const spaceScale = Math.min(Math.max(h / 860, 0.68), 1.08);

        document.documentElement.style.setProperty(
          '--vp-scale',
          vpScale.toFixed(4)
        );
        document.documentElement.style.setProperty(
          '--space-scale',
          spaceScale.toFixed(4)
        );
      } else {
        document.documentElement.style.setProperty('--vp-scale', '1');
        document.documentElement.style.setProperty('--space-scale', '1');
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return null;
}
