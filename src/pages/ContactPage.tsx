import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Instagram, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>08 // CONTACT &amp; LINKS</span>
      </div>
      <h1 className="page-title">Connect With the Lab</h1>
      <p className="page-lead">
        Always happy to connect with fellow ECE/VLSI learners, open-source contributors, hardware tinkerers, and mentors.
      </p>

      <div className="grid grid-2">
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Verified Channels</h2>

          <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="readout-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text)' }}>
              <Github size={18} color="#00e5ff" /> github.com/{CONTACT_INFO.handle}
            </span>
            <ExternalLink size={14} color="#00e5ff" />
          </a>

          <a href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer" className="readout-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text)' }}>
              <Instagram size={18} color="#e040fb" /> @itz_frame.sync
            </span>
            <ExternalLink size={14} color="#e040fb" />
          </a>

          <div className="readout-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${CONTACT_INFO.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text)', textDecoration: 'none' }}>
              <Mail size={18} color="#9b5cff" /> {CONTACT_INFO.email}
            </a>
            <button type="button" className="btn btn-sm" onClick={copyEmail}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <h3 style={{ fontSize: '0.9rem', margin: '0.4rem 0 0', color: 'var(--text-muted)' }}>
            Placeholders (no invented URLs)
          </h3>
          <div className="readout-box" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            <div><strong>LinkedIn:</strong> [{CONTACT_INFO.linkedinPlaceholder}]</div>
            <div style={{ marginTop: '0.3rem' }}><strong>Resume / CV:</strong> [{CONTACT_INFO.resumePlaceholder}]</div>
          </div>
        </div>

        <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '0.9rem' }}>
          <img
            src="./media/animations/rabbit-01-interacting.gif"
            alt="RABBIT-01 waving hello"
            className="pixelated"
            width={168}
            height={168}
          />
          <div>
            <strong style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>RABBIT-01 // LAB RECEPTION</strong>
            <p style={{ margin: '0.35rem 0 0', color: 'var(--text-soft)', fontSize: '0.9rem' }}>
              {CONTACT_INFO.name} · {CONTACT_INFO.location}
              <br />
              {CONTACT_INFO.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
