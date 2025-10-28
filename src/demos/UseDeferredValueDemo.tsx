import { useDeferredValue, useMemo, useState } from "react";

function computeMatches(list: number[], q: string) {
  return list.filter((x) => x.toString().includes(q));
}

export default function UseDeferredValueDemo() {
  const [list] = useState(() => Array.from({ length: 5000 }, (_, i) => i + 1));
  const [q, setQ] = useState("");
  const deferredQ = useDeferredValue(q);

  const matches = useMemo(() => computeMatches(list, deferredQ), [list, deferredQ]);

  return (
    <div>
      <h2>useDeferredValue</h2>
      <p className="small">
        <b>What:</b> <code>useDeferredValue</code> lets you defer a value until the browser is ready.<br />
        <b>Why:</b> Keep input or animations responsive while heavy computations or rendering happen in the background.<br />
        <b>How:</b> <code>const slowValue = useDeferredValue(value)</code>.
      </p>
      <div className="card">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type to search"
        />
        <div className="small" style={{ marginTop: 8 }}>
          Immediate value: <b>{q}</b> | Deferred value: <b>{deferredQ}</b>
        </div>
        <div className="small">Matches found: <b>{matches.length}</b></div>
      </div>
      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Defer propagation:</b> React will delay updating components that depend on the deferred value.</li>
          <li><b>Urgent vs. deferred:</b> Urgent state (like typing) updates instantly, while deferred work can wait.</li>
          <li><b>Stable UI:</b> Keeps input responsive during heavy computation.</li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Usage pattern:</b></div>
        <pre>{`const deferredQuery = useDeferredValue(query);
const results = useMemo(() => filterBigList(deferredQuery), [deferredQuery]);`}</pre>
      </div>
      <div className="card">
        <div className="small"><b>Common use cases:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>Filtering or searching large datasets while typing.</li>
          <li>Delaying expensive renders like charts or tables.</li>
          <li>Reducing flicker during rapid UI updates.</li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Not a replacement for debounce:</b> It doesn’t delay state updates — it only defers rendering of slow children.</li>
          <li><b>Only affects descendants:</b> Components using the deferred value update later, but the parent still re-renders immediately.</li>
          <li><b>Concurrent rendering required:</b> Works in React 18+ with concurrent rendering enabled (default in Vite + React 18).</li>
          <li><b>Combine with useTransition:</b> Use both for fine-grained control of UI priority (e.g., defer input *and* mark heavy updates as transitions).</li>
        </ul>
      </div>

      <pre>{`// Example summary:
function Search() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => slowFilter(deferredQuery), [deferredQuery]);
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <Results list={results} />
    </>
  );
}`}</pre>
    </div>
  );
}