import Sketch from "@/components/Sketch";
import { LOOP, WORKFLOWS } from "@/data/workflows";

// The five workflows on one wobbly line, and the dashed way back from the last to the first (2 Jan 2027): the map at the top of
// /how-i-build's workflows, so a reader has the whole shape before the first step. Ink and pencil only: the red is kept for the
// checks and the people on the flows under it. Words come from data/workflows.ts, so the markdown copy prints what is drawn.

const label = (i: number) => `${i + 1} ${WORKFLOWS[i].short}`;
const WIDE = [20, 158, 306, 460, 602];
const TALL = [10, 72, 146, 230, 306];
const chevron = (x: number, y: number) => `M${x - 4} ${y - 4.5} L${x + 2} ${y} L${x - 4} ${y + 4.5}`;

export default function LoopSketch() {
  return (
    <Sketch label={LOOP.label}>
      <svg className="sketch-wide" viewBox="0 0 660 122" aria-hidden="true" fontSize="14">
        <path className="ink" d="M20 26 C170 23 330 29 480 26 C530 25 570 27 602 26" />
        {WIDE.slice(0, -1).map((x, i) => (
          <path key={x} className="ink" d={chevron((x + WIDE[i + 1]) / 2, 26)} />
        ))}
        {WIDE.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="26" r="5" className="dot" />
            <text x={x - 6} y="52">{label(i)}</text>
          </g>
        ))}
        <path className="lane back" d="M622 64 C618 92 560 92 480 91 C330 89 180 93 90 91 C40 90 22 84 20 68" />
        <path className="ink" d="M14.5 75 L20 66 L26 74.5" />
        <text x="330" y="114" textAnchor="middle" fontSize="12.5" className="dim">{LOOP.back}</text>
      </svg>
      <svg className="sketch-tall" viewBox="0 0 350 112" aria-hidden="true" fontSize="11">
        <path className="ink" d="M10 20 C90 18 170 22 240 20 C270 19 290 21 308 20" />
        {TALL.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="20" r="4.5" className="dot" />
            <text x={x - 5} y="42">{label(i)}</text>
          </g>
        ))}
        <path className="lane back" d="M322 52 C318 78 270 77 220 76 C150 75 90 78 50 76 C20 75 11 70 10 56" />
        <path className="ink" d="M5 62 L10 54 L15.5 61.5" />
        <text x="172" y="99" textAnchor="middle" fontSize="11.5" className="dim">{LOOP.back}</text>
      </svg>
    </Sketch>
  );
}
