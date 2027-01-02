import { Inline } from "@/components/Prose";
import { SKILL_GROUPS, FIGS, FINE, moreLabel, type Skill } from "@/data/how";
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
function Fine({ s }: { s: Skill }) {
  return (
    <details className="more tile-more">
      <summary>
        <span className="more-line more-label">{FINE}<span className="sr-only">: {s.title}</span></span>
        <span className="more-hint" aria-hidden="true" />
      </summary>
      <p className="skill-line">{keep(s.fine!)}</p>
    </details>
  );
}

/** What I've built on /how-i-build: each group of tiles under the job it does. */
export function SkillGroups() {
  return SKILL_GROUPS.map((g) => (
    <div key={g.id} className="skill-group" id={g.id}>
      <h3 className="skill-group-head">{g.head}</h3>
      {g.folded ? (
        // Folded: one click for the group, and each limit sits open under its tile, so no click hides inside another.
        <details className="more more-rows">
          <summary>
            <span className="more-line more-label">{moreLabel(g.rows)}</span>
            <span className="more-hint" aria-hidden="true" />
          </summary>
          <SkillRows rows={g.rows} level={4} open />
        </details>
      ) : (
        <SkillRows rows={g.rows} level={4} />
      )}
    </div>
  ));
}

export default function SkillRows({ rows, ledger = false, first, moreId, level = 3, open = false }: { rows: Skill[]; ledger?: boolean; first?: number; moreId?: string; level?: 3 | 4; open?: boolean }) {
  const Title = level === 4 ? "h4" : "h3";
  const shown = first ? rows.slice(0, first) : rows;
  const rest = first ? rows.slice(first) : [];
  const list = (items: Skill[]) => (
    <ul className={ledger ? "skills ledger" : items.length % 3 === 0 ? "skills" : items.length === 2 ? "skills pair" : "skills lead"}>
      {items.map((s) => (
        <li key={s.id} id={s.id} className="skill">
          {/* 10 Nov: the figure is drawn above the title from this attribute (globals.css), so the row's own words stay
              one title and one sentence. */}
          <Title className="skill-title" data-fig={FIGS[s.id]}>{s.title}</Title>
          <p className="skill-line">
            <Inline s={keep(s.line)} linkClass="link" />
          </p>
          {s.note && <p className="skill-line skill-note">{keep(s.note)}</p>}
          {s.fine && (open ? <p className="skill-line skill-note">{keep(s.fine)}</p> : <Fine s={s} />)}
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {list(shown)}
      {/* 10 Nov: with `first`, the rows past it sit behind one click that counts and names them; a link to a hidden row
          opens it (components/OpenOnHash.tsx). */}
      {rest.length > 0 && (
        <details className="more more-rows" id={moreId}>
          <summary>
            <span className="more-line more-label">{moreLabel(rest)}</span>
            <span className="more-hint" aria-hidden="true" />
          </summary>
          {list(rest)}
        </details>
      )}
    </>
  );
}
