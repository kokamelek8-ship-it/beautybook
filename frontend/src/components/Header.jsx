import { useState } from 'react';
import logo from '../assets/logo-light.svg';

export default function Header({ text }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__logo" href="#main" aria-label={text.homeLabel}>
          <img src={logo} alt="" width="180" height="48" />
        </a>
        <button
          className="header__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="main-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? text.closeLabel : text.menuLabel}
        </button>
        <nav
          id="main-menu"
          className={isOpen ? 'header__nav header__nav--open' : 'header__nav'}
          aria-label={text.navLabel}
        >
          {text.links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
