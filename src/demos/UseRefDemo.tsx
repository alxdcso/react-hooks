import { useRef } from "react";

export default function UseRefDemo() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const renders = useRef(0);
  renders.current++;

  return (
    <div>
      <h2>useRef</h2>

      <p className="small">
        <b>What:</b> A <i>mutable reference</i> object that persists across renders. <br />
        <b>Why:</b> It lets you access DOM elements or store values that don’t cause re-renders when changed. <br />
        <b>How:</b> <code>const ref = useRef(initialValue)</code> — you read/write through <code>ref.current</code>.
      </p>

      <div className="card row">
        <input ref={inputRef} placeholder="Click focus" />
        <button className="btn" onClick={() => inputRef.current?.focus()}>
          Focus
        </button>
      </div>

      <div className="small" style={{ marginTop: 8 }}>
        Render count tracked via ref (does not trigger re-render):{" "}
        <b>{renders.current}</b>
      </div>

      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Stable identity:</b> The same <code>ref</code> object persists between renders.</li>
          <li><b>Mutable:</b> Updating <code>ref.current</code> does <b>not</b> cause a re-render.</li>
          <li><b>Common use:</b> Accessing DOM nodes, storing intervals, previous values, or cached values.</li>
          <li><b>No dependency tracking:</b> Changing <code>ref.current</code> doesn’t trigger effects — refs live outside React’s reactive flow.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Common patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Accessing DOM elements:</b>
            <pre>{`const inputRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  inputRef.current?.focus();
}, []);`}</pre>
          </li>
          <li>
            <b>Storing mutable values (no re-render):</b>
            <pre>{`const intervalId = useRef<number>();
useEffect(() => {
  intervalId.current = window.setInterval(...);
  return () => clearInterval(intervalId.current);
}, []);`}</pre>
          </li>
          <li>
            <b>Tracking previous value:</b>
            <pre>{`const prevCount = useRef<number>();
useEffect(() => {
  prevCount.current = count; // remember old value
}, [count]);`}</pre>
          </li>
        </ul>
      </div>
      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Changing ref doesn’t re-render:</b> For UI updates, use state instead.</li>
          <li><b>Refs are synchronous:</b> The value in <code>ref.current</code> is updated immediately, not after re-render.</li>
          <li><b>Don’t read refs during render</b> to derive values for output — that breaks predictability.</li>
          <li><b>Refs vs state:</b> Use <code>useRef</code> for values you want to persist without triggering render cycles.</li>
        </ul>
      </div>

      <pre>{`// Basic pattern:
const ref = useRef(initialValue)
ref.current = newValue 
<input ref={myInputRef} />
myInputRef.current?.focus()
const renders = useRef(0)
renders.current++
`}</pre>
    </div>
  );
}