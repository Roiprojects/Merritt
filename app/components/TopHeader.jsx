'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function TopHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleSync = (e) => {
      if (typeof e.detail?.open === 'boolean') {
        setMenuOpen(e.detail.open);
      }
    };
    window.addEventListener('merritt-menu-sync', handleSync);
    return () => window.removeEventListener('merritt-menu-sync', handleSync);
  }, []);

  const handleMenuClick = () => {
    const nextState = !menuOpen;
    setMenuOpen(nextState);

    window.dispatchEvent(
      new CustomEvent('merritt-menu-toggle', { detail: { open: nextState } })
    );

    const leftNav = document.querySelector('.left-vertical-navbar');
    if (leftNav) {
      const rect = leftNav.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.6) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (pathname !== '/') {
      window.location.href = '/?menu=open';
    }
  };

  return (
    <header className="top-header">
      <div className="brand-logos">
        <Link href="/" aria-label="Merritt Innovative Engineering">
          <img
            src="/assets/image4.png?v=2"
            alt="Merritt Innovative Engineering"
            className="logo-merritt"
          />
        </Link>
      </div>

      <div className="top-nav-right">
        <nav className="top-nav-links" aria-label="Primary Top Navigation">
          <Link href="/#leadership">Leadership</Link>
          <Link href="/#who-we-are">Trailblazers</Link>
          <Link
            href="/contact"
            className={pathname === '/contact' ? 'active' : ''}
          >
            Connect
          </Link>
          <Link
            href="/careers"
            className={pathname === '/careers' ? 'active' : ''}
          >
            Careers
          </Link>
        </nav>
        <button
          type="button"
          className={`menu-bars-icon ${menuOpen ? 'open' : ''}`}
          title={menuOpen ? 'Close Menu' : 'Open Menu'}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          onClick={handleMenuClick}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
