import { Link } from 'react-router';

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header__row">
        <Link to="/" className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M4 4h24v18H14l-7 7v-7H4z" fill="currentColor" />
            <path d="M10 11v4M16 8v10M22 11v4" className="brand__wave" />
          </svg>
          Sound of Text
        </Link>
        <nav aria-label="Main">
          <Link to="/#about">About</Link>
          <Link to="/#contribute">Contribute</Link>
          <Link to="/#learn">Learn</Link>
          <Link to="/docs">API</Link>
        </nav>
      </div>
    </header>
  );
}
