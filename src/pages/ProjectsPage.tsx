import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FileCode2, Info, X } from 'lucide-react';
import { PROJECTS, type RepoProject } from '../data/portfolioData';

const CATEGORIES = ['All', 'RTL / FPGA', 'DSP / Comms', 'Internship', 'Embedded / IoT', 'Mech CAD'] as const;

export function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<RepoProject | null>(null);

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>02 // VERIFIED REPOSITORIES</span>
      </div>
      <h1 className="page-title">Real Engineering Projects</h1>
      <p className="page-lead">
        Every project below corresponds to an actual public repository under <strong>ItzFrameSync</strong>, verified directly from source files. No placeholder projects or fabricated benchmarks.
      </p>

      <div className="chip-row" role="group" aria-label="Filter projects by category" style={{ marginBottom: '1.5rem' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip chip-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-2">
        {visible.map((proj) => (
          <article
            key={proj.id}
            className="panel panel-accent project-card"
            style={{ ['--accent' as string]: proj.accent }}
          >
            <div className="project-card-img">
              <img src={proj.cardImage} alt={proj.name} loading="lazy" />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-badge" style={{ color: proj.accent }}>
                  {proj.category}
                </span>
                <span className="section-sub">Updated {proj.pushedAt}</span>
              </div>
              <h2 style={{ margin: '0.55rem 0 0.35rem', fontSize: '1.2rem' }}>{proj.title}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-soft)' }}>
                {proj.summary}
              </p>
            </div>

            <div className="chip-row">
              {proj.technologies.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSelected(proj)}>
                <Info size={14} /> Inspect Files
              </button>
              <a className="btn btn-sm" href={proj.repoUrl} target="_blank" rel="noreferrer">
                <ExternalLink size={14} /> Open Repo
              </a>
            </div>
          </article>
        ))}
      </div>

      {selected &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <div>
                  <span className="status-badge" style={{ color: selected.accent }}>
                    {selected.category}
                  </span>
                  <h2 id="proj-modal-title" style={{ margin: '0.4rem 0 0.15rem' }}>
                    {selected.name}
                  </h2>
                  <p style={{ margin: 0, color: selected.accent }}>{selected.title}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <p style={{ color: 'var(--text-soft)' }}>{selected.summary}</p>

              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.45rem' }}>Verified Highlights</h3>
              <ul style={{ margin: '0 0 1.2rem', paddingLeft: '1.25rem', color: 'var(--text-soft)', fontSize: '0.9rem' }}>
                {selected.highlights.map((h) => (
                  <li key={h} style={{ marginBottom: '0.3rem' }}>
                    {h}
                  </li>
                ))}
              </ul>

              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.45rem' }}>Direct Source File Links</h3>
              <div className="chip-row" style={{ marginBottom: '1.15rem' }}>
                {selected.keyFiles.map((f) => (
                  <a
                    key={f.url}
                    className="chip"
                    href={f.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--cyan)' }}
                  >
                    <FileCode2 size={13} /> {f.label}
                  </a>
                ))}
              </div>

              {selected.note && (
                <div
                  className="readout-box"
                  style={{ borderColor: 'rgba(251, 191, 36, 0.4)', color: 'var(--amber)', marginBottom: '1.1rem' }}
                >
                  Note: {selected.note}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <a className="btn btn-primary btn-sm" href={selected.repoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={14} /> Open on GitHub
                </a>
                <button type="button" className="btn btn-sm" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
