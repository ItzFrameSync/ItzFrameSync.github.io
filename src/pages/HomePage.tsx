import { useState } from 'react';
import { ArrowRight, Cpu, Gamepad2, Radio, Terminal } from 'lucide-react';
import {
  ANIM_STATES,
  CHARACTERS,
  ENGINEERING_AREAS,
  PROJECTS,
  type AnimState,
  type PageId,
} from '../data/portfolioData';
import { CharacterStage } from '../components/CharacterStage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [globalState, setGlobalState] = useState<AnimState | 'default'>('default');

  return (
    <div className="fade-in">
      {/* Cinematic Animated Hero */}
      <section aria-label="FRAME.SYNC Hero">
        <div className="hero-banner-frame">
          <img
            src="./media/banners/frame-sync-hero.gif"
            alt="FRAME.SYNC Animated Engineering Laboratory with all 5 robotic animals"
            className="pixelated"
          />
        </div>

        <div className="hero-content">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>SYSTEM STATUS // ONLINE</span>
            </div>
            <h1 className="page-title" style={{ marginBottom: '0.4rem' }}>
              Prince Jha’s <span style={{ color: 'var(--cyan)' }}>FRAME.SYNC</span> Lab
            </h1>
            <p className="hero-tagline" style={{ margin: '0 0 0.65rem' }}>
              CURIOUS BY NATURE. ENGINEERED BY LOGIC. CONNECTED BY CIRCUITS.
            </p>
            <p style={{ margin: 0, color: 'var(--text-soft)', maxWidth: '62ch' }}>
              Third-year ECE student exploring VLSI, RTL design, FPGA engineering, DSP, and computer architecture — turning digital ideas into real Verilog modules, MATLAB labs, and interactive experiments.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('projects')}>
              Explore Projects <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-green" onClick={() => onNavigate('arcade')}>
              <Gamepad2 size={16} /> Play SNAKE-02
            </button>
            <button type="button" className="btn btn-violet" onClick={() => onNavigate('vlsi')}>
              Enter VLSI Lab
            </button>
          </div>
        </div>
      </section>

      {/* Robotic Animal Universe Interactive Crew */}
      <section className="section" aria-labelledby="crew-heading">
        <div className="section-header">
          <div>
            <h2 id="crew-heading" className="section-title">
              Robotic Animal Universe
            </h2>
            <span className="section-sub">
              5 original companions · 6 seamless looping GIF animations each
            </span>
          </div>

          <div className="chip-row" role="group" aria-label="Switch animation state for all characters">
            <button
              type="button"
              className={`chip chip-btn ${globalState === 'default' ? 'active' : ''}`}
              onClick={() => setGlobalState('default')}
            >
              Auto Mix
            </button>
            {ANIM_STATES.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`chip chip-btn ${globalState === st.id ? 'active' : ''}`}
                onClick={() => setGlobalState(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-5">
          {CHARACTERS.map((char) => (
            <CharacterStage
              key={char.id}
              character={char}
              stateOverride={globalState === 'default' ? char.defaultState : globalState}
              compact
            />
          ))}
        </div>
      </section>

      {/* Lab Portals */}
      <section className="section" aria-labelledby="labs-heading">
        <div className="section-header">
          <h2 id="labs-heading" className="section-title">
            Interactive Engineering Labs
          </h2>
          <span className="section-sub">Real browser simulators inspired by repo work</span>
        </div>

        <div className="grid grid-3">
          <article className="panel panel-accent" style={{ ['--accent' as string]: '#00e5ff' }}>
            <Cpu size={24} color="#00e5ff" />
            <h3 style={{ margin: '0.65rem 0 0.35rem' }}>VLSI Laboratory</h3>
            <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--text-soft)' }}>
              Step through the RTL-to-GDSII flow and test an interactive 32-bit ALU inspired by <code>alu_1.v</code>.
            </p>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('vlsi')}>
              Open VLSI Lab <ArrowRight size={14} />
            </button>
          </article>

          <article className="panel panel-accent" style={{ ['--accent' as string]: '#9b5cff' }}>
            <Terminal size={24} color="#9b5cff" />
            <h3 style={{ margin: '0.65rem 0 0.35rem' }}>Digital Design Lab</h3>
            <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--text-soft)' }}>
              Interactive logic gate truth tables plus a live 4×4 Keypad Moore FSM &amp; 4-digit 7-seg simulator.
            </p>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('digital')}>
              Open Digital Lab <ArrowRight size={14} />
            </button>
          </article>

          <article className="panel panel-accent" style={{ ['--accent' as string]: '#22e58b' }}>
            <Radio size={24} color="#22e58b" />
            <h3 style={{ margin: '0.65rem 0 0.35rem' }}>DSP Laboratory</h3>
            <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--text-soft)' }}>
              Live oscilloscope exploring PCM quantization SQNR, Delta Mod slope overload, A-law/μ-law &amp; FFT.
            </p>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('dsp')}>
              Open DSP Lab <ArrowRight size={14} />
            </button>
          </article>
        </div>
      </section>

      {/* Honest Snapshot: Focus Status & Repo Spotlight */}
      <section className="section">
        <div className="grid grid-2">
          <div className="panel">
            <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
              Current Engineering Focus
            </h2>
            <p className="section-sub" style={{ margin: '0 0 1rem' }}>
              No invented skill percentages — honest learning states only.
            </p>
            <div className="grid" style={{ gap: '0.65rem' }}>
              {ENGINEERING_AREAS.slice(0, 6).map((area) => (
                <div
                  key={area.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.5rem 0.7rem',
                    background: 'var(--bg-void)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                >
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{area.name}</span>
                  <span className="status-badge" style={{ color: area.color }}>
                    {area.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
              Verified GitHub Highlights
            </h2>
            <p className="section-sub" style={{ margin: '0 0 1rem' }}>
              {PROJECTS.length} public project repos audited directly from github.com/ItzFrameSync
            </p>
            <div className="grid" style={{ gap: '0.65rem' }}>
              {PROJECTS.slice(0, 3).map((p) => (
                <a
                  key={p.id}
                  href={p.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'block',
                    padding: '0.65rem 0.85rem',
                    background: 'var(--bg-void)',
                    border: '1px solid var(--border)',
                    borderLeft: `3px solid ${p.accent}`,
                    borderRadius: '8px',
                    textDecoration: 'none',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text)', fontWeight: 700 }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-soft)' }}>{p.title}</div>
                </a>
              ))}
            </div>
            <div style={{ marginTop: '0.9rem' }}>
              <button type="button" className="btn btn-sm" onClick={() => onNavigate('projects')}>
                View all {PROJECTS.length} repositories <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
