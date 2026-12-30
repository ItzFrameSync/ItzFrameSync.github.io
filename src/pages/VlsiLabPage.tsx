import { useMemo, useState } from 'react';
import { VLSI_FLOW_STAGES } from '../data/portfolioData';

type AluOp = 'ADD' | 'SUB' | 'AND' | 'OR' | 'XOR' | 'SLT';

const OPS: { id: AluOp; sel: string; label: string }[] = [
  { id: 'ADD', sel: "4'b0000", label: 'A + B' },
  { id: 'SUB', sel: "4'b0001", label: 'A - B' },
  { id: 'AND', sel: "4'b0010", label: 'A & B' },
  { id: 'OR', sel: "4'b0011", label: 'A | B' },
  { id: 'XOR', sel: "4'b0100", label: 'A ^ B' },
  { id: 'SLT', sel: "4'b0101", label: 'A < B (signed)' },
];

export function VlsiLabPage() {
  const [activeStage, setActiveStage] = useState(VLSI_FLOW_STAGES[0].id);
  const [inputA, setInputA] = useState(12);
  const [inputB, setInputB] = useState(5);
  const [op, setOp] = useState<AluOp>('ADD');

  const stage = VLSI_FLOW_STAGES.find((s) => s.id === activeStage) ?? VLSI_FLOW_STAGES[0];
  const rabbitState =
    activeStage === 'rtl' ? 'working' : activeStage === 'sim' ? 'thinking' : activeStage === 'signoff' ? 'celebrating' : 'interacting';

  // Simulate 8-bit signed/unsigned slice matching alu_1.v flag semantics for crisp readability
  const aluResult = useMemo(() => {
    const a = (inputA | 0) & 0xff;
    const b = (inputB | 0) & 0xff;
    const sa = a >= 128 ? a - 256 : a;
    const sb = b >= 128 ? b - 256 : b;
    let out = 0;
    let carry = 0;
    let overflow = 0;

    if (op === 'ADD') {
      const tmp = a + b;
      out = tmp & 0xff;
      carry = tmp > 0xff ? 1 : 0;
      overflow = (((a & 0x80) === (b & 0x80)) && ((out & 0x80) !== (a & 0x80))) ? 1 : 0;
    } else if (op === 'SUB') {
      const tmp = a - b;
      out = (tmp + 256) & 0xff;
      carry = a >= b ? 1 : 0;
      overflow = (((a & 0x80) !== (b & 0x80)) && ((out & 0x80) !== (a & 0x80))) ? 1 : 0;
    } else if (op === 'AND') {
      out = a & b;
    } else if (op === 'OR') {
      out = a | b;
    } else if (op === 'XOR') {
      out = a ^ b;
    } else if (op === 'SLT') {
      out = sa < sb ? 1 : 0;
    }

    return {
      out,
      bin: out.toString(2).padStart(8, '0'),
      hex: '0x' + out.toString(16).toUpperCase().padStart(2, '0'),
      zero: out === 0 ? 1 : 0,
      neg: (out & 0x80) !== 0 ? 1 : 0,
      carry,
      overflow,
      aBin: a.toString(2).padStart(8, '0'),
      bBin: b.toString(2).padStart(8, '0'),
    };
  }, [inputA, inputB, op]);

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>03 // VLSI &amp; ASIC LABORATORY</span>
      </div>
      <h1 className="page-title">RTL-to-GDSII Explorer &amp; ALU Bench</h1>
      <p className="page-lead">
        Interactive overview of the open-source ASIC flow (Yosys, OpenLane, OpenROAD, SkyWater 130nm) plus a live ALU flag simulator modeled on <code>project-on-verilog-vivado-/verilog_code/alu_1.v</code>.
      </p>

      {/* Interactive ASIC Flow Explorer */}
      <section className="panel" aria-label="ASIC Design Flow Explorer">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
          <img
            src={`./media/animations/rabbit-01-${rabbitState}.gif`}
            alt={`RABBIT-01 in ${rabbitState} state`}
            className="pixelated"
            width={116}
            height={116}
            style={{ background: 'var(--bg-void)', borderRadius: '10px', border: '1px solid var(--border)', padding: '0.4rem' }}
          />
          <div style={{ flex: 1, minWidth: 260 }}>
            <div className="chip-row" style={{ marginBottom: '1rem' }}>
              {VLSI_FLOW_STAGES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`chip chip-btn ${s.id === activeStage ? 'active' : ''}`}
                  onClick={() => setActiveStage(s.id)}
                >
                  {s.step}. {s.name}
                </button>
              ))}
            </div>
            <div className="readout-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ color: 'var(--cyan)', fontSize: '1rem' }}>
                  Stage {stage.step}: {stage.name}
                </strong>
                <span className="status-badge" style={{ color: 'var(--violet)' }}>
                  {stage.tool}
                </span>
              </div>
              <p style={{ margin: '0.5rem 0', fontFamily: 'var(--font-sans)', color: 'var(--text-soft)' }}>
                {stage.summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <span>IN: <strong style={{ color: 'var(--text)' }}>{stage.input}</strong></span>
                <span>OUT: <strong style={{ color: 'var(--green)' }}>{stage.output}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ALU Workbench */}
      <section className="section panel" aria-labelledby="alu-heading">
        <div className="section-header" style={{ marginBottom: '1rem' }}>
          <div>
            <h2 id="alu-heading" className="section-title">
              Interactive ALU Flag Bench (8-Bit Slice of <code>alu_advanced</code>)
            </h2>
            <span className="section-sub">
              Demonstrates CarryOut, Zero, Negative &amp; Signed Overflow logic in real time
            </span>
          </div>
          <img
            src="./media/animations/bot-05-working.gif"
            alt="BOT-05 working on ALU and buses"
            className="pixelated"
            width={64}
            height={64}
          />
        </div>

        <div className="grid grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="control-group">
              <label htmlFor="alu-a">
                <span>Operand A (0–255)</span>
                <span style={{ color: 'var(--cyan)' }}>{inputA} ({aluResult.aBin})</span>
              </label>
              <input id="alu-a" type="range" min={0} max={255} value={inputA} onChange={(e) => setInputA(Number(e.target.value))} />
            </div>

            <div className="control-group">
              <label htmlFor="alu-b">
                <span>Operand B (0–255)</span>
                <span style={{ color: 'var(--violet)' }}>{inputB} ({aluResult.bBin})</span>
              </label>
              <input id="alu-b" type="range" min={0} max={255} value={inputB} onChange={(e) => setInputB(Number(e.target.value))} />
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-soft)', marginBottom: '0.4rem' }}>
                ALU_Sel Operation
              </div>
              <div className="chip-row">
                {OPS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`chip chip-btn ${op === item.id ? 'active' : ''}`}
                    onClick={() => setOp(item.id)}
                  >
                    {item.id} ({item.label})
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="readout-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.9rem' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>ALU_Out</div>
              <div style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--cyan)' }}>
                {aluResult.out} <span style={{ fontSize: '1rem', color: 'var(--violet)' }}>({aluResult.hex})</span>
              </div>
              <div style={{ letterSpacing: '0.14em', color: 'var(--text-soft)', marginTop: '0.2rem' }}>
                8&apos;b{aluResult.bin}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
              {[
                { name: 'CARRY', val: aluResult.carry },
                { name: 'ZERO', val: aluResult.zero },
                { name: 'NEG', val: aluResult.neg },
                { name: 'OVFL', val: aluResult.overflow },
              ].map((fl) => (
                <div
                  key={fl.name}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '7px',
                    textAlign: 'center',
                    border: `1px solid ${fl.val ? 'var(--green)' : 'var(--border)'}`,
                    background: fl.val ? 'rgba(34, 229, 139, 0.12)' : 'var(--bg-panel)',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{fl.name}</div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: fl.val ? 'var(--green)' : 'var(--text-muted)' }}>
                    {fl.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
