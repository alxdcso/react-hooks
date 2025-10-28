import { useReducer, useState } from "react";

interface Todo { id: number; text: string; done: boolean }
type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add": return [...state, { id: Date.now(), text: action.text, done: false }];
    case "toggle": return state.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
    case "remove": return state.filter(t => t.id !== action.id);
    default: return state;
  }
}

export default function UseReducerDemo() {
  const [text, setText] = useState("");
  const [todos, dispatch] = useReducer(reducer, []);

  return (
    <div>
      <h2>useReducer</h2>
      <p className="small">
        <b>What:</b> State managed by a reducer <i>(state, action) → newState</i>. <br />
        <b>Why:</b> Great for complex transitions or when multiple fields change together. <br />
        <b>How:</b> <code>const [state, dispatch] = useReducer(reducer, initial)</code>.
      </p>

      <div className="card">
        <div className="row">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a task" />
          <button
            className="btn"
            onClick={() => { if (text.trim()) { dispatch({ type: "add", text }); setText(""); } }}
          >
            Add
          </button>
        </div>
        <ul>
          {todos.map(t => (
            <li key={t.id} className="row">
              <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: "toggle", id: t.id })} />
              <span style={{ textDecoration: t.done ? "line-through" : "none" }}>{t.text}</span>
              <button className="btn" style={{ marginLeft: "auto" }} onClick={() => dispatch({ type: "remove", id: t.id })}>Remove</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Single source of truth:</b> All updates funneled through <code>dispatch</code>.</li>
          <li><b>Predictability:</b> Pure reducer → same inputs produce same output.</li>
          <li><b>Readability:</b> Actions name <i>intent</i> (e.g., <code>\"toggle\"</code>), not implementation.</li>
          <li><b>Testability:</b> Reducers are plain functions — easy to unit test.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Typed actions (TS):</b>
            <pre>{`type Action = { type: "add"; text: string } | { type: "toggle"; id: number }`}</pre>
          </li>
          <li>
            <b>Lazy init:</b>
            <pre>{`function init(raw: string[]) { return raw.map((t, i) => ({ id: i, text: t, done: false })) }
const [state, dispatch] = useReducer(reducer, ["a","b"], init)`}</pre>
          </li>
          <li>
            <b>Action creators:</b>
            <pre>{`const add = (text: string): Action => ({ type: "add", text })`}</pre>
          </li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Do not mutate:</b> Always return new arrays/objects from the reducer.</li>
          <li><b>Side effects:</b> Keep reducer pure; do effects in <code>useEffect</code> or thunks.</li>
          <li><b>When to prefer useReducer over useState?</b> When state logic is complex or actions come from many places.</li>
        </ul>
      </div>
    </div>
  );
}