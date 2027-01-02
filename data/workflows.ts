// The five GTM workflows on /how-i-build, in the order a campaign runs (2 Jan 2027).
// Manveen, 2 Jan 2027: "how i build should be focuse on gtm workflows and how i work". Until then the page was twenty tool
// tiles in five groups. The tools are steps of the workflows now, and each keeps its best number.
//
// Rules for every string (data/how.ts holds the rest):
// - A step is here only if it runs or ran as written. The timed follow-up sender is off, so it isn't a step. The gate on the
//   Claygent segments is merged and not live, so it is in a story, never on a flow.
// - `kind` says who moves it on. auto: runs by itself. check: what fails stops there. person: a person decides.
// - The number comes first, then one short line; how it was counted and what it can't show sit in `fine`, one click away, and
//   a limit that changes what the number means stays in view.
// - "After", never "because", where the record shows only timing. No client is named or hinted at.
// His private table holds the source of each number; the comments name what each line must not say.

import type { Skill } from "./how";

export type StepKind = "auto" | "check" | "person";

export type FlowStep = {
  id: string;
  /** What happens at this step, as an action. */
  name: string;
  /** What does it: the tool, or the person. */
  by: string;
  kind: StepKind;
  /** The step's best number, in a few words. */
  fig?: string;
  line?: string;
  note?: string;
  /** How it was counted and what it can't show, behind the step's own "Details" click. */
  fine?: string;
};

export type Workflow = {
  id: string;
  /** Its name in the overview drawing. */
  short: string;
  head: string;
  starts: string;
  steps: FlowStep[];
  /** Where the line ends: what came out, with its number. */
  result?: { id: string; fig: string; line: string; fine?: string };
};

