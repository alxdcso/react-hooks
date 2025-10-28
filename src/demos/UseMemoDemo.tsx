import  { useMemo, useState } from "react";

function slowFib(n: number): number {
  return n <= 1 ? n : slowFib(n - 1) + slowFib(n - 2);
}

export default function UseMemoDemo() {
  const [n, setN] = useState(10);
  const [dummy, setDummy] = useState(0);

  const value = useMemo(() => slowFib(n), [n]);

  return (
    <div>
      <h2>useMemo</h2>

      <p className="small">
        <b>What:</b> Caches the result of an expensive calculation between renders.<br />
        <b>Why:</b> Prevents unnecessary recalculations when inputs haven't changed.<br />
        <b>How:</b> <code>const memo = useMemo(calc, deps)</code> — it re-runs only when one of the dependencies changes.
      </p>

      <div className="card">
        <label>n = {n}</label>
        <input
          type="range"
          min={1}
          max={35}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
        />
        <div style={{ marginTop: 8 }}>
          fib({n}) = <b>{value}</b>
        </div>

        <button
          className="btn"
          style={{ marginTop: 8 }}
          onClick={() => setDummy((x) => x + 1)}
        >
          Re-render w/o changing n ({dummy})
        </button>
      </div>

      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>useMemo</b> memoizes the <i>result</i> of a computation, not the function itself.</li>
          <li><b>Dependency array</b> determines when the calculation should re-run.</li>
          <li><b>Optimization tool:</b> It’s about performance, not logic — the output is always the same as calling the function directly.</li>
          <li><b>Run cost awareness:</b> Only use it for heavy or repetitive calculations.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Common patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Expensive calculations:</b>
            <pre>{`const sorted = useMemo(() => items.sort(sortFn), [items])`}</pre>
          </li>
          <li>
            <b>Derived data:</b> Avoid recomputing filtered or aggregated data on each render.
            <pre>{`const filtered = useMemo(() => list.filter(x => x.active), [list])`}</pre>
          </li>
          <li>
            <b>Dependent props:</b> Memoize derived props before passing to children.
            <pre>{`const settings = useMemo(() => ({ dark, locale }), [dark, locale])`}</pre>
          </li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>useMemo ≠ useCallback:</b> useMemo caches <i>values</i>; useCallback caches <i>functions</i>.</li>
          <li><b>Overuse:</b> Don’t memoize every small value — the overhead can outweigh the benefits.</li>
          <li><b>Purity matters:</b> The callback inside <code>useMemo</code> must be pure (no side effects).</li>
          <li><b>Dependencies:</b> Always include every variable the memoized computation uses.</li>
          <li><b>Server rendering:</b> On the server, React ignores memoization — it recomputes fresh each render.</li>
        </ul>
      </div>

      <pre>{`const value = useMemo(() => expensive(input), [input])
// Recomputes only when input changes`}</pre>
    </div>
  );
}