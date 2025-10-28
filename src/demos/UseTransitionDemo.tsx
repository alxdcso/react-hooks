import { useMemo, useState, useTransition } from "react";

function bigFilter(list: number[], q: string) {
  const n = Number(q);
  return list.filter((x) => (Number.isNaN(n) ? true : x % (n || 1) === 0));
}

export default function UseTransitionDemo() {
  const [list] = useState(() => Array.from({ length: 5000 }, (_, i) => i + 1));
  const [q, setQ] = useState("");
  const [isPending, startTransition] = useTransition();
  const result = useMemo(() => bigFilter(list, q), [list, q]);

  return (
    <div>
      <h2>useTransition</h2>
      <p className="small">
        <b>What:</b> <code>useTransition</code> lets you mark certain state
        updates as
        <b> “non-urgent”</b>. <br />
        <b>Why:</b> It keeps your UI responsive even when rendering or
        calculations are heavy. <b>How:</b> <br />
        <code>startTransition(() =&gt; setState(...))</code>.
      </p>
      <div className="card">
        <input
          value={q}
          onChange={(e) => {
            const v = e.target.value;
            startTransition(() => setQ(v));
          }}
          placeholder="Type a number to filter (non-urgent)"
        />

        <div className="small" style={{ marginTop: 8 }}>
          {isPending
            ? "Updating list..."
            : "Showing " + result.length + " items"}
        </div>
      </div>
      <div className="card">
        <div className="small">
          <b>Key concepts:</b>
        </div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Concurrent rendering:</b> React can pause, resume, or discard
            non-urgent updates to keep fast UI interactions smooth.
          </li>
          <li>
            <b>isPending flag:</b> Tells you when a transition is still running
            (useful for showing “loading” states).
          </li>
          <li>
            <b>startTransition:</b> Wrap non-urgent state updates (e.g.,
            filtering large data, recalculating heavy components).
          </li>
        </ul>
      </div>
      <div className="card">
        <div className="small">
          <b>Usage pattern:</b>
        </div>
        <pre>{`const [isPending, startTransition] = useTransition();
          startTransition(() => {
          setFilteredList(computeHeavyThing());
          });
          if (isPending) showSpinner();`}
        </pre>
      </div>

      <div className="card">
        <div className="small">
          <b>Common use cases:</b>
        </div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>Filtering or sorting big lists after each keystroke.</li>
          <li>
            Switching between heavy components (like large charts or
            dashboards).
          </li>
          <li>Updating derived state that’s slow to compute.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small">
          <b>Gotchas & FAQs:</b>
        </div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Only in concurrent mode:</b> `useTransition` requires React 18+
            (enabled automatically in concurrent rendering).
          </li>
          <li>
            <b>Don’t use for every setState:</b> It’s meant for slow or
            expensive updates — not everything needs to be a transition.
          </li>
          <li>
            <b>Urgent vs. non-urgent:</b> Urgent = user input, click feedback.
            Non-urgent = background data updates, filtering, etc.
          </li>
          <li>
            <b>No blocking:</b> The UI (like typing) stays smooth while React
            processes the slower state.
          </li>
          <li>
            <b>Combine with suspense:</b> Transitions can also defer loading
            states in data fetching with `React.Suspense`.
          </li>
        </ul>
      </div>

      <pre>{`
function SearchBox() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const value = e.target.value;
    startTransition(() => {
      setQuery(value);
      setResults(filterBigList(value));
    });
  }
}`}</pre>
    </div>
  );
}
