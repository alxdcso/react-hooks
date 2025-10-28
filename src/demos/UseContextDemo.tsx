import React, { createContext, useContext, useState } from "react";

const ThemeCtx = createContext<{ theme: "light" | "dark"; toggle: () => void }>({
  theme: "light",
  toggle: () => {},
});

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>;
}

function ThemePanel() {
  const { theme, toggle } = useContext(ThemeCtx);
  return (
    <div
      className="card"
      style={{
        background: theme === "dark" ? "#0f172a" : "#f8fafc",
        color: theme === "dark" ? "#e2e8f0" : "#0f172a",
      }}
    >
      <div>Theme is <b>{theme}</b></div>
      <button className="btn" onClick={toggle} style={{ marginTop: 8 }}>
        Toggle theme
      </button>
    </div>
  );
}

export default function UseContextDemo() {
  return (
    <div>
      <h2>useContext</h2>

      <p className="small">
        <b>What:</b> <code>useContext</code> lets components read and subscribe to a shared value from the nearest matching
        <code> &lt;Context.Provider&gt;</code>.<br />
        <b>Why:</b> It removes the need to pass props through many layers ("prop drilling").<br />
        <b>How:</b> <code>const value = useContext(MyContext)</code>.
      </p>

      <ThemeProvider>
        <ThemePanel />
      </ThemeProvider>

      {/* Key concepts */}
      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Provider → Consumer:</b> The Provider defines the value; any descendant can read it with <code>useContext</code>.</li>
          <li><b>Reactivity:</b> All consumers re-render when the context value changes.</li>
          <li><b>Scope:</b> Each Provider instance creates its own isolated context tree.</li>
          <li><b>Default value:</b> Used only if no Provider exists above in the component tree.</li>
        </ul>
      </div>

      {/* Common patterns */}
      <div className="card">
        <div className="small"><b>Common patterns:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Custom hook wrapper:</b> Create your own hook for cleaner code:
            <pre>{`function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}`}</pre>
          </li>
          <li>
            <b>Split contexts:</b> Separate state and actions for fewer re-renders:
            <pre>{`const ThemeStateCtx = createContext<"light" | "dark">("light");
const ThemeActionCtx = createContext<() => void>(() => {});`}</pre>
          </li>
          <li>
            <b>Memoize context value:</b> If your value object changes often, wrap it in <code>useMemo</code> to prevent unnecessary renders.
          </li>
        </ul>
      </div>

      {/* Gotchas & FAQs */}
      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li>
            <b>Forgetting Provider:</b> Components outside a Provider use the default context value (often empty or no-op).
          </li>
          <li>
            <b>Performance:</b> Every context change re-renders all consumers — use multiple contexts to limit updates.
          </li>
          <li>
            <b>Alternatives:</b> For lightweight prop sharing, you can pass props directly; don’t overuse context.
          </li>
          <li>
            <b>Testing:</b> Wrap tested components with the Provider and pass mock values.
          </li>
          <li>
            <b>React.memo doesn’t prevent context re-renders:</b> Even memoized children re-render if context changes.
          </li>
        </ul>
      </div>

      <pre>{`// Basic pattern
const MyCtx = createContext(defaultValue)
function Provider({ children }) {
  const value = useValue()
  return <MyCtx.Provider value={value}>{children}</MyCtx.Provider>
}
function Child() {
  const value = useContext(MyCtx)
}`}</pre>
    </div>
  );
}