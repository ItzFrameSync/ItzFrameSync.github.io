import { SnakeCircuitRunner } from '../games/SnakeCircuitRunner';

export function ArcadePage() {
  return (
    <div className="fade-in">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        <span>07 // INTERACTIVE ARCADE</span>
      </div>
      <h1 className="page-title">SNAKE-02: Circuit Runner</h1>
      <p className="page-lead">
        Guide <strong>SNAKE-02</strong> through a neon PCB maze, collect digital logic gates and flip-flops, grow your bus length, and save your high score right in your browser.
      </p>

      <SnakeCircuitRunner />
    </div>
  );
}
