import  { useEffect, useState } from "react";

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    document.title = `Timer ${seconds}s`;
  }, [seconds]);

  return (
    <div>
      <h2>useEffect</h2>
      <p className="small">
        <b>What:</b> Executes side effects after the component renders.<br />
        <b>Why:</b> To synchronize your component with external systems like
        APIs, timers, subscriptions, or the DOM.<br />
        <b>How:</b> <code>useEffect(effect, deps)</code> — optional cleanup
        returned from the effect.
      </p>
      <div className="card row">
        <div style={{ fontWeight: 700, fontSize: 24, width: 100 }}>{seconds}s</div>
        <button className="btn" onClick={() => setRunning((r) => !r)}>
          {running ? "Pause" : "Resume"}
        </button>
        <button className="btn" onClick={() => setSeconds(0)}>Reset</button>
      </div>
      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>When it runs:</b> After render (browser paint already happened).</li>
          <li><b>Dependencies:</b> The effect re-runs whenever a listed dependency changes.</li>
          <li><b>Cleanup:</b> The function you return from an effect runs before the next re-run or unmount — perfect for unsubscribing, clearing timers, etc.</li>
          <li><b>One effect per concern:</b> Keep different logical effects separate for clarity.</li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Common patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Fetching data:</b>
            <pre>{`useEffect(() => {
  fetch("/api/data")
    .then(res => res.json())
    .then(setData);
}, []); // run once on mount`}</pre>
          </li>
          <li>
            <b>Subscribing and cleaning up:</b>
            <pre>{`useEffect(() => {
  const sub = socket.subscribe(event => setData(event))
  return () => sub.unsubscribe()
}, [socket])`}</pre>
          </li>
          <li>
            <b>Syncing with DOM or window:</b>
            <pre>{`useEffect(() => {
  document.title = \`Timer: \${seconds}s\`
}, [seconds])`}</pre>
          </li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Infinite loop?</b> Missing or wrong dependencies cause repeated re-runs. Always include all reactive values used inside the effect.</li>
          <li><b>Async inside useEffect?</b> Wrap the async function inside or define it separately (don’t make the effect callback async).</li>
          <li><b>Mount-only effect?</b> Use an empty dependency array <code>[]</code> — runs only once after the first render.</li>
          <li><b>Cleanup timing:</b> Cleanup runs before the next effect execution or when the component unmounts.</li>
          <li><b>Layout vs Effect:</b> <code>useLayoutEffect</code> runs synchronously before paint; <code>useEffect</code> runs after paint.</li>
        </ul>
      </div>
      <pre>{`useEffect(() => {
  const id = setInterval(...)
  return () => clearInterval(id) // cleanup before next run or unmount
}, [depA, depB])`}</pre>
    </div>
  );
}