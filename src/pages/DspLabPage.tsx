import { useEffect, useMemo, useRef, useState } from 'react';

type DspMode = 'pcm' | 'dm' | 'compand' | 'fft';

export function DspLabPage() {
  const [mode, setMode] = useState<DspMode>('pcm');
  const [bits, setBits] = useState(4);
  const [freq, setFreq] = useState(2);
  const [delta, setDelta] = useState(0.22);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sqnrDb = useMemo(() => {
    const N = 256;
    const levels = 2 ** bits;
    let sigP = 0;
    let noiseP = 0;
    for (let i = 0; i < N; i++) {
      const x = Math.sin((2 * Math.PI * freq * i) / N);
      const xq = Math.round(((x + 1) / 2) * (levels - 1)) / (levels - 1) * 2 - 1;
      sigP += x * x;
      noiseP += (x - xq) ** 2;
    }
    if (noiseP === 0) return 99;
    return 10 * Math.log10(sigP / noiseP);
  }, [bits, freq]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#050914';
    ctx.fillRect(0, 0, W, H);

    // Scope grid
    ctx.strokeStyle = '#14203f';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 45) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Center axis
    ctx.strokeStyle = '#284070';
    ctx.beginPath();
    ctx.moveTo(0, H / 2);
    ctx.lineTo(W, H / 2);
    ctx.stroke();

    const padX = 24;
    const plotW = W - padX * 2;
    const amp = H * 0.36;
    const midY = H / 2;

    if (mode === 'pcm') {
      const levels = 2 ** bits;
      // Analog sine
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const u = i / 260;
        const x = padX + u * plotW;
        const y = midY - Math.sin(u * Math.PI * 2 * freq) * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Quantized staircase
      ctx.strokeStyle = '#9b5cff';
      ctx.lineWidth = 2.2;
      const samples = 56;
      ctx.beginPath();
      for (let i = 0; i < samples; i++) {
        const u0 = i / samples;
        const u1 = (i + 1) / samples;
        const raw = Math.sin(u0 * Math.PI * 2 * freq);
        const q = Math.round(((raw + 1) / 2) * (levels - 1)) / (levels - 1) * 2 - 1;
        const y = midY - q * amp;
        if (i === 0) ctx.moveTo(padX + u0 * plotW, y);
        else ctx.lineTo(padX + u0 * plotW, y);
        ctx.lineTo(padX + u1 * plotW, y);
      }
      ctx.stroke();
    } else if (mode === 'dm') {
      // Original sine
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const u = i / 260;
        const x = padX + u * plotW;
        const y = midY - Math.sin(u * Math.PI * 2 * freq) * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 1-bit Delta Modulation staircase approximation
      const steps = 64;
      let acc = 0;
      ctx.strokeStyle = '#22e58b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < steps; i++) {
        const u0 = i / steps;
        const u1 = (i + 1) / steps;
        const target = Math.sin(u0 * Math.PI * 2 * freq);
        acc += target >= acc ? delta : -delta;
        const clamped = Math.max(-1.2, Math.min(1.2, acc));
        const y = midY - clamped * amp;
        if (i === 0) ctx.moveTo(padX + u0 * plotW, y);
        else ctx.lineTo(padX + u0 * plotW, y);
        ctx.lineTo(padX + u1 * plotW, y);
      }
      ctx.stroke();
    } else if (mode === 'compand') {
      const A = 87.6;
      const mu = 255;
      const plotCurve = (fn: (v: number) => number, color: string, dash: number[] = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const xNorm = i / 200;
          const yNorm = fn(xNorm);
          const x = padX + xNorm * plotW;
          const y = H - 24 - yNorm * (H - 48);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      };
      // Linear reference
      plotCurve((v) => v, '#8ea3c7', [6, 6]);
      // A-law (ITU G.711)
      plotCurve((v) => (v <= 1 / A ? (A * v) / (1 + Math.log(A)) : (1 + Math.log(A * v)) / (1 + Math.log(A))), '#00e5ff');
      // mu-law
      plotCurve((v) => Math.log(1 + mu * v) / Math.log(1 + mu), '#e040fb');
    } else if (mode === 'fft') {
      // Discrete Fourier Transform magnitude bars of a two-tone signal (freq & 3*freq)
      const N = 64;
      const samples = Array.from({ length: N }, (_, n) =>
        0.75 * Math.sin((2 * Math.PI * freq * n) / N) + 0.4 * Math.sin((2 * Math.PI * (freq * 3) * n) / N),
      );
      const bins = N / 2;
      const barW = plotW / bins - 4;
      for (let k = 0; k < bins; k++) {
        let re = 0;
        let im = 0;
        for (let n = 0; n < N; n++) {
          const ang = (2 * Math.PI * k * n) / N;
          re += samples[n] * Math.cos(ang);
          im -= samples[n] * Math.sin(ang);
        }
        const mag = Math.hypot(re, im) / (N / 2);
        const h = Math.min(H - 50, mag * (H - 56));
        const x = padX + k * (plotW / bins) + 2;
        ctx.fillStyle = k === freq ? '#00e5ff' : k === freq * 3 ? '#e040fb' : '#3b82f6';
        ctx.fillRect(x, H - 24 - h, Math.max(2, barW), h);
      }
    }
  }, [mode, bits, freq, delta]);

  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>05 // DSP &amp; SIGNAL LABORATORY</span>
      </div>
      <h1 className="page-title">Oscilloscope, Modulation &amp; Companding</h1>
      <p className="page-lead">
        Inspired directly by <code>project-on-matlab</code> — compare uniform PCM quantization error &amp; SQNR, 1-bit Delta Modulation slope overload vs granular noise, A-law (<code>A=87.6</code>) vs μ-law (<code>μ=255</code>), and DFT magnitude peaks.
      </p>

      <section className="panel">
        <div className="section-header" style={{ marginBottom: '1rem' }}>
          <div className="chip-row" role="group" aria-label="DSP visualization mode">
            {[
              { id: 'pcm' as const, label: 'PCM Quantizer' },
              { id: 'dm' as const, label: 'Delta Modulation' },
              { id: 'compand' as const, label: 'A-law & μ-law' },
              { id: 'fft' as const, label: 'FFT Spectrum' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className={`chip chip-btn ${mode === m.id ? 'active' : ''}`}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <img
            src="./media/animations/cat-04-working.gif"
            alt="CAT-04 analyzing oscilloscope waveforms"
            className="pixelated"
            width={68}
            height={68}
          />
        </div>

        <canvas
          ref={canvasRef}
          width={780}
          height={270}
          className="lab-canvas"
          aria-label={`Interactive DSP scope showing ${mode}`}
        />

        <div className="grid grid-3" style={{ marginTop: '1.1rem' }}>
          {mode !== 'compand' && (
            <div className="control-group">
              <label htmlFor="dsp-freq">
                <span>Input Signal Frequency</span>
                <span style={{ color: 'var(--cyan)' }}>{freq} cycles</span>
              </label>
              <input id="dsp-freq" type="range" min={1} max={5} step={1} value={freq} onChange={(e) => setFreq(Number(e.target.value))} />
            </div>
          )}

          {mode === 'pcm' && (
            <div className="control-group">
              <label htmlFor="dsp-bits">
                <span>Quantizer Bit Depth (b)</span>
                <span style={{ color: 'var(--violet)' }}>{bits} bits ({2 ** bits} levels)</span>
              </label>
              <input id="dsp-bits" type="range" min={2} max={8} step={1} value={bits} onChange={(e) => setBits(Number(e.target.value))} />
            </div>
          )}

          {mode === 'dm' && (
            <div className="control-group">
              <label htmlFor="dsp-delta">
                <span>Step Size (Δ)</span>
                <span style={{ color: 'var(--green)' }}>{delta.toFixed(2)}</span>
              </label>
              <input id="dsp-delta" type="range" min={0.06} max={0.5} step={0.02} value={delta} onChange={(e) => setDelta(Number(e.target.value))} />
            </div>
          )}

          <div className="readout-box">
            {mode === 'pcm' && (
              <>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Computed SQNR</div>
                <strong style={{ color: 'var(--green)', fontSize: '1.15rem' }}>{sqnrDb.toFixed(2)} dB</strong>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Theory: ~{(6.02 * bits + 1.76).toFixed(2)} dB</div>
              </>
            )}
            {mode === 'dm' && (
              <>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Observation</div>
                <strong style={{ color: delta < 0.14 ? 'var(--amber)' : delta > 0.34 ? 'var(--magenta)' : 'var(--green)', fontSize: '0.9rem' }}>
                  {delta < 0.14 ? 'Slope Overload (Δ too small)' : delta > 0.34 ? 'Granular Noise (Δ too large)' : 'Balanced Tracking'}
                </strong>
              </>
            )}
            {mode === 'compand' && (
              <>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Legend</div>
                <div style={{ fontSize: '0.78rem' }}>
                  <span style={{ color: 'var(--cyan)' }}>— A-law (87.6)</span> ·{' '}
                  <span style={{ color: 'var(--magenta)' }}>— μ-law (255)</span> ·{' '}
                  <span style={{ color: 'var(--text-muted)' }}>-- Linear</span>
                </div>
              </>
            )}
            {mode === 'fft' && (
              <>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Two-Tone Peaks</div>
                <div style={{ fontSize: '0.82rem' }}>
                  <span style={{ color: 'var(--cyan)' }}>bin {freq}</span> &amp;{' '}
                  <span style={{ color: 'var(--magenta)' }}>bin {freq * 3}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
