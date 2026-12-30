import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { RESOURCES } from '../data/portfolioData';

const CATS = ['All', 'Digital Design', 'VLSI & ASIC', 'Verification', 'Electronics & PCB', 'Programming & DSP'] as const;

export function ResourcesPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = RESOURCES.filter((item) => {
    const matchCat = cat === 'All' || item.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>06 // ENGINEERING RESOURCE LIBRARY</span>
      </div>
      <h1 className="page-title">Curated ECE, RTL &amp; VLSI Links</h1>
      <p className="page-lead">
        Practical, free, and industry-standard documentation, sandboxes, and open-source EDA tools that help ECE students move from logic gates to RTL verification and open-source silicon.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div className="chip-row" role="group" aria-label="Resource categories">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip chip-btn ${cat === c ? 'active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search-input"
          placeholder="Search Yosys, HDLBits, KiCad..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search engineering resources"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="panel" style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
          No resources matched “{query}”. Try clearing the search filter.
        </div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                textDecoration: 'none',
                transition: 'border-color 0.16s, transform 0.16s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-badge" style={{ color: 'var(--violet)' }}>
                  {res.category}
                </span>
                <ExternalLink size={14} color="#00e5ff" />
              </div>
              <h2 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text)' }}>{res.title}</h2>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-soft)' }}>{res.description}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
