import { useEffect, useRef, useState } from 'react';

type GateType = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR' | 'XNOR';

function evalGate(gate: GateType, a: number, b: number): number {
  switch (gate) {
    case 'AND': return a & b;
    case 'OR': return a | b;
    case 'XOR': return a ^ b;
    case 'NAND': return (a & b) ? 0 : 1;
    case 'NOR': return (a | b) ? 0 : 1;
    case 'XNOR': return (a ^ b) ? 0 : 1;
  }
}

const KEYPAD_KEYS = ['1', '2', '3', 'A', '4', '5', '6', 'B', '7', '8', '9', 'C', '*', '0', '#', 'D'];
const KEY_TO_HEX: Record<string, string> = {
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7',
  '8': '8', '9': '9', A: 'A', B: 'B', C: 'C', D: 'D', '*': 'E', '#': 'F',
};

export function DigitalLabPage() {
  // Logic gate simulator
  const [gate, setGate] = useState<GateType>('XOR');
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(0);
  const out = evalGate(gate, a, b);

  // 4x4 Matrix Keypad Moore FSM + 7-Segment simulator (inspired by keypad_top.v)
  const [fsmState, setFsmState] = useState<string>('ST_IDLE (8\'b00000001)');
  const [fifo, setFifo] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>(['', '', '', '']);
  const [lastAscii, setLastAscii] = useState<string>('—');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleKeyPress = (k: string) => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    const hex = KEY_TO_HEX[k];
    const asciiHex = '0x' + k.charCodeAt(0).toString(16).toUpperCase();

    setFsmState('ST_SCAN_COL (2-FF row sync)');
    timersRef.current.push(
      window.setTimeout(() => setFsmState('ST_DEBOUNCE (10 ms dwell)'), 180),
      window.setTimeout(() => {
        setFsmState('ST_LATCH_VALID (key_valid=1)');
        setLastAscii(`'${k}' → hex 4'h${hex}, ASCII ${asciiHex}`);
        setFifo((prev) => (prev.length >= 8 ? prev : [...prev, hex]));
        setHistory((prev) => [...prev.slice(1), hex]);
      }, 380),
      window.setTimeout(() => setFsmState('ST_WAIT_RELEASE → ST_IDLE'), 720),
    );
  };

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>04 // DIGITAL DESIGN LABORATORY</span>
      </div>
      <h1 className="page-title">Logic Gates &amp; Keypad Moore FSM</h1>
      <p className="page-lead">
        Interactive digital hardware benches built straight from Prince’s Verilog modules — including the 4×4 matrix keypad decoder (`*` → `0xE`, `#` → `0xF`), 8-deep FWFT FIFO, and 4-digit hex 7-segment display from <code>keypad_top.v</code>.
      </p>

      {/* Logic Gate Workbench */}
      <section className="panel" aria-labelledby="gate-heading">
        <div className="section-header" style={{ marginBottom: '1rem' }}>
          <h2 id="gate-heading" className="section-title">
            Combinational Logic Gate Workbench
          </h2>
          <img
            src={`./media/animations/fox-03-${out ? 'celebrating' : 'working'}.gif`}
            alt="FOX-03 checking RTL output"
            className="pixelated"
            width={62}
            height={62}
          />
        </div>

        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          {(['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR'] as GateType[]).map((g) => (
            <button
              key={g}
              type="button"
              className={`chip chip-btn ${gate === g ? 'active' : ''}`}
              onClick={() => setGate(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className={`btn ${a ? 'btn-primary' : ''}`} onClick={() => setA(a ? 0 : 1)}>
                Input A = {a}
              </button>
              <button type="button" className={`btn ${b ? 'btn-primary' : ''}`} onClick={() => setB(b ? 0 : 1)}>
                Input B = {b}
              </button>
            </div>

            <div className="readout-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <svg viewBox="0 0 260 100" width="100%" style={{ maxWidth: 260 }} aria-label={`${gate} gate diagram`}>
                <line x1="10" y1="30" x2="82" y2="30" stroke={a ? '#00e5ff' : '#334873'} strokeWidth="4" />
                <line x1="10" y1="70" x2="82" y2="70" stroke={b ? '#00e5ff' : '#334873'} strokeWidth="4" />
                <rect x="82" y="16" width="96" height="68" rx="14" fill="#0a0f22" stroke={out ? '#22e58b' : '#9b5cff'} strokeWidth="3" />
                <text x="130" y="55" textAnchor="middle" fill="#e6f1ff" fontFamily="JetBrains Mono" fontWeight="700" fontSize="18">
                  {gate}
                </text>
                <line x1="178" y1="50" x2="250" y2="50" stroke={out ? '#22e58b' : '#334873'} strokeWidth="4" />
                <circle cx="238" cy="50" r="8" fill={out ? '#22e58b' : '#101830'} stroke={out ? '#9effd3' : '#2e4680'} strokeWidth="2" />
              </svg>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Y = {gate}(A,B)</div>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: out ? 'var(--green)' : 'var(--text-muted)' }}>
                  {out}
                </div>
              </div>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="tech-table" aria-label={`${gate} truth table`}>
              <thead>
                <tr>
                  <th>A</th>
                  <th>B</th>
                  <th>Y ({gate})</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [0, 0],
                  [0, 1],
                  [1, 0],
                  [1, 1],
                ].map(([ra, rb]) => {
                  const active = ra === a && rb === b;
                  return (
                    <tr key={`${ra}${rb}`} className={active ? 'active-row' : undefined}>
                      <td>{ra}</td>
                      <td>{rb}</td>
                      <td style={{ color: evalGate(gate, ra, rb) ? 'var(--green)' : 'var(--text-muted)' }}>
                        {evalGate(gate, ra, rb)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4x4 Matrix Keypad Controller Simulator */}
      <section className="section panel" aria-labelledby="keypad-heading">
        <div className="section-header" style={{ marginBottom: '1rem' }}>
          <div>
            <h2 id="keypad-heading" className="section-title">
              4×4 Matrix Keypad Controller Simulator (<code>keypad_top.v</code>)
            </h2>
            <span className="section-sub">
              Click any key to step the Moore FSM, push into the 8-deep FWFT FIFO, and update the 7-seg bank
            </span>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setFifo([]);
              setHistory(['', '', '', '']);
              setLastAscii('—');
              setFsmState('ST_IDLE (reset_sync active)');
            }}
          >
            Reset / Clear
          </button>
        </div>

        <div className="grid grid-2">
          <div>
            <div className="keypad-grid" role="group" aria-label="Simulated 4x4 matrix keypad">
              {KEYPAD_KEYS.map((k) => (
                <button key={k} type="button" className="key-btn" onClick={() => handleKeyPress(k)}>
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <div className="section-sub" style={{ marginBottom: '0.35rem' }}>
                4-Digit Multiplexed Hex 7-Segment Display (<code>seg7_driver.v</code>)
              </div>
              <div className="seg7-bank" aria-label="Simulated 7-segment display">
                {history.map((d, i) => (
                  <div key={i} className={`seg7-digit ${d ? '' : 'blank'}`}>
                    {d || '8'}
                  </div>
                ))}
              </div>
            </div>

            <div className="readout-box">
              <div><span style={{ color: 'var(--text-muted)' }}>FSM State: </span><strong style={{ color: 'var(--cyan)' }}>{fsmState}</strong></div>
              <div><span style={{ color: 'var(--text-muted)' }}>key_decoder: </span><strong style={{ color: 'var(--green)' }}>{lastAscii}</strong></div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.35rem' }}>
                <span>
                  <span style={{ color: 'var(--text-muted)' }}>FWFT FIFO ({fifo.length}/8): </span>
                  <strong style={{ color: 'var(--violet)' }}>
                    [{fifo.length ? fifo.join(', ') : 'EMPTY'}]
                  </strong>
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={fifo.length === 0}
                  onClick={() => setFifo((prev) => prev.slice(1))}
                >
                  Pop FIFO (rd_en)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
