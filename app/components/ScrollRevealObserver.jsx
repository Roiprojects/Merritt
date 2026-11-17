'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const topHeader = document.querySelector('.top-header');
    const onScroll = () => {
      if (!topHeader) return;
      if (window.scrollY > 12) {
        topHeader.classList.add('scrolled');
      } else {
        topHeader.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const revealElements = document.querySelectorAll('.reveal');
    let observer;
    if ('IntersectionObserver' in window && revealElements.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              entry.target.setAttribute('data-revealed', 'true');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -20px 0px',
        }
      );
      revealElements.forEach((el) => observer.observe(el));
    } else {
      revealElements.forEach((el) => {
        el.classList.add('visible');
        el.setAttribute('data-revealed', 'true');
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}