export const WORKFLOWS: Workflow[] = [
  {
    id: "built-find",
    short: "find",
    head: "Find the right people",
    starts: "Starts with who a client sells to.",
    steps: [
      // 41,204 found, 1 to 29 Dec; a company counts once per client, imported old lists left out. Its `fine` is his own line,
      // word for word. Never "daily": it runs on his PC and missed days.
      {
        id: "skill-finder",
        name: "Find companies",
        by: "my lead finder",
        kind: "auto",
        fig: "41,000+ companies found in December",
        fine: "My lead finder searches for companies that fit each of my agency's clients. From 1 to 29 December it found 41,000+ companies, qualified 11,000 and turned up 1,000+ verified work emails.",
      },
      // 11,037 qualified. The test: 114 agreed, 7 unsure, 0 called wrong; what it missed stays in view (three blind readers of
      // three, 2 Jan 2027: the clean half alone overclaims).
      {
        id: "step-fit",
        name: "Read each website for fit",
        by: "an AI judge",
        kind: "check",
        fig: "11,000 qualified in December",
        line: "It's strict: a separate AI called none of its 121 passes wrong, but it missed about half the good ones.",
        fine: "One client's test, 617 rows. The separate AI agreed with 114 of the 121 and was unsure about 7. No person has marked a sample yet.",
      },
      // 98 source tests on 6 Dec, 25 at the bar. 173 of 13,305 checked companies in the lane on 2 Jan (1.3%).
      {
        id: "test-signals",
        name: "Look for a reason to write now",
        by: "buying signals",
        kind: "auto",
        fig: "98 signal tests, 25 passed",
        line: "Hiring, new leaders, running ads.",
        fine: "Two AI readers, blind to each other, graded 98 small tests of signal sources. About 1 in 100 companies has a live signal, and it moves to the front of the line. A signal decides who to write to first; it has shown no clear difference between won and lost deals yet.",
      },
      // SOURCES.md row 31: 2.74% then 0.73%, to one decimal; "after", never "because". It runs here, after the fit check and right
      // before the paid email lookup (the lead finder's own order); on the one market below it ran first.
      {
        id: "skill-deliverability",
        name: "Skip servers that bounce",
        by: "a free DNS lookup",
        kind: "check",
        fig: "Bounces 2.7% to 0.7%",
        line: "After this check. A teammate's lists fell a little too.",
        fine: "Lists I loaded before 16 September bounced 2.7%, and those loaded in the month after, 0.7%. On one client's later lists, 0.9% bounced (47 of 5,374 leads, 16 October to 11 December). The check runs before any paid email lookup.",
      },
      // 17,164 of 22,491 looked up, 1 Oct to 2 Jan.
      {
        id: "skill-emails",
        name: "Find buyers and their emails",
        by: "several providers, each capped",
        kind: "check",
        fig: "Verified emails for 17,000+ people",
        line: "76% of those looked up.",
        fine: "October to December. The mail-server check had already taken some people out before the 76% was counted. An address is refused unless it is verified and matches the right person at the right company.",
      },
      // 121 saved runs, 2 Oct to 9 Dec: 295 of the 426 on do-not-contact lists.
      {
        id: "skill-listcheck",
        name: "Check the list",
        by: "a script, and a person reads a sample",
        kind: "check",
        fig: "426 people stopped",
        line: "Do-not-contact, just contacted, or in another campaign.",
        fine: "Counted in 121 saved runs, 2 October to 9 December. 295 of the 426 were on do-not-contact lists.",
      },
    ],
    // SOURCES.md rows 11, 13, 17 and 18. One batch, never a rate. "checked 24,506", never "qualified".
    result: {
      id: "skill-clay",
      fig: "One market: 34,044 companies to 12,030 verified emails",
      line: "A free check cut 28% of it before I spent a credit.",
      fine: "One batch. The list came from Clay's search and trade-show directories for 0 data credits; the free mail-server check cut 28%; then Claygent checked 24,506 at about 0.18 credits each. Three of its five segments cleared my bar only after I relabelled borderline companies; the other two missed it and still ran.",
    },
  },
  {
    id: "built-send",
    short: "launch",
    head: "Write and launch safely",
    starts: "Starts with a list that passed.",
    steps: [
      // True of per-lead writing only, so "for one lead" stays. 29 of 31 planted variants, 12 Oct.
      {
        id: "step-write",
        name: "Write the emails",
        by: "AI writers",
        kind: "auto",
        line: "A personal email is rejected if a name or number isn't in its research.",
        fine: "That check covers emails AI writes for one lead. In templates, each line gets a few wordings, so the same email doesn't go out to everyone; a separate judge drops the ones that change the meaning, and caught 29 of 31 planted ones.",
      },
      // Never "before they went out": some of those versions were never sent. His own uploads only.
      {
        id: "step-reads",
        name: "Read them cold",
        by: "rule checks, fresh AI readers",
        kind: "check",
        fig: "2,195 of 7,819 email versions refused",
        line: "On my own uploads, both pass or a named person signs off.",
        fine: "Refused at least once, that is. The 7,819 versions were written for about 3,200 people, and some were never sent. My scripts can't upload, start or resume a campaign until both pass, or a named person overrules one.",
      },
      {
        id: "step-overrule",
        name: "Overrule the AI",
        by: "a named person",
        kind: "person",
        line: "My AI copy reviewer picked the same version as a person in only 22 of 41 pairs.",
        fine: "This reviewer isn't one of step 2's readers, and it can't stop a send. Some of the 41 picks follow a person's stated rule.",
      },
      // The 13 came from his first check on 30 Oct, before the scheduled job existed, and were removed by hand.
      {
        id: "skill-exclusions",
        name: "Keep a client's customers out",
        by: "a daily HubSpot sync",
        kind: "check",
        fig: "13 live leads removed",
        line: "Found on my first check.",
        fine: "All 13 leads came out of live campaigns; 5 had already been emailed. An n8n sync now keeps excluded companies out. It matches on the exact company domain and covers email only.",
      },
      // 90 uploads, 34 campaigns, 28 Oct to 11 Dec; no lead total. 942 of the 1,341 landed (the campaign's own read-back). About 50 drafts, May to Sept.
      {
        id: "skill-launch",
        name: "Load it, then read it back",
        by: "a script",
        kind: "auto",
        fig: "34 campaigns read back",
        line: "It showed 399 of one upload's 1,341 leads were cut off.",
        fine: "Counted 28 October to 11 December. That upload hit the sending tool's lead limit. A campaign loads as a draft. An earlier tool of mine turned client sequences into draft campaigns, about 50 of them from May to September.",
      },
      // His yes, 2 Jan 2027: campaign and mailbox only. Not a log of touches.
      {
        id: "skill-crm",
        name: "Stamp the CRM",
        by: "n8n to HubSpot",
        kind: "auto",
        fig: "12,000+ HubSpot contacts synced",
        line: "Campaign and sending mailbox.",
        fine: "One client's contacts. 12,172 of the 13,212 people emailed since August carry their campaign.",
      },
    ],
    // 7,738 emails to 4,960 people. Email only, exact domain.
    result: {
      id: "result-send",
      fig: "7,738 emails, none to an excluded domain by mistake",
      line: "One client, 30 October to 11 December. One went there at the client's request.",
    },
  },
  {
    id: "inbox-fleet",
    short: "inboxes",
    head: "Keep the inboxes healthy",
    starts: "Runs on a schedule, beside every campaign.",
    steps: [
      // 17,461 seed results, 414 judged (never the 436 tested). 52 distinct inboxes in 57 removals, 7 Nov to 29 Dec, recounted
      // 2 Jan 2027; 6 were one run he asked for; on 29 Dec all the campaigns touched were paused or drafts.
      {
        id: "skill-inbox",
        name: "Test and watch them",
        by: "our inbox bot, 17,461 test emails",
        kind: "check",
        fig: "571 inbox problems flagged",
        line: "52 failing inboxes came out of campaigns.",
        fine: "The bot judged 414 inboxes; 307 of the problems were later checked as cleared, which doesn't prove the bot fixed them. The test emails and the 414 cover 5 November to 26 December; the problems run from 15 October. The 52 came out from 7 November to 29 December, 6 in a run I asked for, some from paused or draft campaigns. Google failures are only reported.",
      },
      // 141 of 143 since 16 Oct, current clients, to 29 Dec. 92 of 21,775 then 4 of 16,019.
      {
        id: "step-bounces",
        name: "Log bounces, block the address",
        by: "n8n",
        kind: "auto",
        fig: "141 of the last 143 bounces logged",
        fine: "Current clients' bounces, 16 October to 29 December. 99.8% of bounced addresses are now blocked. Before 16 October, 92 of 21,775 leads loaded had already bounced once. After I blocked every old bounce, it was 4 of 16,019.",
      },
      // The bot plans and warns; a person places each order by hand, and retiring and renewing are a person's.
      {
        id: "step-buy",
        name: "Order, retire or renew",
        by: "a person, from the bot's plan",
        kind: "person",
        line: "The bot never does any of them by itself.",
        fine: "It checks each order against price ceilings, and two failed tests a week apart put an inbox on the list to retire.",
      },
    ],
    // 50 of 85. Never that the bot brought them back.
    result: {
      id: "result-inbox",
      fig: "50 of 85 slipped inboxes are back above a warm-up score of 90",
      line: "Most had slipped a few points.",
      fine: "Since mid November. I can't say what brought them back.",
    },
  },
  {
    id: "built-replies",
    short: "replies",
    head: "Handle the replies",
    starts: "Starts when a lead answers, by email or LinkedIn.",
    steps: [
      // Two facts, never one causing the other. "extended": an earlier version covered one client.
      {
        id: "skill-stop",
        name: "Pause the other channel",
        by: "an n8n sync, 4 accounts",
        kind: "auto",
        fig: "0 of 243 got another campaign email in 30 days",
        line: "Before, 19 of 431 did. I can't say the pause alone did it.",
        fine: "The 30 days after a reply, before and since mid October, campaign emails only. I run this sync and extended it from a version that covered one client. On one LinkedIn tool a person still does the stopping.",
      },
      // Never 64 or 41 of 75 as the sorter's accuracy: its own count is the first two sittings, 27 of 50.
      {
        id: "skill-sorter",
        name: "Sort the reply",
        by: "AI, in n8n",
        kind: "auto",
        fig: "Live for the agency and 4 clients",
        line: "I labelled 75 replies by hand to find its mistakes.",
        fine: "On the first 50 the sorter matched my label on 27. Of the 23 differences I was right on 14 and the sorter on 4; 3 were judgement calls and we were both wrong on 2. The other 25 mostly checked the sending tool's own labels. The fixes went in the same day.",
      },
      // Median 1.5 min, 42 of the 77 inside two minutes.
      {
        id: "skill-agents",
        name: "Draft the answer",
        by: "AI, then a rule check",
        kind: "auto",
        fig: "77 of 85 replies drafted",
        line: "More than half of those within two minutes.",
        fine: "Interested replies since 24 November. The draft goes to Slack.",
      },
      // The approval and its one live exception stay in view.
      {
        id: "agents",
        name: "Approve it",
        by: "a person, in Slack",
        kind: "person",
        line: "Usually after a rewrite.",
        note: "One exception: when a lead accepts a call time we offered, the system books it and sends the confirmation itself.",
        fine: "People rewrote 81 of the 120 drafts they sent from Slack.",
      },
      // 104 lookups, 98 people, 96 found, 20 Nov to 4 Dec, on the one copy that logs its lookups.
      {
        id: "skill-phone",
        name: "Find the phone number",
        by: "a ticked box in the sales sheet",
        kind: "auto",
        fig: "Phone numbers for 96 of 98",
        fine: "Tick the box and the number comes back, in the sending tool too. Counted on the one copy that logs its lookups, 20 November to 4 December; two more copies don't.",
      },
    ],
    result: {
      id: "result-replies",
      fig: "526 drafts for 127 people",
      line: "Since 16 October, for the agency and a client.",
      fine: "A newer draft later replaced 245 of them.",
    },
  },
  {
    id: "built-learn",
    short: "learn",
    head: "Learn, and know when it breaks",
    starts: "Starts with what came back.",
    steps: [
      // 15 Oct to 23 Dec. 431 distinct per client, 444 with repeats; the 337 and 216 are one tally of the run reports.
      {
        id: "skill-lookalike",
        name: "Find more like a good reply",
        by: "n8n and Clay",
        kind: "auto",
        fig: "431 lookalike companies",
        line: "Plus 79 people that replies pointed to.",
        fine: "From 15 October to 23 December, 101 runs found 431 companies (444 with repeats), 337 people and 216 verified emails. 28 lookalikes and 58 referred people had been emailed by then, with no interested reply yet. The 79 include stand-ins named in away messages.",
      },
      // The blind set is from 3 Nov; 260 and 1,333 of 6,000, rerun 2 Jan 2027.
      {
        id: "skill-assistant",
        name: "Compare the campaigns",
        by: "my campaign assistant",
        kind: "auto",
        fig: "55 of 55 yes replies spotted",
        line: "Another AI labelled them. Between equal versions it wrongly names a winner 4% of the time; a plain test, 22%.",
        fine: "A blind set of 214 people, and it marked no yes wrongly. The 4% and 22% come from 6,000 made-up campaigns with no real difference between versions. Nothing on record yet shows that one of its suggestions was used.",
      },
      // The n8n API (91 active, 72 with an error workflow) and the second bot's own log (666 triaged), 2 Jan 2027.
      {
        id: "skill-alerts",
        name: "Report the failures",
        by: "n8n, then a second bot",
        kind: "auto",
        fig: "381 of 666 alerts sorted without me",
        line: "72 of our 91 live workflows report their own failures.",
        fine: "They post to Slack, and a second bot sorts them. As of 2 January: 206 needed no fix, 9 it fixed and 166 matched a known problem.",
      },
      // A replay of a known miss, never "it caught".
      {
        id: "test-alerts",
        name: "Look for what went quiet",
        by: "a daily health check",
        kind: "auto",
        line: "I replayed a day our webhook had dropped a reply, and it flagged the miss.",
        fine: "It matches each day's replies and bounces to the webhook runs that received them. The day I replayed was 13 October.",
      },
      {
        id: "step-rest",
        name: "Pass me the rest",
        by: "from that bot",
        kind: "person",
        line: "285 alerts.",
        fine: "As of 2 January, an AI review had closed 265 of them with proof; 20 are still open.",
      },
    ],
  },
];

