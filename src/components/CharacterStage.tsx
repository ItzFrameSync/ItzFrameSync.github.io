import { useState } from 'react';
import { ANIM_STATES, type AnimState, type CharacterInfo } from '../data/portfolioData';

interface CharacterStageProps {
  character: CharacterInfo;
  stateOverride?: AnimState;
  showStateButtons?: boolean;
  compact?: boolean;
}

export function CharacterStage({
  character,
  stateOverride,
  showStateButtons = false,
  compact = false,
}: CharacterStageProps) {
  const [localState, setLocalState] = useState<AnimState>(character.defaultState);
  const activeState = stateOverride ?? localState;

  return (
    <article
      className="panel panel-accent char-card"
      style={{ ['--accent' as string]: character.accent }}
    >
      <div className="char-sprite-box" style={{ minHeight: compact ? 132 : 156 }}>
        <img
          className="pixelated"
          src={`./media/animations/${character.id}-${activeState}.gif`}
          alt={`${character.name} (${character.role}) — ${activeState} animation`}
          loading="lazy"
          style={compact ? { width: 108, height: 108 } : undefined}
        />
      </div>

      <div className="char-meta">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
          <h3 style={{ color: character.accent }}>{character.name}</h3>
          <span className="status-badge" style={{ color: character.accent }}>
            {activeState.toUpperCase()}
          </span>
        </div>
        <p className="char-role">{character.role}</p>
        <p className="char-domain">{character.domain}</p>
      </div>

      {!compact && <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-soft)' }}>{character.bio}</p>}

      {showStateButtons && !stateOverride && (
        <div className="chip-row" role="group" aria-label={`${character.name} animation states`}>
          {ANIM_STATES.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`chip chip-btn ${localState === st.id ? 'active' : ''}`}
              onClick={() => setLocalState(st.id)}
            >
              {st.label}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
