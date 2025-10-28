import { forwardRef, useImperativeHandle, useRef } from "react";

export type FancyInputHandle = { focus: () => void; clear: () => void };

const FancyInput = forwardRef<FancyInputHandle, {}>(function FancyInput(_, ref) {
  const inner = useRef<HTMLInputElement | null>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inner.current?.focus(),
    clear: () => { if (inner.current) inner.current.value = ""; }
  }));
  return <input ref={inner} placeholder="Imperative methods exposed via ref" />;
});

export default function UseImperativeHandleDemo() {
  const inputRef = useRef<FancyInputHandle | null>(null);

  return (
    <div>
      <h2>useImperativeHandle</h2>
      <p className="small">
        <b>What:</b> Customize the instance value exposed to parent refs.<br />
        <b>Why:</b> Offer a minimal imperative API when necessary (focus, scroll, select).<br />
        <b>How:</b> <code>useImperativeHandle(ref, create, deps)</code> with <code>forwardRef</code>.
      </p>

      <div className="card row">
        <FancyInput ref={inputRef} />
        <button className="btn" onClick={() => inputRef.current?.focus()}>Focus</button>
        <button className="btn" onClick={() => inputRef.current?.clear()}>Clear</button>
      </div>

      <div className="card">
        <div className="small"><b>Key concepts:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Encapsulation:</b> Expose only what the parent needs — not the whole DOM node.</li>
          <li><b>Declarative-first:</b> Prefer props/state; use imperative handles only for escape hatches.</li>
          <li><b>Stable API:</b> Memoize methods or keep them stable so parents don’t break.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Patterns & Tips:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>forwardRef:</b> Required to pass the ref to the child.</li>
          <li><b>Minimal surface:</b> e.g., expose <code>focus()</code> not the raw input element.</li>
          <li><b>Deps:</b> If methods depend on props/state, list them in the third arg of <code>useImperativeHandle</code>.</li>
        </ul>
      </div>

      <div className="card">
        <div className="small"><b>Gotchas & FAQs:</b></div>
        <ul className="small" style={{ marginTop: 8 }}>
          <li><b>Not for data flow:</b> Don’t pass data via imperative APIs; keep data declarative via props/context.</li>
          <li><b>Ref nullability:</b> Always null-check: <code>ref.current?.method()</code>.</li>
        </ul>
      </div>
    </div>
  );
}