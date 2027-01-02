import { Inline } from "@/components/Prose";
import { FIGS, FINE, type Skill } from "@/data/how";
import { keep } from "@/lib/text";

// What I've built (9 Nov; What I can do from v2.1, 2 Nov), on /how-i-build: one row per system, the skill in a hiring manager's words and one plain
// sentence of what I did, with its number, readable on its own; then one "Not yet" line for the gaps, in the same
// columns. No bars, no percentages, no level pills, no arrow-only links, and no red anywhere in this section. Each row
// has an id, so a DM can link one row. Words in data/how.ts (SKILLS).

// 9 Nov, late: the same rows carry How I test (data/how.ts TESTING).
// 10 Nov (his call: "how i test and what ive built look similar ... change one of them"): `ledger` lays the rows out as
// one list, figure on the left and sentence on the right; without it they are tiles.
// 2 Jan 2027 (his ask: every tool "at the fullest", and no wall of text): a tile with `fine` holds its own click. Its label
// shows as "Details" under the tile it belongs to, and names the tile for screen readers and text tools.
export function Fine({ title, fine }: { title: string; fine: string }) {
  return (
    <details className="more tile-more">
      <summary>
        <span className="more-line more-label">{FINE}<span className="sr-only">: {title}</span></span>
        <span className="more-hint" aria-hidden="true" />
      </summary>
      <p className="skill-line">{keep(fine)}</p>
    </details>
  );
}

export default function SkillRows({ rows, ledger = false, level = 3, open = false }: { rows: Skill[]; ledger?: boolean; level?: 3 | 4; open?: boolean }) {
  const Title = level === 4 ? "h4" : "h3";
  return (
    <ul className={ledger ? "skills ledger" : rows.length === 3 ? "skills three" : rows.length % 3 === 0 ? "skills" : rows.length === 2 ? "skills pair" : "skills lead"}>
      {rows.map((s) => (
        <li key={s.id} id={s.id} className="skill">
          {/* 10 Nov: the figure is drawn above the title from this attribute (globals.css), so the row's own words stay
              one title and one sentence. */}
          <Title className="skill-title" data-fig={FIGS[s.id]}>{s.title}</Title>
          <p className="skill-line">
            <Inline s={keep(s.line)} linkClass="link" />
          </p>
          {s.note && <p className="skill-line skill-note">{keep(s.note)}</p>}
          {s.fine && (open ? <p className="skill-line skill-note">{keep(s.fine)}</p> : <Fine title={s.title} fine={s.fine} />)}
        </li>
      ))}
    </ul>
  );
}
