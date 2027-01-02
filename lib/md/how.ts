// The page /how-i-build as markdown, served at /how-i-build.md, top to bottom in page order: what shows first, then
// what each click opens. Each chart and drawing is written out as the sentence its aria-label reads, and the red pen
// is written out (what is struck, what is circled), so nothing is only a picture. tests/how.test.mjs checks every block
// and number against the built page.

import { HOW, AGENTS, SPLIT, HABITS, HELD, FAILURES, PIPELINE_STEPS, CAMPAIGNS, TESTING, NERD, FREE_CHECK, INBOX, LIVE, CONTACT, VISUAL, logSummary, shortDate, stageHead, FIGS, FINE, type Skill, type Story } from "@/data/how";
import { WORKFLOWS, LOOP, FLOW_KEY, KIND_WORD, ALSO_BUILT, WATCH, methodHead, type FlowStep, type Workflow } from "@/data/workflows";
import { ME, PHOTO } from "@/data/portfolio";
import { PROOF } from "@/data/proof";
import { abs, mdHref } from "@/lib/site";
import { para, list, link, image, pen } from "@/lib/md/format";
import { claygentLabel, bounceLabel } from "@/components/HowCharts";
import { proofMarkdown } from "@/lib/md/proof";

/** Site links to their markdown copies; anchors on this page to their full address. */
const href = (h: string) => (h.startsWith("#") ? abs(`/how-i-build${h}`) : mdHref(h));
const md = (s: string) => s.replace(/\]\(([/#][^)]*)\)/g, (_, h: string) => `](${href(h)})`);
const bare = (s: string) => s.replace(/\s*[↑↓→↗]$/, "");
const CHART: Record<string, () => string> = { claygent: claygentLabel, bounces: bounceLabel };

/** One tile: its name, its words, then what its click opens. lib/md/home.ts prints the same. */
export const tileMarkdown = (s: Skill) => `**${s.title}**${FIGS[s.id] ? ` (${FIGS[s.id]})` : ""}: ${s.line}${s.note ? ` ${s.note}` : ""}${s.fine ? ` ${FINE}: ${s.fine}` : ""}`;

/** One step of a workflow: its name, who or what does it, its number, its line, then what its click opens. */
const stepMarkdown = (s: FlowStep) =>
  [`**${s.name}.** ${KIND_WORD[s.kind] ? `${KIND_WORD[s.kind]}: ` : ""}${s.by}.`, s.fig && `**${s.fig}.**`, s.line, s.note, s.fine && `${FINE}: ${s.fine}`].filter(Boolean).join(" ");

/** One workflow (components/Flow.tsx): what starts it, its steps in order, what came out. */
const flow = (w: Workflow, i: number) => [
  `### ${i + 1}. ${w.head}`,
  para(w.starts),
  w.steps.map((s, k) => `${k + 1}. ${stepMarkdown(s)}`).join("\n"),
  ...(w.result ? [para(`**${w.result.fig}.** ${w.result.line}${w.result.fine ? ` ${FINE}: ${w.result.fine}` : ""}`)] : []),
  ...(w.id === "inbox-fleet" ? fleet() : w.id === "built-replies" ? onItsOwn() : []),
];

/** Under workflow 3: the credit, then the inbox bot stage by stage, its drawing as its reading. */
const fleet = () => [
  para(INBOX.creditShort),
  `#### ${INBOX.summary}`,
  para(INBOX.lead),
  para(INBOX.credit),
  para(`Drawing: ${INBOX.label}`),
  para(pen(INBOX.note)),
  para(INBOX.caption),
  INBOX.stages.map((s, i) => `${i + 1}. **${stageHead(s)}** ${s.detail}`).join("\n"),
  para(INBOX.never),
];

/** A story's four parts, as its click opens them. */
const parts = (s: Story) => [
  para(`**What broke:** ${md(s.broke)}`),
  para(`**How I found it:** ${md(s.found)}`),
  para(`**How I proved the fix:** ${md(s.tested)}`),
  para(`**What it changed:** ${md(s.changed)}`),
];

/** components/sketches/OnItsOwn.tsx (3 Nov): the click under the agents lines, both columns in the order they play (the
    page shows them all; the motion only reveals them), the red written out (its one red is the person's head), then the
    caption. */
function onItsOwn(): string[] {
  return [
    `#### ${VISUAL.clicks[SPLIT.id]}`,
    para(`Drawing: ${AGENTS.label}`),
    para(pen(AGENTS.note)),
    ...AGENTS.lines.map(para),
    `##### ${SPLIT.heads.bots}`,
    list(SPLIT.bots),
    `##### ${SPLIT.heads.person}`,
    para(`*The "${SPLIT.heads.person}" head is in red on the page.*`),
    list(SPLIT.person.map((c) => `**${c.call}**${c.why ? `: ${c.why}` : ""}`)),
    para(SPLIT.note),
  ];
}

/** components/sketches/FreeCheckFirst.tsx (3 Nov): the funnel under Clay in depth, each row's name, line and number, the
    red cut written out, each caveat beside its number, then the bounce row. Since 3 Nov late, lib/md/home.ts prints it
    in the Precise Leads entry too, where the page draws it. There its head is bold, not a heading (review, 3 Nov: as
    ##### it put the entry's tile and stack under the funnel for an agent that splits the file by headings; on the page
    the head sits inside its figure). */
export function freeCheck(head: "heading" | "bold" = "heading"): string[] {
  const F = FREE_CHECK;
  const cut = F.rows.find((r) => r.cut);
  const R = F.result;
  return [
    head === "bold" ? para(`**${F.head}**`) : `##### ${F.head}`,
    para(`Drawn as bars, each to scale of the first row's ${F.rows[0].value}${cut ? `; the ${cut.value} cut is hatched in red` : ""}.`),
    F.rows.map((r, i) => `${i + 1}. **${r.name}** (${r.sub}): ${r.value}${r.note ? `. ${r.note}` : ""}`).join("\n"),
    para(`**${R.name}** (${R.sub}): ${R.lines.join("; ")}. ${R.note}`),
  ];
}

/** A failure's chart, caption and four parts, under a heading of `level`, its click a level below. */
const story = (s: Story, level: number) => {
  const v = VISUAL.stories[s.id as keyof typeof VISUAL.stories];
  return [
    `${"#".repeat(level)} ${v.head}`,
    para(`Chart: ${CHART[s.id]()}`),
    para(v.caption),
    ...v.lines.map(para),
    para(v.checked),
    ...(v.limit ? [para(v.limit)] : []),
    `${"#".repeat(level + 1)} ${VISUAL.clicks[s.id]}`,
    ...parts(s),
  ];
};

/** A red-pen line written out: what shows, then what is struck and what is circled. */
const penLine = (x: { struck?: string; now: string; rest?: string }) => {
  const shown = `${x.struck ? `${x.struck} → ` : ""}${x.now}${x.rest ?? ""}`;
  const marks = `${x.struck ? ` Struck through in red: ${x.struck}.` : ""} Underlined in red: ${x.now}.`;
  return para(`${shown}.${marks}`);
};

/** 9 Nov: the held list, the first story, in the shape the page draws it; the card in full under its click. */
const held = () => [
  `#### ${HELD.head}`,
  penLine(HELD.exhibit),
  para(HELD.caught),
  para(HELD.checked),
  `##### ${VISUAL.clicks["held-list"]}`,
  proofMarkdown(PROOF["held-list"], "full", { level: 6, links: false, href }),
];

export function howMarkdown(): string {
  const K = VISUAL.kickers;
  return [
    // 3 Nov (the AI-friendly audit): the photo opens the page, as on it, and the title line says whose page this is and
    // where it lives, as a post's copy does: handed to a model on its own, this copy never named him.
    PHOTO ? para(image(PHOTO.alt, abs(PHOTO.src))) : "",
    para(`*${HOW.kicker}*`),
    `# ${HOW.headline}`,
    para(`*${HOW.title}*. By ${ME.name}. Web page: ${abs("/how-i-build")}`),
    ...HOW.sub.map(para),
    para(HOW.reference),
    para(CONTACT.where),
    ...(VISUAL.heroLinks.length ? [list(VISUAL.heroLinks.map((l) => link(bare(l.label), href(l.href))))] : []),

    `## ${K.workflows}`,
    `### ${CAMPAIGNS.head}`,
    list(CAMPAIGNS.rows.map((s) => md(tileMarkdown(s)))),
    para(`Drawing: ${LOOP.label} Under the way back: ${LOOP.back}.`),
    para(`On each workflow, a dot: ${FLOW_KEY.auto}. A red bar across the line: ${FLOW_KEY.check}. Circled in red: ${FLOW_KEY.person}.`),
    ...WORKFLOWS.flatMap(flow),
    `### ${NERD.summary}`,
    para(`Drawing: ${PIPELINE_STEPS.label}`),
    para(pen(PIPELINE_STEPS.note)),
    para(NERD.caption),
    PIPELINE_STEPS.steps.map((s, i) => `${i + 1}. **${s.name}${s.gate ? " (gate)" : ""}.** ${s.what} Check: ${s.check}`).join("\n"),
    `#### ${NERD.clayHead}`,
    // 3 Nov: the free check figure sits under the heading, before the list, as on the page.
    ...freeCheck(),
    list(NERD.clay.map(md)),

    // 2 Jan 2027: how he works, five steps, each with the story that shows it.
    `## ${K.failures}`,
    `### ${methodHead("code")}`,
    ...story(FAILURES.stories.find((s) => s.id === "claygent")!, 4),
    `### ${methodHead("sample")}`,
    ...held(),
    `### ${methodHead("replay")}`,
    ...HABITS.flatMap((h) => {
      return [
        `#### ${h.head}`,
        penLine(h.exhibit),
        ...h.lines.map(para),
        para(h.link ? `${h.checked} · ${link(h.link.label, href(h.link.href))}` : h.checked),
        ...(h.story ? [`##### ${VISUAL.clicks[h.story.id]}`, para(h.limit), ...parts(h.story)] : []),
      ];
    }),
    `### ${methodHead("watch")}`,
    penLine(WATCH.exhibit),
    para(WATCH.line),
    `#### ${VISUAL.clicks["how-i-test"]}`,
    list(TESTING.map((s) => `**${s.title}**${FIGS[s.id] ? ` (${FIGS[s.id]})` : ""}: ${md(s.line)}`)),
    list(NERD.testing.map(md)),
    `### ${methodHead("mistake")}`,
    ...story(FAILURES.stories.find((s) => s.id === "bounces")!, 4),

    `## ${K.also}`,
    list(ALSO_BUILT.map((s) => md(tileMarkdown(s)))),

    `## ${K.live}`,
    list(
      LIVE.items.map(
        (l) =>
          `${link(l.label, href(l.href))}${l.code || l.text ? `: ${l.code ? `\`${l.code}\` ` : ""}${l.text ?? ""}` : ""}${l.extra ? ` ${link(l.extra.label, href(l.extra.href))}` : ""}`,
      ),
    ),
    para(LIVE.privacy),
    `### ${logSummary()}`,
    list(LIVE.log.map((e) => `${shortDate(e.date)}: ${e.text}${e.link ? ` ${link(e.link.label, href(e.link.href))}` : ""}`)),

    `## ${K.contact}`,
    para(CONTACT.ask),
    para(link(ME.email, `mailto:${ME.email}`)),
    para(CONTACT.results),
    para(CONTACT.where),
    para(
      [link("LinkedIn", ME.linkedin), link("GitHub", ME.github), link("Résumé (PDF)", abs("/resume.pdf")), link("Home", mdHref("/")), link("Writing", mdHref("/writing"))].join(" · "),
    ),
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}
