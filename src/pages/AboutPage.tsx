import { CHARACTERS, CONTACT_INFO, ROADMAP_STAGES } from '../data/portfolioData';
import { CharacterStage } from '../components/CharacterStage';

export function AboutPage() {
  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>01 // ABOUT &amp; ORIGIN STORY</span>
      </div>
      <h1 className="page-title">Building From First Principles</h1>
      <p className="page-lead">
        I’m <strong>{CONTACT_INFO.name}</strong> ({CONTACT_INFO.handle}), a third-year Electronics &amp; Communication Engineering student in {CONTACT_INFO.location}. I love digging into how computers, digital circuits, and signal chains work beneath the abstraction layer.
      </p>

      <div className="grid grid-2">
        <section className="panel">
          <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Learning Philosophy
          </h2>
          <p style={{ color: 'var(--text-soft)', marginTop: 0 }}>
            Rather than pretending to be a finished senior engineer, <strong>FRAME.SYNC</strong> documents a real student journey — breaking things in simulation, fixing debouncing bugs, comparing quantization noise, and understanding why real hardware behaves differently from textbook diagrams.
          </p>
          <blockquote
            style={{
              margin: '1rem 0 0',
              padding: '0.85rem 1rem',
              background: 'var(--bg-void)',
              borderLeft: '3px solid var(--cyan)',
              borderRadius: '0 8px 8px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              color: 'var(--cyan)',
            }}
          >
            “I don’t just want to use technology — I want to understand how it’s built, down to the flip-flop and clock edge.”
          </blockquote>
        </section>

        <section className="panel">
          <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Origin Artwork Anchor
          </h2>
          <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <img
              src="./media/banners/rabbit-01-banner-original.png"
              alt="Original RABBIT-01 engineering lab illustration"
              loading="lazy"
            />
          </div>
          <p className="section-sub" style={{ margin: '0.6rem 0 0' }}>
            The existing RABBIT-01 banner inspired the palette, lighting, and robotic animal roster of FRAME.SYNC.
          </p>
        </section>
      </div>

      {/* Master Design Sheet */}
      <section className="section" aria-labelledby="sheet-heading">
        <div className="section-header">
          <h2 id="sheet-heading" className="section-title">
            Official 5-Character Design Sheet
          </h2>
          <span className="section-sub">Shared visual proportions across every animation</span>
        </div>
        <div className="panel" style={{ padding: '0.75rem' }}>
          <img
            src="./media/characters/frame-sync-design-sheet.jpg"
            alt="FRAME.SYNC Character Design Sheet: RABBIT-01, SNAKE-02, FOX-03, CAT-04, BOT-05"
            loading="lazy"
            style={{ borderRadius: '8px', width: '100%' }}
          />
        </div>
      </section>

      {/* Interactive Character State Explorer */}
      <section className="section" aria-labelledby="interactive-crew">
        <div className="section-header">
          <h2 id="interactive-crew" className="section-title">
            Test Every Character Animation State
          </h2>
          <span className="section-sub">Click any state pill on a card to preview its live GIF</span>
        </div>
        <div className="grid grid-3">
          {CHARACTERS.map((char) => (
            <CharacterStage key={char.id} character={char} showStateButtons />
          ))}
        </div>
      </section>

      {/* 10-Stage Engineering Roadmap */}
      <section className="section" aria-labelledby="roadmap-heading">
        <div className="section-header">
          <h2 id="roadmap-heading" className="section-title">
            10-Stage Engineering Journey
          </h2>
          <span className="section-sub">Honest progression — ongoing learning areas</span>
        </div>
        <div className="panel" style={{ marginBottom: '1rem', padding: '0.75rem' }}>
          <img
            src="./media/icons/engineering-roadmap.svg"
            alt="Animated 10-stage engineering learning roadmap"
            loading="lazy"
            style={{ width: '100%' }}
          />
        </div>
        <div className="grid grid-2">
          {ROADMAP_STAGES.map((stage) => {
            const color =
              stage.status === 'Hands-on'
                ? 'var(--green)'
                : stage.status === 'Learning'
                  ? 'var(--cyan)'
                  : 'var(--violet)';
            return (
              <div
                key={stage.num}
                className="panel"
                style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}
              >
                <span className="pixel-accent" style={{ color, paddingTop: '0.2rem' }}>
                  {stage.num}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                    <strong>{stage.title}</strong>
                    <span className="status-badge" style={{ color }}>
                      {stage.status.toUpperCase()}
                    </span>
                  </div>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.86rem', color: 'var(--text-soft)' }}>
                    {stage.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
