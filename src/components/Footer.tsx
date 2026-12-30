import { CONTACT_INFO, type PageId } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <img src="./favicon.svg" alt="" width={24} height={24} />
            <strong style={{ letterSpacing: '0.08em' }}>FRAME.SYNC</strong>
            <span className="section-sub">// {CONTACT_INFO.name}</span>
          </div>
          <p className="footer-tagline">BUILDING THE FUTURE, ONE CIRCUIT AT A TIME.</p>
        </div>

        <div className="chip-row" aria-label="Quick links">
          <a className="chip" href={CONTACT_INFO.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="chip" href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a className="chip" href={`mailto:${CONTACT_INFO.email}`}>
            Email
          </a>
          <button type="button" className="chip chip-btn" onClick={() => onNavigate('arcade')}>
            Play SNAKE-02
          </button>
        </div>
      </div>
    </footer>
  );
}
