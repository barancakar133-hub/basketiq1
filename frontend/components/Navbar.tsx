import Link from 'next/link';
import MobileNav from './MobileNav';

export default function Navbar() {
  return (
    <header className="header">
      <div className="container nav">
        <Link className="logo" href="/">
          <span className="logo-mark">B</span>
          <span className="logo-text">
            <strong>BasketIQ</strong>
            <small>Analytics Platform</small>
          </span>
        </Link>

        <nav className="nav-links">
          <Link href="/#overview">Overview</Link>
          <Link href="/#features">Features</Link>
          <Link href="/matches">Matches</Link>
          <Link href="/value-bets">Value Bets</Link>
          <Link href="/odds-movement">Odds Movement</Link>
        </nav>

        <div className="nav-actions">
          <Link className="btn btn-ghost" href="/matches">
            Match Detail
          </Link>
          <Link className="btn btn-primary" href="/#dashboard">
            Live Demo
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
