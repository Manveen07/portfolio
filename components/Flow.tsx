import { Circle } from "@/components/Pen";
import { Fine } from "@/components/SkillRows";
import { keep, keepDay } from "@/lib/text";
import { FLOW_KEY, KIND_WORD, type FlowStep, type StepKind, type Workflow } from "@/data/workflows";

// One GTM workflow on /how-i-build, drawn as a flow (2 Jan 2027): what starts it, its steps on one hand-drawn line, and what
// came out. Real text, so every step can be linked, read aloud and opened; the line and its marks are drawn by app/globals.css
// (the .flow rules). A dot runs by itself. A red bar across the line is a check: what fails stops there. A name circled in red is
// a person's call, as in the inbox fleet's drawing. Each mark is said in words too, so nothing rests on colour.
// Words in data/workflows.ts; lib/md/how.ts prints the same.

const whole = (s: string) => keepDay(keep(s));

/** The red bar across the line, drawn by hand. */
function Bar() {
  return (
    <svg className="flow-bar" viewBox="0 0 28 12" aria-hidden="true">
      <path d="M2 7.5 C8 4.5 18 8.5 26 4.5" />
    </svg>
  );
}

function Step({ s }: { s: FlowStep }) {
  return (
    <li id={s.id} className={`step step-${s.kind}`}>
      {s.kind === "check" && <Bar />}
      <div className="step-do">
        <h4 className="step-name">{s.kind === "person" ? <Circle>{s.name}</Circle> : s.name}</h4>
        <p className="step-by">
          {KIND_WORD[s.kind] && <span className={s.kind === "person" ? "sr-only" : "step-kind"}>{KIND_WORD[s.kind]}: </span>}
          {s.by}
        </p>
      </div>
      <div className="step-proof">
        {s.fig && <p className="step-fig">{whole(s.fig)}</p>}
        {s.line && <p className="step-line">{whole(s.line)}</p>}
        {s.note && <p className="step-line step-note">{whole(s.note)}</p>}
        {s.fine && <Fine title={s.name} fine={s.fine} />}
      </div>
    </li>
  );
}

export default function Flow({ w, n, children }: { w: Workflow; n: number; children?: React.ReactNode }) {
  return (
    <article id={w.id} className="flow">
      <h3 className="flow-head">
        {n}. {w.head}
      </h3>
      <p className="flow-start">{w.starts}</p>
      <ol className="flow-steps" role="list">
        {w.steps.map((s) => (
          <Step key={s.id} s={s} />
        ))}
      </ol>
      {w.result && (
        <div id={w.result.id} className="flow-result">
          <p className="step-fig">{whole(w.result.fig)}</p>
          <p className="step-line">{whole(w.result.line)}</p>
          {w.result.fine && <Fine title={w.result.fig} fine={w.result.fine} />}
        </div>
      )}
      {children}
    </article>
  );
}

/** What the three marks mean, once, above the first flow. */
export function FlowKey() {
  return (
    <ul className="flow-key" role="list">
      {(Object.keys(FLOW_KEY) as StepKind[]).map((k) => (
        <li key={k} className={`key-${k}`}>
          {k === "check" && <Bar />}
          {k === "person" ? <Circle>{FLOW_KEY[k]}</Circle> : FLOW_KEY[k]}
        </li>
      ))}
    </ul>
  );
}
