import { useState } from "react";

export default function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div>
      <h2>useState</h2>
      <p className="small">
        <b>What:</b> Local state for function components. <br />
        <b>Why:</b> Track values that
        change over time (inputs, toggles, counters). <b>How:</b> <br />
        <code>const [value, setValue] = useState(initial)</code>.
      </p>
      <div className="card">
        <div className="row">
          <button className="btn" onClick={() => setCount((c) => c - 1)}>
            -1
          </button>
          <div style={{ width: 60, textAlign: "center", fontWeight: 700 }}>{count}</div>
          <button className="btn" onClick={() => setCount((c) => c + 1)}>
            +1
          </button>
          <button className="btn" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>

      <div className="card">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
        />
        <div className="small" style={{ marginTop: 8 }}>
          Hello, <b>{name || "stranger"}</b> 👋
        </div>
      </div>

      <div className="card">
        <div className="small"><b>Cheat-sheet:</b> essentials you’ll use daily</div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Initialize:</b>{" "}
            <code>const [state, setState] = useState(initial)</code> (value or function).
          </li>
          <li>
            <b>Update:</b>{" "}
            <code>setState(next)</code> or <code>setState(prev =&gt; compute(prev))</code>.
          </li>
          <li>
            <b>Render:</b> changing state triggers a re-render; updates are batched.
          </li>
          <li>
            <b>Per component instance:</b> each component call has its own state slot(s).
          </li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Patterns:</b> when to use which form</div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Functional updates</b> (recommended when next state depends on previous):
            <pre>{`setCount(prev => prev + 1)
setCount(prev => prev + 1) // both see the latest value`}</pre>
          </li>
          <li>
            <b>Lazy initialization</b> (expensive initial compute run once):
            <pre>{`const [value] = useState(() => expensiveInit())`}</pre>
          </li>
          <li>
            <b>Immutable updates</b> for objects/arrays (don’t mutate):
            <pre>{`setUser(prev => ({ ...prev, age: prev.age + 1 }))
setTags(prev => [...prev, "new"])
setTags(prev => prev.filter(t => t !== "old"))`}</pre>
          </li>
          <li>
            <b>Derived state</b>: compute from existing state instead of storing duplicates.
            <pre>{`const fullName = user.first + " " + user.last // don't store fullName`}</pre>
          </li>
          <li>
            <b>Lifting state up</b>: place state in the closest common parent when siblings need it.
          </li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b> common pitfalls explained</div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>“Why didn’t my state change immediately?”</b> Updates are asynchronous & batched.
            Read the latest value in effects or use the functional form.
          </li>
          <li>
            <b>“Can I mutate and then set the same object?”</b> Avoid mutations. Always create a new object/array.
          </li>
          <li>
            <b>“Multiple setState in one handler?”</b> Use functional updates to avoid stale values.
          </li>
          <li>
            <b>“Where do I put fetch results?”</b> Keep data in state; perform the fetch in <code>useEffect</code>,
            then call <code>setState</code> when it resolves.
          </li>
          <li>
            <b>“State vs ref vs memo?”</b> State triggers re-renders; refs store mutable values without re-render;
            memo caches computations.
          </li>
        </ul>
      </div>

      <pre>{`const [value, setValue] = useState(initial)
setValue(prev => compute(prev)) // use the callback form when next state depends on previous

// Object state (immutable)
setUser(prev => ({ ...prev, age: prev.age + 1 }))

// Array state (immutable)
setTags(prev => [...prev, "new"])
setTags(prev => prev.filter(t => t !== "old"))

// Lazy initializer
const [valueOnce] = useState(() => expensiveCompute())

// Avoid duplicated sources of truth: prefer derived state.
`}</pre>
    </div>
  );
}