export const STEPS = WORKFLOWS.flatMap((w) => w.steps);

/** The overview drawing (components/sketches/LoopSketch.tsx): the five workflows on one line, and the way back. */
export const LOOP = {
  label: `The five workflows, in the order a campaign runs: ${WORKFLOWS.map((w, i) => `${i + 1} ${w.short}`).join(", ")}. A dashed line runs from 5 back to 1.`,
  back: "a good reply starts the next search",
};

/** What the marks on each flow mean, in the order they are drawn. */
export const FLOW_KEY: Record<StepKind, string> = {
  auto: "runs by itself",
  check: "a check that can stop it",
  person: "a person decides",
};

/** What a screen reader and the markdown copy hear in place of the drawn mark. */
export const KIND_WORD: Record<StepKind, string> = { auto: "", check: "check", person: "a person decides" };

// ── How I work: the five things home's strip names (data/portfolio.ts FIVE_HABITS), each with the story that shows it ──
export const METHOD = {
  code: "Build it in code",
  sample: "Check a sample against my bar",
  replay: "Replay old data before switching",
  watch: "Ship, then watch the runs",
  mistake: "Turn a mistake into a check",
} as const;
export const METHOD_ORDER = Object.keys(METHOD) as (keyof typeof METHOD)[];
export const methodHead = (k: keyof typeof METHOD) => `${METHOD_ORDER.indexOf(k) + 1}. ${METHOD[k]}`;

