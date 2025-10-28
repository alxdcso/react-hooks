import { useState } from "react";
import UseStateDemo from "./demos/UseStateDemo.tsx";
import UseEffectDemo from "./demos/UseEffectDemo.tsx";
import UseRefDemo from "./demos/UseRefDemo";
import UseMemoDemo from "./demos/UseMemoDemo";
import UseCallbackDemo from "./demos/UseCallbackDemo";
import UseReducerDemo from "./demos/UseReducerDemo";
import UseContextDemo from "./demos/UseContextDemo";
import UseImperativeHandleDemo from "./demos/UseImperativeHandleDemo";
import UseTransitionDemo from "./demos/UseTransitionDemo";
import UseDeferredValueDemo from "./demos/UseDeferredValueDemo";

const demos = [
  { id: "useState", label: "useState", Comp: UseStateDemo },
  { id: "useEffect", label: "useEffect", Comp: UseEffectDemo },
  { id: "useRef", label: "useRef", Comp: UseRefDemo },
  { id: "useMemo", label: "useMemo", Comp: UseMemoDemo },
  { id: "useCallback", label: "useCallback", Comp: UseCallbackDemo },
  { id: "useReducer", label: "useReducer", Comp: UseReducerDemo },
  { id: "useContext", label: "useContext", Comp: UseContextDemo },
  { id: "useImperativeHandle", label: "useImperativeHandle", Comp: UseImperativeHandleDemo },
  { id: "useTransition", label: "useTransition", Comp: UseTransitionDemo },
  { id: "useDeferredValue", label: "useDeferredValue", Comp: UseDeferredValueDemo },
] as const;

export default function App() {
  const [active, setActive] = useState<typeof demos[number]["id"]>("useState");
  const Active = demos.find((d) => d.id === active)!.Comp;
  return (
    <div className="container">
      <aside className="sidebar">
        <h1>React Hooks</h1>
        <div className="nav" style={{ marginTop: 12 }}>
          {demos.map((d) => (
            <button key={d.id} className={"" + (active === d.id ? " active" : "")} onClick={() => setActive(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
      </aside>
      <main className="content">
        <Active />
      </main>
    </div>
  );
}