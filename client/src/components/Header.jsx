import { useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'מי אנחנו' },
  { href: '#options', label: 'אפשרויות השקעה' },
  { href: '#tools', label: 'כלים' },
  { href: '#faq', label: 'שאלות נפוצות' },
  { href: '#contact', label: 'דברו איתי', btn: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" id="top">
      <nav className="nav container">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" className="logo-icon" />
          <span className="logo-text">
            ידידיה רזניק
            <br />
            <small>פתרונות פיננסיים</small>
          </span>
        </a>
        <button
          className="nav-toggle"
          aria-label="תפריט"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={link.btn ? 'btn btn-sm btn-primary' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