/** Step 4's own block: the suite before, the alerts after (872 on 19 Oct is the last clean count). */
export const WATCH = {
  id: "watch",
  exhibit: { now: "872 tests", rest: " passed on 19 Oct" },
  line: "My pipeline's own suite. Workflow 5 watches its n8n side.",
};

// ── Also built: real work that isn't a step of the five ──
export const ALSO_BUILT: Skill[] = [
  // The public repo: 206 of 206, rerun 2 Jan 2027. Never "clients" or "real leads".
  { id: "skill-inbound", title: "Inbound CRM demo", line: "Forms and cold-email replies land in one HubSpot, each in one queue with a written reason; sales leads get a deadline.", fine: "Made-up leads only. It also flags deals that hang on one person and opens one task for each: 23 of 23 live checks passed. 24 replies were sent twice, and the second pass wrote nothing. 206 of 206 tests pass." },
  // The public README (snapshot of 31 Oct): 60 tests and a release gate in CI. Rules code on made-up data.
  { id: "skill-python", title: "Public Python repo", line: "My public Python repo has 60 tests and a release gate in CI: [champion-move-checker](https://github.com/Manveen07/champion-move-checker)." },
  { id: "test-code", title: "n8n task tracker", line: "My own n8n task tracker has 149 tests: its JavaScript runs in Node exactly as n8n runs it, and recorded Slack clicks are replayed against the webhook." },
  // His weekday scan (home's Work section says the same); many of the posts are job posts.
  { id: "also-scan", title: "Slack scan", line: "My weekday scan of 10 Slack communities and Reddit has passed about 230 posts to sales since September.", fine: "Many of them are job posts." },
  // The post and home's card: 7 wrong of 419, no scans.
  { id: "also-drawings", title: "drawing-proof", line: "It reads engineering drawings into a quote sheet. On 23 public CAD drawings I labelled myself, no scans, its first run got 7 of its 419 values wrong." },
  // 38 daily reports, two sending domains: 3,887 and 3,175 sends. The store is never named.
  { id: "skill-warmup", title: "Online store warm-up", line: "I automated an online store's email warm-up and cleared about 19,000 dead warm-up profiles.", fine: "About 7,000 sends over 38 days, with no spam complaints. They went to warm-up addresses, never to customers." },
];
