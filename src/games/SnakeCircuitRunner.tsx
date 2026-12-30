import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type Dir = { x: number; y: number };
type Cell = { x: number; y: number };
type Difficulty = 'easy' | 'normal' | 'turbo';
type GameStatus = 'ready' | 'running' | 'paused' | 'gameover';

interface Collectible {
  x: number;
  y: number;
  label: string;
  points: number;
  color: string;
}

const COLS = 22;
const ROWS = 14;
const TILE = 28;
const STORAGE_KEY = 'frame_sync_snake02_highscore';

const GATE_TYPES = [
  { label: 'AND', points: 10, color: '#00e5ff' },
  { label: 'OR', points: 15, color: '#9b5cff' },
  { label: 'XOR', points: 25, color: '#e040fb' },
  { label: 'FF', points: 30, color: '#22e58b' },
  { label: 'ALU', points: 40, color: '#fbbf24' },
];

const DIFF_CONFIG: Record<Difficulty, { label: string; tickMs: number; obstacles: Cell[] }> = {
  easy: { label: 'Easy (Open PCB)', tickMs: 155, obstacles: [] },
  normal: {
    label: 'Normal (Dual Bus)',
    tickMs: 120,
    obstacles: [
      { x: 9, y: 2 }, { x: 9, y: 3 }, { x: 9, y: 4 },
      { x: 15, y: 9 }, { x: 15, y: 10 }, { x: 15, y: 11 },
    ],
  },
  turbo: {
    label: 'Turbo (Core Maze)',
    tickMs: 88,
    obstacles: [
      { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 7, y: 3 },
      { x: 14, y: 3 }, { x: 15, y: 3 }, { x: 16, y: 3 },
      { x: 10, y: 6 }, { x: 11, y: 6 }, { x: 10, y: 7 }, { x: 11, y: 7 },
      { x: 5, y: 10 }, { x: 6, y: 10 }, { x: 15, y: 10 }, { x: 16, y: 10 },
    ],
  },
};

function playBeep(enabled: boolean, freq: number, duration = 0.08, type: OscillatorType = 'square') {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.06;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    window.setTimeout(() => ctx.close().catch(() => undefined), duration * 1000 + 80);
  } catch {
    // Audio playback unavailable
  }
}

