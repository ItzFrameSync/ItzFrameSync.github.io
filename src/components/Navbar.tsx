import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../data/portfolioData';

const NAV_ITEMS: { id: PageId; label: string; isArcade?: boolean }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'vlsi', label: 'VLSI Lab' },
  { id: 'digital', label: 'Digital Lab' },
  { id: 'dsp', label: 'DSP Lab' },
  { id: 'resources', label: 'Resources' },
  { id: 'arcade', label: 'Arcade', isArcade: true },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleNav('home')}
          aria-label="FRAME.SYNC Home"
        >
          <img src="./favicon.svg" alt="" className="brand-mark" />
          <span className="brand-title">
            FRAME<span>.</span>SYNC
          </span>
        </button>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${item.isArcade ? 'arcade-pill' : ''} ${
                activePage === item.id ? 'active' : ''
              }`}
              onClick={() => handleNav(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              {item.isArcade ? `▸ ${item.label}` : item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
