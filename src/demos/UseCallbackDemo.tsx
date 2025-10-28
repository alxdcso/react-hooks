import { memo, useCallback, useState } from "react";

const Child = memo(({ onAdd }: { onAdd: () => void }) => (
  <div className="row">
    <button className="btn" onClick={onAdd}>Add item (memoized handler)</button>
    <span className="pill">Child rerenders only if props change</span>
  </div>
));

export default function UseCallbackDemo() {
  const [items, setItems] = useState<string[]>([]);
  const onAdd = useCallback(() => setItems((a) => [...a, `Item ${a.length + 1}`]), []);
  const [prefix, setPrefix] = useState("Note");
  const addStale = useCallback(() => {
    setItems((a) => [...a, `${prefix} #${a.length + 1}`]);
  }, []);
  const addWithDeps = useCallback(() => {
    setItems((a) => [...a, `${prefix} #${a.length + 1}`]);
  }, [prefix]);

  return (
    <div>
      <h2>useCallback</h2>
      <p className="small">
        <b>What:</b> Memoize a function reference so its identity is stable between renders. <br />
        <b>Why:</b> Useful when passing callbacks to <code>React.memo</code> children or as effect dependencies. <br />
        <b>How:</b> <code>const fn = useCallback(fn, deps)</code>.
      </p>
      <div className="card">
        <Child onAdd={onAdd} />
        <ul>{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
      </div>
      <div className="card">
        <div className="small"><b>Dependency demo:</b> stale closure vs correct dependencies</div>
        <div className="row" style={{ marginTop: 8 }}>
          <input
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="Prefix (e.g., Task)"
          />
          <button className="btn" onClick={addStale} title="Missing deps (captures old prefix)">
            Add (stale deps)
          </button>
          <button className="btn" onClick={addWithDeps} title="Includes `prefix` in deps">
            Add (with deps)
          </button>
        </div>
        <div className="small" style={{ marginTop: 8 }}>
          The <b>stale</b> button captured the prefix from the render when it was created (deps = <code>[]</code>),
          while the <b>with deps</b> button updates when <code>prefix</code> changes.
        </div>
      </div>
      <div className="card">
        <div className="small"><b>Cheat-sheet:</b> when and how</div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Initialize:</b> <code>const fn = useCallback(handler, deps)</code>.</li>
          <li><b>Identity:</b> The callback is the <i>same reference</i> until a dependency changes.</li>
          <li><b>Deps rule:</b> List every reactive value read inside the callback (like in <code>useEffect</code>).</li>
          <li><b>Pair with memo:</b> Helps <code>React.memo</code> children avoid re-rendering due to new function refs.</li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>State updates from previous state:</b>
            <pre>{`const onAdd = useCallback(() => {
    setItems(prev => [...prev, compute(prev)]);
    }, []);`}</pre>
          </li>
          <li>
            <b>Stable event handler passed to memoized child:</b>
            <pre>{`const Child = React.memo(({ onChange }: { onChange: (v: string) => void }) => {/* ... */})`}</pre>
          </li>
          <li>
            <b>As an effect dependency:</b> a stable callback prevents the effect from re-running unnecessarily.
            <pre>{`useEffect(() => {
  // subscribe using stable handler
  return unsubscribe;
}, [stableHandler]);`}</pre>
          </li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Not a silver bullet:</b> If a child isn’t memoized, <code>useCallback</code> won’t help re-render count.</li>
          <li><b>Include all deps:</b> Missing deps leads to <b>stale closures</b> (old variables captured).</li>
          <li><b>Overuse:</b> Unnecessary <code>useCallback</code> adds complexity. Measure first; use when identity matters.</li>
          <li><b>Arrow inline vs useCallback?</b> Inline lambdas are fine unless you pass them to memoized children or need a stable ref.</li>
          <li><b>Performance:</b> The memoization cost can outweigh benefits for trivial handlers—use it intentionally.</li>
        </ul>
      </div>
    </div>
  );
}