export function SnakeCircuitRunner() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [status, setStatus] = useState<GameStatus>('ready');
  const [score, setScore] = useState(0);
  const [collected, setCollected] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [soundOn, setSoundOn] = useState(true);
  const [crashFlash, setCrashFlash] = useState(0);

  // Mutable simulation refs for crisp fixed-timestep gameplay
  const snakeRef = useRef<Cell[]>([
    { x: 4, y: 7 },
    { x: 3, y: 7 },
    { x: 2, y: 7 },
  ]);
  const dirRef = useRef<Dir>({ x: 1, y: 0 });
  const nextDirRef = useRef<Dir>({ x: 1, y: 0 });
  const foodRef = useRef<Collectible>({ x: 12, y: 7, ...GATE_TYPES[0] });
  const statusRef = useRef<GameStatus>('ready');
  const scoreRef = useRef(0);
  const soundRef = useRef(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  statusRef.current = status;
  scoreRef.current = score;
  soundRef.current = soundOn;

  const spawnFood = useCallback((diff: Difficulty, body: Cell[]): Collectible => {
    const obs = DIFF_CONFIG[diff].obstacles;
    const occupied = new Set([...body, ...obs].map((c) => `${c.x},${c.y}`));
    const free: Cell[] = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    const pick = free[Math.floor(Math.random() * free.length)] || { x: 1, y: 1 };
    const gate = GATE_TYPES[Math.floor(Math.random() * GATE_TYPES.length)];
    return { x: pick.x, y: pick.y, ...gate };
  }, []);

  const resetGame = useCallback(
    (autoStart = false, diff: Difficulty = difficulty) => {
      const initSnake = [
        { x: 3, y: 7 },
        { x: 2, y: 7 },
        { x: 1, y: 7 },
      ];
      snakeRef.current = initSnake;
      dirRef.current = { x: 1, y: 0 };
      nextDirRef.current = { x: 1, y: 0 };
      foodRef.current = spawnFood(diff, initSnake);
      setScore(0);
      setCollected(0);
      setCrashFlash(0);
      setStatus(autoStart ? 'running' : 'ready');
    },
    [difficulty, spawnFood],
  );

  const queueDirection = useCallback((d: Dir) => {
    const cur = dirRef.current;
    if (cur.x + d.x === 0 && cur.y + d.y === 0) return; // Prevent instant 180 reversal
    nextDirRef.current = d;
    if (statusRef.current === 'ready') {
      setStatus('running');
    }
  }, []);

  // Keyboard controls (Arrows, WASD, Space/P to pause, R to restart)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }
      if (key === 'arrowup' || key === 'w') queueDirection({ x: 0, y: -1 });
      else if (key === 'arrowdown' || key === 's') queueDirection({ x: 0, y: 1 });
      else if (key === 'arrowleft' || key === 'a') queueDirection({ x: -1, y: 0 });
      else if (key === 'arrowright' || key === 'd') queueDirection({ x: 1, y: 0 });
      else if (key === 'p' || key === ' ') {
        if (statusRef.current === 'running') setStatus('paused');
        else if (statusRef.current === 'paused') setStatus('running');
        else if (statusRef.current === 'ready' || statusRef.current === 'gameover') resetGame(true);
      } else if (key === 'r') {
        resetGame(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [queueDirection, resetGame]);

  // Draw function
  const renderBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = COLS * TILE;
    const H = ROWS * TILE;
    ctx.fillStyle = crashFlash > 0 && crashFlash % 2 === 1 ? '#290c1c' : '#050914';
    ctx.fillRect(0, 0, W, H);

    // Subtle PCB grid & traces
    ctx.strokeStyle = '#111d3a';
    ctx.lineWidth = 1;
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath();
      ctx.moveTo(x * TILE, 0);
      ctx.lineTo(x * TILE, H);
      ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * TILE);
      ctx.lineTo(W, y * TILE);
      ctx.stroke();
    }

    // Obstacle IC blocks
    const obs = DIFF_CONFIG[difficulty].obstacles;
    for (const o of obs) {
      const px = o.x * TILE + 2;
      const py = o.y * TILE + 2;
      ctx.fillStyle = '#121b36';
      ctx.fillRect(px, py, TILE - 4, TILE - 4);
      ctx.strokeStyle = '#6b36c7';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(px, py, TILE - 4, TILE - 4);
      ctx.fillStyle = '#9b5cff';
      ctx.fillRect(px + 9, py + 9, 6, 6);
    }

    // Collectible Logic Gate Chip
    const food = foodRef.current;
    const fx = food.x * TILE;
    const fy = food.y * TILE;
    ctx.fillStyle = '#091024';
    ctx.fillRect(fx + 3, fy + 3, TILE - 6, TILE - 6);
    ctx.strokeStyle = food.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(fx + 3, fy + 3, TILE - 6, TILE - 6);
    ctx.fillStyle = food.color;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(food.label, fx + TILE / 2, fy + TILE / 2 + 0.5);

    // Robotic Snake segments
    const body = snakeRef.current;
    for (let i = body.length - 1; i >= 0; i--) {
      const seg = body[i];
      const sx = seg.x * TILE;
      const sy = seg.y * TILE;
      if (i === 0) {
        // Head
        ctx.fillStyle = '#00e5ff';
        ctx.fillRect(sx + 2, sy + 2, TILE - 4, TILE - 4);
        ctx.strokeStyle = '#b8fcff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx + 2, sy + 2, TILE - 4, TILE - 4);
        // LED eyes oriented to direction
        const d = dirRef.current;
        ctx.fillStyle = '#050914';
        if (d.x !== 0) {
          const ex = d.x > 0 ? sx + 17 : sx + 6;
          ctx.fillRect(ex, sy + 7, 4, 4);
          ctx.fillRect(ex, sy + 17, 4, 4);
        } else {
          const ey = d.y > 0 ? sy + 17 : sy + 6;
          ctx.fillRect(sx + 7, ey, 4, 4);
          ctx.fillRect(sx + 17, ey, 4, 4);
        }
      } else {
        const isEven = i % 2 === 0;
        ctx.fillStyle = isEven ? '#1c2b52' : '#162242';
        ctx.fillRect(sx + 3, sy + 3, TILE - 6, TILE - 6);
        ctx.strokeStyle = isEven ? '#00e5ff' : '#9b5cff';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(sx + 3, sy + 3, TILE - 6, TILE - 6);
        ctx.fillStyle = isEven ? '#00e5ff' : '#c9a3ff';
        ctx.fillRect(sx + 12, sy + 12, 4, 4);
      }
    }
  }, [difficulty, crashFlash]);

  // Initial & state redraw
  useEffect(() => {
    renderBoard();
  }, [renderBoard, status, score]);

  // Game-over flash decay
  useEffect(() => {
    if (crashFlash <= 0) return;
    const id = window.setTimeout(() => setCrashFlash((c) => c - 1), 90);
    return () => window.clearTimeout(id);
  }, [crashFlash]);

  // Main tick loop
  useEffect(() => {
    if (status !== 'running') return;
    const tickMs = DIFF_CONFIG[difficulty].tickMs;
    const obsSet = new Set(DIFF_CONFIG[difficulty].obstacles.map((c) => `${c.x},${c.y}`));

    const id = window.setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const next = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

      const hitWall = next.x < 0 || next.y < 0 || next.x >= COLS || next.y >= ROWS;
      const hitObs = obsSet.has(`${next.x},${next.y}`);
      const hitSelf = snakeRef.current.some((seg) => seg.x === next.x && seg.y === next.y);

      if (hitWall || hitObs || hitSelf) {
        playBeep(soundRef.current, 170, 0.22, 'sawtooth');
        setCrashFlash(6);
        setStatus('gameover');
        const finalScore = scoreRef.current;
        setHighScore((prev) => {
          const best = Math.max(prev, finalScore);
          try {
            window.localStorage.setItem(STORAGE_KEY, String(best));
          } catch {
            // ignore storage block
          }
          return best;
        });
        return;
      }

      const nextBody = [next, ...snakeRef.current];
      const food = foodRef.current;
      if (next.x === food.x && next.y === food.y) {
        playBeep(soundRef.current, 620, 0.08, 'triangle');
        setScore((s) => s + food.points);
        setCollected((c) => c + 1);
        snakeRef.current = nextBody;
        foodRef.current = spawnFood(difficulty, nextBody);
      } else {
        nextBody.pop();
        snakeRef.current = nextBody;
      }
      renderBoard();
    }, tickMs);

    return () => window.clearInterval(id);
  }, [status, difficulty, renderBoard, spawnFood]);

  // Touch swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const start = touchStartRef.current;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    if (Math.abs(dx) > Math.abs(dy)) queueDirection(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 });
    else queueDirection(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 });
  };

  return (
    <div className="arcade-wrap">
      <div>
        <div className="snake-canvas-box">
          <canvas
            ref={canvasRef}
            width={COLS * TILE}
            height={ROWS * TILE}
            className="snake-canvas"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-label="SNAKE-02 Circuit Runner game board"
          />

          {status !== 'running' && (
            <div className="snake-overlay">
              <div>
                <div className="pixel-accent" style={{ color: status === 'gameover' ? 'var(--magenta)' : 'var(--cyan)', marginBottom: '0.65rem' }}>
                  {status === 'ready' && 'SNAKE-02 READY'}
                  {status === 'paused' && 'SYSTEM PAUSED'}
                  {status === 'gameover' && 'SHORT CIRCUIT!'}
                </div>
                <p style={{ margin: '0 0 1rem', color: 'var(--text-soft)', fontSize: '0.9rem' }}>
                  {status === 'ready' && 'Collect logic gates across the PCB maze without hitting walls or traces.'}
                  {status === 'paused' && 'Press Resume, Space, or P to keep routing.'}
                  {status === 'gameover' && `Final Score: ${score} · Gates Collected: ${collected}`}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {status === 'paused' ? (
                    <button type="button" className="btn btn-primary" onClick={() => setStatus('running')}>
                      <Play size={16} /> Resume
                    </button>
                  ) : (
                    <button type="button" className="btn btn-green" onClick={() => resetGame(true)}>
                      <Play size={16} /> {status === 'gameover' ? 'Play Again' : 'Start Game'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile D-Pad */}
        <div className="dpad" aria-label="Mobile direction pad">
          <div />
          <button type="button" className="dpad-btn" aria-label="Move up" onClick={() => queueDirection({ x: 0, y: -1 })}>▲</button>
          <div />
          <button type="button" className="dpad-btn" aria-label="Move left" onClick={() => queueDirection({ x: -1, y: 0 })}>◄</button>
          <button type="button" className="dpad-btn" aria-label="Move down" onClick={() => queueDirection({ x: 0, y: 1 })}>▼</button>
          <button type="button" className="dpad-btn" aria-label="Move right" onClick={() => queueDirection({ x: 1, y: 0 })}>►</button>
        </div>
      </div>

      {/* Control Panel */}
      <aside className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src={`./media/animations/snake-02-${status === 'gameover' ? 'thinking' : status === 'running' ? 'moving' : 'idle'}.gif`}
            alt="SNAKE-02 companion"
            className="pixelated"
            width={64}
            height={64}
          />
          <div>
            <div className="pixel-accent" style={{ color: 'var(--cyan)', fontSize: '0.62rem' }}>SNAKE-02</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Circuit Runner</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
          <div className="readout-box">
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>SCORE</div>
            <strong style={{ color: 'var(--green)', fontSize: '1.25rem' }}>{score}</strong>
          </div>
          <div className="readout-box">
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>HIGH SCORE</div>
            <strong style={{ color: 'var(--cyan)', fontSize: '1.25rem' }}>{highScore}</strong>
          </div>
        </div>

        <div className="readout-box" style={{ fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Gates collected</span>
          <strong style={{ color: 'var(--violet)' }}>{collected}</strong>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
            Difficulty
          </div>
          <div className="chip-row">
            {(['easy', 'normal', 'turbo'] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                className={`chip chip-btn ${difficulty === d ? 'active' : ''}`}
                onClick={() => {
                  setDifficulty(d);
                  resetGame(false, d);
                }}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {status === 'running' ? (
            <button type="button" className="btn btn-sm" onClick={() => setStatus('paused')}>
              <Pause size={14} /> Pause
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => (status === 'paused' ? setStatus('running') : resetGame(true))}>
              <Play size={14} /> {status === 'paused' ? 'Resume' : 'Start'}
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={() => resetGame(true)}>
            <RotateCcw size={14} /> Restart
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setSoundOn((s) => !s)} aria-label="Toggle sound effects">
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />} {soundOn ? 'SFX On' : 'Muted'}
          </button>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <div><strong>Controls:</strong> Arrows / WASD / Swipe</div>
          <div><strong>Pause:</strong> Space or P · <strong>Restart:</strong> R</div>
          <div><strong>Pickups:</strong> AND (10) · OR (15) · XOR (25) · FF (30) · ALU (40)</div>
        </div>
      </aside>
    </div>
  );
}
