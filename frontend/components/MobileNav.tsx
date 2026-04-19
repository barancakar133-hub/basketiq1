'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-menu-btn"
        aria-label="Menüyü aç"
        onClick={() => setOpen((v) => !v)}
      >
        ☰
      </button>
      <div className={`mobile-sheet ${open ? 'open' : ''}`}>
        <nav>
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/bulletin" onClick={() => setOpen(false)}>Bülten</Link>
          <Link href="/matches" onClick={() => setOpen(false)}>Matches</Link>
          <Link href="/value-bets" onClick={() => setOpen(false)}>Value Bets</Link>
          <Link href="/odds-movement" onClick={() => setOpen(false)}>Odds Movement</Link>
        </nav>
      </div>
    </>
  );
}
