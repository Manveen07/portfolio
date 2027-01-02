// The page /how-i-build, rewritten 2 Nov 2026 (design: the 2 Nov design doc, kept outside this public repo because
// it names private folders).
// Manveen, 2 Nov: "i want this page to be able to show how we work and we are some other gtm or some person that uses
// claude i want to be able to show our edge and make sure tis page is easily undersatnble and helps us in building
// social proof"; "make sure it has my personality and it;s visual and they undersatnd our ai edge and stand out";
// "they understand my skills".
//
// Rules for every string here:
// - The day job is described in plain words only. Never the employer's name or any client's, no code, prompts,
//   workflow exports, IDs or screenshots. tests/how.test.mjs fails the build if a name or an internal path slips in.
// - Every number has a row in his private claims table (outside this public repo) and passes claims_check.py
//   --strict-numbers on the whole markdown copy before it ships. Comments name the row ("SOURCES.md row 34"), never a
//   private folder.
// - A habit is told as one past event, never as "when X, I always Y": two Claygent segments ran with a failed gate.
// - No dashes, no superlatives, no bold inside prose. Inline links as [text](url); a link on this site starts with "/".
//
// Word budget (decision 2, 2 Nov): the design measured about 864 visible words and its section 15 gives a cut order for
// about 700. Manveen's main ask is "easily undersatnble", so all six steps are applied, keeping every skills gap and
// every caveat the design's section 12.3 requires: (1) the email story moved into the skills click, with a skill row
// of its own; (2) the habit's eyebrow folded into its heading; (3) the hero links went; (4) Tender Radar's line got
// shorter; (5) the level pills went; (6) the drawings habit is on the home page only (its card is there).
//
// 2 Nov, after five reviews (hiring manager, Karpathy, Hormozi, truth, voice): truth fixes first, then what a
// 30-second reader can't parse, then his voice. To stay near the budget with the longer truth lines: the sub line's
// tool list gave way to the 82-step line (so the skills row says only the 40), the agents section's "I haven't graded
// the drafts yet" lives in the skills row only, and the privacy line lost its call offer (Say hi has one).
//
// v2.1 (2 Nov, his feedback on the live page; the fixes are the session's calls, not his picks). The habit card: "i
// think this is not related to my gtm work maybe you can reword this so it aligns with gtm", so the habit is now a
// day-job one, the email check replayed before switching, and its story moved out of the skills click to sit behind
// the card's own click (told once). The skills rows: "i was not sure what we are going for in this", so each skill is
// now one plain sentence of what he did, with its number, and the gaps are one "Not yet" line under the rows.

export const HOW = {
  title: "How I build GTM systems",
  // 21 Nov (his ask, "i want to come up for gtm engineer and manveen singh"): the browser-tab and search-result title
  // only. "GTM engineer portfolio" is a search whose first page is personal sites (checked 21 Nov), and this page is
  // his: what he built, how he tests it. The page's own words, share cards and llms.txt keep `title`.
  searchTitle: "GTM engineer portfolio",
  // 2 Nov: the h1 names the AI edge; the held-list card under it is the one past miss that proves it. It holds only
  // because the sub line says plainly, on the same screen, that 40 of the 82 AI steps he built have no test (the eval
  // inventory, 31 Oct, its count line). Review (Karpathy): the h1 was contradicted a screen later and limited three
  // screens later; review (Hormozi): a tool list is the "person that uses claude" line. The tools are named below
  // (Claude Code in the agents section, Clay, n8n and Python in the skill rows); Delhi is in Say hi.
  // 2 Nov (his call, "we want to have our ai edge"): the line stays under the h1, said as a measurement he made
  // ("I counted": the inventory ran on 31 Oct). Round 4 (2 Nov): two lines, the role and then home's 82-step line, which
  // says what an AI step is (all 4 round 3 readers asked); each line is 30 words or fewer. Round 5 (2 Nov): the line
  // says where the 82 steps are (data/portfolio.ts HERO, the same sentence).
  // Round 6 (2 Nov, 2 of 3 jurors): a kicker above the h1, so the page doesn't read as the home page reloaded (the h1
  // is the same on both pages; three round 5 readers thought the link was broken). The nav link's own words.
  kicker: "How I build",
  headline: "I build AI agents for outbound and measure what they get wrong.",
  // 3 Nov (his ask, "i just want us to not look weak"): the step count left the first screen; it is the skills row
  // "Testing AI steps", said from what is done (the 31 Oct eval inventory).
  sub: ["GTM engineer at an outbound agency since November 2025."] as [string],
  // 10 Nov (blind readers, 3 of 3: "is Caprae the agency?"): the reference says where he worked for its writer. Title
  // and dates are the Caprae job card's (data/portfolio.ts JOBS, from the signed letter); the rest is REFERENCE's words.
  // 18 Nov (his ask, "i don't really like this line ... so intead share line he said"): a line from the letter, word for
  // word, in place of the sentence about the letter. His pick: the third paragraph's clause (cut 2 Nov on reader flags).
  reference:
    '"...effectively communicated complex engineering concepts to non-technical stakeholders," wrote Zackary Beckham, COO of Caprae Capital Partners, where I was a machine learning intern.',
} as const;

// ── Me and my agents: what runs each day, where a person approves ──
// SOURCES.md row 33 and the day-job follow-up step (line 13: "daily 09:00 IST since 16 Oct"). Never "every morning"
// (one run folder, 19 Oct, is missing), and since 2 Nov never "daily" (the 1 and 2 Nov runs failed: the sending tool
// answered 401, "Plan expired"), never "I approve" or the approver's name, never Slack buttons or cards (none since
// 26 Oct), no quality claim: the drafts have no graded test yet, and the page says so.
// Step 6 (review, 2 Nov): email goes out through the sending tool after the approval, and LinkedIn through a
// computer-use agent from the approval sheet, so the person never sends by hand. It sits in the lower row after the
// gate, and its name says who sends.
export type AgentStep = { name: string; lane: "agents" | "person" | "tool"; gate?: true };

export const AGENTS: { label: string; note: string; lanes: { agents: string; person: string }; steps: AgentStep[]; lines: [string, string] } = {
  label:
    "How the follow-up agents work, in order. Agents: 1 a lead replies with interest, 2 the agent reads the thread, 3 it drafts the next message, 4 a rule check runs. A person: 5 edits and approves the draft, circled in red as the gate. 6 Then the sending tool sends it.",
  // His own words for how he works (voice notes, line 18): "i ike to check first asess what happend and then come up
  // with plans and i put gaurdrails so same thing does not happen twice". Cut in round 2 (2 Nov: 3 of 4 round 1 readers
  // flagged it as a slogan) without his yes; back in round 6 (2 Nov), his keep or cut asked. 3 Nov: reworded at his
  // ask (was "check first, then a guardrail so it doesn't happen twice"); step 5 is the drawing's gate, where a person
  // edits and approves.
  note: "if step 5 catches a mistake, I add a check for it",
  lanes: { agents: "agents", person: "a person" },
  steps: [
    { name: "positive reply", lane: "agents" },
    { name: "reads thread", lane: "agents" },
    { name: "drafts reply", lane: "agents" },
    { name: "rule check", lane: "agents" },
    { name: "edits, approves", lane: "person", gate: true },
    { name: "sent by the tool", lane: "tool" },
  ],
  lines: [
    // 2 Jan 2027 (his yes to the recount): since 25 Nov most drafts come from an n8n workflow calling Claude, and most were
    // for a client, so "AI drafters I built"; one send needs no approval, and it is said.
    "Since 16 Oct AI drafters I built have written follow-ups for the agency and a client.",
    // "a graded test on my agents' drafts" is in the skills section's Not yet line, and the sub line says 40 steps have
    // no test.
    "A person approves the drafts, with one exception: when a lead accepts a call time we offered, the system books it and sends the confirmation itself.",
  ],
};

// ── What runs on its own, and what waits for a person (3 Nov 2026): a click under the agents lines, two columns ──
// Option 5 of that day's animation mockups; his pick: "sure ggo with 2 but other can be in their respected blogs". His
// aim (2 and 3 Nov): show how he works, visually, "without stating it like we are better", so the mockup's heading ("My
// agents do the volume. I set the bar and decide.") is out, and so are its scrolling feed lines (made-up examples: a
// company count, inbox scores, a reseller, a Mimecast skip). Every line here is already on this page, in its words.
// The left column plays like a log, so it runs in the order things ran: the free check before the Claygent spend, as
// the free check figure under Clay in depth shows (review, 3 Nov).
// - bots[0]: NERD.clay[1] ("a free mail-server check cut 28% of it") and the bounces story ("On the 34,044-company
//   market it cut 28% before a single credit was spent").
// - bots[1]: NERD.clay[1], "Claygent checked 24,506 companies at about 0.18 credits each". Never "qualified".
// - bots[2]: SKILLS skill-agents ("My Claude Code agents have drafted follow-ups since 16 Oct").
// - bots[3]: the inbox fleet's score stage ("scores it 0 to 100") and its caption ("About 350 sending inboxes tracked, as
//   of 2 Nov"). No "daily" in this section: the follow-up agents' 1 and 2 Nov runs failed, and a "daily" beside them
//   would read as theirs (tests/how.test.mjs keeps the word out of #agents).
// - bots[4]: SKILLS skill-n8n ("On 14 Oct I put error alerts on 40 live workflows"); 40 is the 14 Oct count, so "as of".
// - bots[5]: the list check step's check ("Blocks duplicates, one address on two people, do-not-contact, recent contact
//   and shared addresses like info@; a person reads a sample"). Review (3 Nov, truth): its "what" ("Reads the whole list
//   before anything uses it"), moved under "runs on its own", read as the retired "nothing moves on" (ticked rows reach a
//   running campaign without these gates) and hid the person who reads a sample. Never "every list".
// - person[0]: HELD.line (the skills row "Checking AI output" until 9 Nov), split at its semicolon ("matched a second Claude session on 43 of 50, under my 90%
//   bar; I held the list until a fix passed 47 of 50 new ones"). Its caveats are the caption, the held-list card's limit.
// - person[1]: SKILLS skill-agents ("each send needs a person's yes"); never "I approve" or the approver's name.
// - person[2]: the inbox fleet's lead and its never line.
// - person[3]: the day job's point on home (data/portfolio.ts JOBS: "A merge once put emails on the wrong people"),
//   its second half in NERD.testing's plainer words ("blocks a list where one address sits on two people") with
//   "email", as on the home strip: 3 of 4 readers found "one address on two people" cryptic. The call is the home
//   strip's step name for it ("turn a mistake into a check"), an action, never the retired rule "a mistake becomes a
//   check".
// - note: the held-list card's limit, its three caveats in its words, naming the session (one reader: "that session"
//   had nothing to point at inside the click).
// The red, once (review, 3 Nov: four red edges were four red moments): the "a person" head, the lane the drawing above
// circles in red. Each call's edge draws in ink as its turn comes.
export const SPLIT = {
  id: "on-its-own",
  heads: { bots: "agents and bots", person: AGENTS.lanes.person },
  bots: [
    "a free mail-server check cut 28% of a 34,044-company market before a single credit was spent",
    "Claygent checked 24,506 companies at about 0.18 credits each",
    "AI drafters I built have written follow-ups since 16 Oct",
    "our inbox bot scores every sending inbox 0 to 100; about 350 are tracked, as of 2 Nov",
    "error alerts on 72 of our 91 live n8n workflows, as of 2 Jan",
    "the list check blocks duplicates, do-not-contact and recent contact; a person reads a sample",
  ],
  person: [
    { call: "My 90% bar on a sample of 50", why: "my agents' company picks matched a second Claude session on 43 of 50, so I held the list until a fix passed 47 of 50 new ones" },
    { call: "Approving the follow-up drafts", why: "people rewrote 81 of the 120 drafts they sent from Slack; the one exception is confirming a call time we offered and the lead accepted" },
    { call: "A person decides what we buy and what we retire", why: "the bot never orders, renews or retires anything by itself" },
    { call: "Turning a mistake into a check", why: "a merge once put emails on the wrong people; now the list check blocks a list where one email address sits on two people" },
  ] as { call: string; why?: string }[],
  // The held-list card's limit (data/proof.ts), its three caveats in its own words.
  note: "On the held list, the second Claude session also wrote the rubric. Neither sample included companies the agents dropped, and fifty is a small sample.",
  replay: "replay",
};

// ── Before I change a rule (the habit row; "One habit, with receipts" until 2 Nov): one past event from the day job, the
// old number struck and the new one circled ──
// v2.1 (2 Nov). Manveen, on the leadlens card that stood here: "i think this is not related to my gtm work maybe you
// can reword this so it aligns with gtm". The session's call: the habit is replaying past data before switching a
// rule, and its receipt is the email identity check, told once, here (it was a story inside the skills click). The
// leadlens story left this page; it stays in the corrections log below and in its post.
// SOURCES.md row 32 and the identity audit of 13 Oct (line 11): the check had refused 154 provider emails (123
// distinct) in 21 runs, and 0 passed on replay; after one rule per pattern, 70 of the 123 pass, each with a recorded
// reason, and 53 stay refused. Old and new side by side on all 2,376 past provider emails: 77 gained, 0 earlier passes
// lost. "Costs twice": the audit's cost line and the email step's own lesson (a refused correct email is billed, then
// the next provider bills again for the same person). Never "A/B" (a replay of past emails; the 31 Oct jury), and the
// heading tells one past event, never "I replay the past" as a standing rule. The limit line: the side-by-side
// compares the new rules with the old ones and holds no labels, so it can't say whether the 77 are the right people,
// and the audit records no check of them (the recovered emails it verified were checked for delivery only).

// The four parts behind the card's click. Its id ("identity") keeps old links to #identity working: OpenOnHash opens
// the click. The rules in plain words, from the day-job identity audit (read for accuracy only; nothing copied).
export const EMAILS: Story = {
  // SOURCES.md row 32: old and new replayed on 2,376 past emails, 77 more accepted, 0 earlier passes lost; 70 of 123
  // unique refusals pass after the fix (0 of 154 before). The rules in plain words, from the day-job identity
  // audit (read for accuracy only; nothing copied). Review (2 Nov, truth): a shared brand name also passes a match
  // (the audit's brand-word rule passed 6 domains no website confirmed), so "website" alone was wrong.
  id: "identity",
  broke:
    "When a provider hands back an email, a check asks: is this really the same person, at the same company? It was rejecting real people: people who go by a short version of their name, put their department in their address, or work somewhere whose parent company owns the mail domain. And every wrong rejection costs twice: you throw away a result you paid for, then pay the next provider to look again.",
  found:
    "I pulled every email it had refused in past runs, 154 of them (123 distinct addresses), and ran them back through: zero passed. Read in a row, a lot were obviously the right person, and the same few patterns kept showing up.",
  tested:
    "One rule per pattern, each one writing down why it let a match through: short names, a department tag, the spelling on the person's LinkedIn, a shared brand name, website evidence that two domains are one company. Then two checks before switching anything. On the refusals I'd pulled, 70 of the 123 distinct addresses now pass, each with its reason, and 53 stay refused. On all 2,376 past provider emails, a wider set, I ran old and new side by side: the new one accepted 77 more and didn't lose a single old pass.",
  changed:
    "It still doesn't guess: if neither a website nor a shared brand name links two domains, the email stays refused.",
};

export type Habit = {
  id: string;
  head: string;
  /** Struck in red, an arrow, then circled in red with the words that belong to the circled number. */
  exhibit: { struck?: string; circled: string; rest?: string };
  /** Two or three short lines under the exhibit; the last says what the check can't show. */
  lines: string[];
  checked: string;
  link?: { href: string; label: string };
  /** The four parts, behind a "How it actually went" click on the card. */
  story?: Story;
};

export const HABITS: Habit[] = [
  {
    id: "habit-replay",
    // Reviews (2 Nov): "email check" read as an email verifier, so "email match check" (is this the person, at this
    // company?). The cost names both payments (find-emails SKILL.md: "its hit is billed, then the next provider bills
    // again"). Line 2 has an actor and names the 2,376 as a wider set than the 123, so 70 and 77 don't read as a typo.
    // The limit covers the circled 70 as well as the 77 ("all 2,376" and "those 123" keep the two sets apart): the rules were written from those 123 refusals, after2.csv
    // and ab_old_new.py hold no labels, and the audit (line 17) says the brand-word rule passed 6 domains no website
    // confirmed.
    // Round 3 (2 Nov): all 4 round 2 readers stumbled on "email match check" (match what?), so the head says what it
    // matches (email_identity.py: "Does an email belong to this person at this company?") in the same 16 words; "before
    // changing it" gave way, as the label right above says "Before I change a rule". "real people" is the story's own
    // wording ("It was rejecting real people"). The limit: the cto read "neither run shows the new passes are the right
    // people" as contradicting the head. The 70 are in-sample ("The rules came from those 123"), and nobody checked the
    // 77 (the audit records delivery checks only); one word shorter. Round 4 (2 Nov): said in the first person (the round
    // 3 founder flagged it), the caveat still beside its numbers.
    // Round 5 (2 Nov): the exhibit was "0 of 123 passed → 70 of 123 pass"; all 4 round 4 readers needed two reads, and
    // the struck 0 was true by construction (these were the check's own refusals). Now "123 refused → 70 of them pass
    // the new rules": the same fact (the identity audit, line 11: "After the fix: 70 of 123 unique refusals pass").
    head: "Our email match check (right person, right company) refused real people, so I re-ran its refusals",
    exhibit: { struck: "123 refused", circled: "70 of them", rest: " pass the new rules" },
    // 9 Nov: cut from the visible lines with the redesign, back the same evening, his call: "i think they add value".
    lines: [
      "Each wrong refusal costs twice: we paid for that email, then pay the next provider.",
      "Before switching, I ran old and new rules on all 2,376 past emails: 77 more passed and no old pass was lost.",
      // 2 Jan 2027: an AI review of the 77 (63 right, 0 wrong, 14 can't tell).
      "I built the rules from those 123; an AI review found 63 of the 77 look right, none clearly wrong and 14 unclear; no person has checked them.",
    ],
    checked: "checked against: the old rules' answers",
    story: EMAILS,
  },
];

// ── Two failures, each: what broke, how I found it, how I proved the fix, what it changed ──
export type Story = {
  id: string;
  broke: string;
  found: string;
  tested: string;
  changed: string;
};

// ── The held list, the first story (9 Nov 2026) ──
// Manveen, 9 Nov: "i want this page to be readable and understanble i want to showcase how i work and my ai edge to
// them i want to show them how i am diffrent not just someone uses ai to build". Two cold readers (an agency founder, an
// in-house RevOps head), Hormozi and Karpathy each said, unprompted, that the first screen showed only the "agents draft,
// a person approves" lane every AI builder has, while the measured miss sat behind a click three screens down. Three
// outlines were judged; his pick (9 Nov, "Proof first"): the page opens on "What broke, and what I changed", the held
// list first, then Claygent and the mail servers, each in one shape: the picture, a "checked against:" line, the limit
// at body size, then the click.
// Every string is already on this page or the held-list card (data/proof.ts), in their words: the exhibit is the card's
// two samples (SOURCES.md row 34: 43 of 50 under the 90% bar, then a second pass and a different 50 at 47); line 1 is
// the card's first step and its "7 misses in 50, so the list waited"; line 2 its second pass and its note; the tag is
// the card's circled label with the reviewer named (the card's steps: "a second Claude session"); the limit is the
// card's. Never "hand labels" (a Claude session's verdicts), never "fit check" (the Claygent step's name here).
// Visible words (9 Nov): the story shows the exhibit, one line, the tag and the limit; the card's own lines ("7 misses
// in 50, so the list waited", the second pass) stay behind the click.
// The skills row "Checking AI output" moved here (9 Nov): this story tells it, and its sentence stays as `line`, which
// llms.txt prints (lib/md/llms.ts).
export const HELD = {
  id: "held-list",
  head: "My agents' picks missed my 90% bar, so I held the list",
  // The two samples (9 Nov). " on a different 50" wrapped on a 390px phone; without a tail the picture read as the same
  // 50 improving (jury, 9 Nov: the "resampling until it passed" reading data/proof.ts guards against), so " new ones",
  // the line's own words ("47 of 50 new ones").
  exhibit: { struck: "43 of 50", circled: "47 of 50", rest: " new ones" },
  // 9 Nov, his yes ("yes go ahead"): with the Checking AI output row back, the story's line would repeat it, so the
  // story shows what the sample caught, in the held-list card's own words (data/proof.ts: before.note "7 misses in 50",
  // before.lines without the card's "(a place, building types)"). A jury founder: "his agent made up details and he
  // caught it in a sample" is what a reader remembers.
  caught: "The sample caught 7 misses: 3 picks added details the company's own words didn't say, and 4 quoted lines weren't about who the company serves.",
  // The skills row's sentence (3 Nov truth review): the Checking AI output row and llms.txt print it, and home's five
  // steps quote it.
  line: "My agents' company picks matched a second Claude session on 43 of 50, under my 90% bar; I held the list until a fix passed 47 of 50 new ones.",
  // Jury (9 Nov, 2 of 4): the 90% bar was on screen three times; the heading and the line say it, the card keeps its
  // circled label ("my bar: 90% agreement") behind the click.
  checked: "checked against: a second Claude session",
  limit: "That session also wrote the rubric. Neither sample included companies the agents dropped, and fifty is a small sample.",
};

// Cut 1 (2 Nov): the email identity story left the failures; since v2.1 it is the habit card's story (EMAILS above).
export const FAILURES: { stories: Story[] } = {
  stories: [
    {
      // His recorded walkthrough of the fix (slides 3 to 7); SOURCES.md rows 13 and 14 (24,506 sent to Claygent, 16,728
      // of them passed; never beside 17,056, which includes 328 added later from another provider). The eval
      // inventory (31 Oct) sections 1, 3 and 5: only 10 of the 25 tuning rows carry his labels, and the 30 he
      // labelled himself were labelled after reading the model's answers. Segments 2 and 3 missed the quote bar (87.5%
      // and 78.6%) and still ran, because the production run never checked the gate's exit code.
      // Review (2 Nov, Karpathy and truth): the final prompt's answers were scored three times with identical counts and
      // credits, and on the first scoring no segment cleared both sets; 1, 4 and 5 cleared only after borderline labels
      // became toss-ups (the gold files' "toss-up, flipped between rounds"). The written bar has a fourth check, no good
      // company lost (the gate is "pass and not lost"). Calibration agreement partly used a cheap AI judge's key, so the
      // bar says "the labels". Segment 5's 30 later rows: all 18 good kept, 27 of the 29 it decided matched on the first
      // scoring (the other two now toss-ups). The quote-in-saved-page check and the routing to a person were another
      // route's (the API fit check), not Claygent's: cut. "Fix it once, fixed everywhere" was a slogan: cut.
      // 2 Nov: "Reading wasn't the problem. The rules were." is a staged contrast; the design swaps it for one line.
      // 2 Nov: the lead finder didn't run every day (two killed runs, one paused task), so "every day" is out.
      id: "claygent",
      broke:
        "Before we pay to find anyone's email, Claygent decides if the company's a fit. It ran in our lead finder, the job that found new people for each client. For one segment, systems integrators, it kept saying no to exactly the companies we wanted. It could read the sites fine, since every yes quoted the company's own site.",
      found:
        "Before the big run on the whole market, I tested it on 25 companies. It threw out four good ones I'd labelled by hand: an engineering firm that sets up factory control systems, two business-software partners, and a distributor that builds its own control panels. They all do the work. None of them call themselves integrators. So I read every row where Claygent and I disagreed. The prompt was a rulebook: yes if the site says this, no if it says that. Claygent followed it to the letter, so the website's wording decided the answer, not the business. The prompt's rules were the problem.",
      tested:
        "I rewrote it as a briefing, the way you'd brief a new SDR: what we look for, good signs, the usual not-a-fit cases, past calls as examples. Five hard rules stayed, like quote their own site for every yes. First question: does it still throw out good companies? On the 25 I tuned it on, it kept all four (it had better), but it said no to one more I'd marked good, a borderline one. Then 30 more companies, every one labelled by me: it kept all 18 good ones and matched my labels on 27 of the 29 it decided. I labelled those 30 after reading its answers, though, so it isn't a blind test; the next one gets labelled before it runs. The bar I'd written down: no good company thrown out, 80% agreement with the labels, at most 20% sent to a person for review, and 90% of yeses backed by a quote. This segment, like two others, only cleared it after I changed borderline companies' labels to toss-ups, with the same answers from the model, so I don't count those passes as proof.",
      changed:
        "Then the big run, across five segments: it checked 24,506 companies, and 16,728 passed. Not every segment had passed its bar. Two ran with one check short (quotes behind 87.5% and 78.6% of yeses, under the 90% bar), because nothing in the run stopped on a failed gate. On 3 Nov I merged a check for this market: a segment that misses its bar stops before it runs, and all five are on hold until they're re-scored on fresh labels. Until the lead finder paused on 27 Oct, Claygent also checked the new companies it brought in, with no gate. The prompt's a shared template now: one file for what's common, each segment adds its own question and edge cases, and a script builds all five prompts, so a fix to the shared file reaches every segment.",
    },
    {
      // SOURCES.md rows 11, 12, 21, 22 and 31: 505,461 of the agency's sends; Mimecast 5.1%, Barracuda 2.4%, Google 0.5%
      // (one decimal, as row 21 writes them); 28% of 34,044 cut; 2,800+ skipped in the first 9 days. Row 31: his leads
      // 2.74% of 8,649 before 16 Sep, 0.73% of 2,047 after; a teammate's lists loaded without the screen 2.26% then
      // 2.09%; with gateway leads out of both periods his 1.31% then 0.49%. So "after", never "because".
      // Review (2 Nov, truth): the hard blocks win over any client list (the mail-server check's own policy); a client's
      // list of allowed servers decides only the rest.
      id: "bounces",
      broke:
        "Some campaigns were bouncing way too much, even with verified addresses. When I actually read the bounce messages, a lot of them were the company's security gateway turning us away. The address was fine.",
      found:
        "So I split 505,461 of our sends by the receiving company's mail server. Mimecast domains bounced 5.1%. Barracuda 2.4%. Google 0.5%.",
      tested:
        "Now a DNS check (a free lookup of which mail server a company uses) runs before any paid email lookup and skips the servers that bounce. The order's pinned in tests, because a company can put a security gateway in front of its Microsoft mail, and then the gateway is the one that decides. On the 34,044-company market it cut 28% before a single credit was spent, and in its first two weeks of daily runs it skipped about 2,800 people before a paid lookup. It's a trade-off: most mail to those servers still lands, but bounces put the sending domains at risk, so those servers are always skipped; each client's list of allowed servers decides the rest.",
      changed:
        "Bounces on the lists I built went from 2.74% (8,649 leads) to 0.73% (2,047 leads) after the check went in. On one client's lists loaded after that, 0.9% bounced (47 of 5,374 leads, to 11 December). A teammate's lists, loaded without it, went from 2.26% to 2.09% over the same weeks. With gateway leads taken out of both periods, mine still went from 1.31% to 0.49%. Not all of that drop is this one check, so I say after, not because.",
    },
  ],
};

// ── The pipeline in plain words, behind the skills click. What each step does and the check on what comes out. ──
// From the day-job repo's step folders (read 29 Oct for accuracy only; no names, numbers or wording copied).
// `gate`: circled in red on the drawing. 2 Nov: three step names in plain words (fit check, list check, wording
// variants; they were "qualify", "list QA" and "spintax"). Review (2 Nov, truth): the fit check's quote check is the
// calibration bar (a yes quotes the company's own site), not a script reading a saved page (that was the API route);
// undecided rows were re-read by Claude readers. Wording variants aim for at least 50 combinations per email.
export type Step = { name: string; what: string; check: string; gate?: true };

export const PIPELINE_STEPS: { label: string; note: string; steps: Step[] } = {
  // 1 Nov: "Nothing moves on until its check passes" is retired: ticked rows reach a running campaign without these
  // gates, and the Claygent gate's result was never checked by the production run. The note says only what a gate
  // does to what passes through it.
  label:
    "The pipeline in twelve steps, in order: strategy, client context, find companies, fit check, research signals, find people, find emails, list check, write copy, wording variants, launch, follow-up. Fit check, find emails, list check and launch are circled as gates.",
  note: "circled: a gate. What fails its check is held back.",
  steps: [
    { name: "strategy", what: "Picks the campaigns worth running from past reply data.", check: "Each test changes one thing, and the rule for the winner is written before the data comes in." },
    { name: "client context", what: "Writes down what the client sells, who to reach, and who to leave alone.", check: "A checker blocks a brief with open questions, a sender who isn't a real person, or no approval." },
    { name: "find companies", what: "Maps the market with Clay's search first, and pays only to fill measured gaps.", check: "Every new search is judged on a sample before it runs at scale; a search that finds too few fits is dropped." },
    { name: "fit check", what: "A free mail-server check first, then a Claygent fit check reads each company's own site.", check: "My bar on labelled samples is 90% of yeses quoting the company's own site; rows it can't decide are re-read.", gate: true },
    { name: "research signals", what: "Finds a reason to write now: hiring, news, changes on the site.", check: "Right company, the exact words, a recent date; paid sources are capped." },
    { name: "find people", what: "Finds the decision makers at each company.", check: "A title needs both the right seniority and the right function, and people who've left are dropped." },
    // 1 Nov: "multi-provider", never "cheapest first" (the 12,030 batch ran one provider first; SOURCES.md row 19).
    { name: "find emails", what: "A waterfall of providers, with a cap on each.", check: "The address must match the person at that company, and be verified.", gate: true },
    { name: "list check", what: "Reads the whole list before anything uses it.", check: "Blocks duplicates, one address on two people, do-not-contact, recent contact and shared addresses like info@; a person reads a sample.", gate: true },
    { name: "write copy", what: "Writes emails that only say what the research found.", check: "When AI writes a personal email for one lead, a draft is rejected if a name or number isn't in its research." },
    { name: "wording variants", what: "Writes a few versions of each line, so the same email doesn't go out word for word to everyone.", check: "Every combination is checked, and a separate judge drops variants that change the meaning (it caught 29 of 31 planted ones)." },
    { name: "launch", what: "Builds the campaign in the sending tool as a draft, never started by the script.", check: "Needs a passed list check, and every email rendered and read clean, or approved by a person, before upload.", gate: true },
    { name: "follow-up", what: "Drafts replies to the people who answer.", check: "The drafts are checked and a person approves them; the one exception is confirming a call time we offered and the lead accepted." },
  ],
};

// ── What I can do: one row per skill, the skill in a hiring manager's words and one plain sentence of what I did ──
// v2.1 (2 Nov). Manveen, on the rows with a receipt and a gap each: "i was not sure what we are going for in this".
// The session's call: one sentence per skill, with its number, readable on its own (no arrow-only links; a link sits at
// the end of a full sentence), and the gaps said once, in one "Not yet" line under the rows. No bars, no levels, no
// "expert". No "daily": the lead finder has been paused since 27 Oct, and the follow-up agents' 1 and 2 Nov runs failed
// (the sending tool's 401, "Plan expired"), so no row leans on a daily run. Order: the AI work first, then Clay, emails, deliverability, n8n, CRM, Python.

export type Skill = {
  id: string;
  /** The skill, the way a hiring manager writes it in a job post. */
  title: string;
  /** One plain sentence of what he did, with its number. An inline [text](url) link sits at its end. */
  line: string;
  /** 2 Jan 2027: a second short block under the line, for the comparison that belongs to its number. */
  note?: string;
  /** 2 Jan 2027, later: how the number was counted and what it can't show, behind the tile's own "Details" click. */
  fine?: string;
};

/** A few tiles under one short heading: the job they do. */
export type SkillGroup = {
  id: string;
  head: string;
  rows: Skill[];
  /** The whole group sits behind one click named for its tiles (the page's word cap), each limit right under its tile. */
  folded?: true;
};

// 9 Nov, late (his ask: "i want this page to act as my portfolio show my edge with ai in gtm space we should not
// undersell"; his picks: "What I've built" opens the page, and the lines that volunteer gaps go, per his 5 Nov rule that a
// gap stays out unless they ask). The rows are the systems he built, each one sentence with its number; the titles name
// the system. The claims-checked lines stay word for word; three rows are new, from his claims table: the inbox bot (its
// fleet section's facts, the teammate credit and the person's call kept), the Clay lead finder (NERD.clay's first line,
// past tense: paused 27 Oct) and the client exclusion sync (SOURCES.md "CRM builds" row 4: the 13 leads came from his
// first check of live campaigns on 30 Oct, before the daily job existed, so the job is said to keep them out now; the 5
// already emailed are the must-say; the client is never named). Out: "Testing AI steps" (42 of 82, 11 solid) and the
// "Not yet" line.
// 10 Nov (three blind readers, his ask: "have some blid reader act as a recuiter and fix all gaps"): the order a
// recruiter reads for: the plain results first (bounces, emails found, the market, the Clay workflows), then the AI rows,
// whose figures now say what happened in words. All three readers stopped at "43 of 50, then 47" as the first tile.
// 2 Jan 2027, later (his ask: "make sure that ... for all the tools we are showcasing our capabilities at the fullest in our
// website, and we are not underselling ourselves"; and, earlier, "people don't have that much intrest to read wall of
// text"). Every tool was checked against what it can prove. The tiles are grouped by the job they do, each leads with a
// result or what it does, the sentence under it says the rest without repeating the figure, and no tile ends on its own weakness: the limit that gives a number its meaning sits behind that
// tile's "Details" click, never cut. The Checking AI output tile is out, because the story right below the tiles says it
// (HELD.line stays for llms.txt and home's five steps). Numbers were recounted that day; his private table holds each source.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "built-campaigns",
    head: "Campaigns",
    rows: [
      // His yes, 2 Jan 2027: one campaign, its own list and topic; the client is never named or hinted at. The comparison is
      // per person, against the agency's other 22 roundtable campaigns over the same six weeks (7.7 times).
      { id: "skill-roundtable", title: "B2B roundtable", line: "For one B2B roundtable I built the list and ran the email campaign: 41 positive replies from 1,820 emails; 13 people came, 12 from companies that had replied with interest.", note: "That's more than seven times the rate per person of our other roundtable invites over the same six weeks, with a different list and topic." },
      // The event, its city and its guests stay unnamed. 45 is his count ("eveent happened and 45 attended"; 2 Jan 2027: "keep
      // 45"). "67 people replied" is out: see the corrections log. Never that the invites brought all 90.
      { id: "skill-event", title: "Meetup invites", line: "For the agency's own meetup I built the invites and reply tracker.", fine: "90 people registered and 45 came. The invites went out by email and LinkedIn, with an n8n tracker for the replies. 46 of the 90 trace back to our outreach, and 17 of those are colleagues of people we invited. The 45 is my own count." },
    ],
  },
  {
    id: "built-find",
    head: "Find the right people",
    rows: [
      // 31 Dec 2026: his line, word for word (resume and NERD.clay say the same). 1-29 Dec: 41,204 found, 11,037 qualified,
      // 1,014 verified emails; a company counts once per client and imported old lists are left out. No "daily": it runs on
      // his PC and missed days. The note: 114 agreed, 7 unsure, 0 called wrong; what it missed is in view too, because three
      // blind readers of three (2 Jan 2027) said the clean half alone overclaims.
      { id: "skill-finder", title: "Lead finder", line: "My lead finder searches for companies that fit each of my agency's clients. From 1 to 29 December it found 41,000+ companies, qualified 11,000 and turned up 1,000+ verified work emails.", note: "In one client's 617-row test it missed about half the good ones, but a separate AI called none of the 121 it passed wrong.", fine: "The separate AI agreed with 114 of the 121 and was unsure about 7. No person has marked a sample yet." },
      // SOURCES.md rows 11, 13, 17 and 18. One batch, never a rate. "checked 24,506", never "qualified".
      { id: "skill-clay", title: "Market mapping with Clay", line: "A free mail-server check cut 28% of one market before I spent a credit.", fine: "One batch: 34,044 companies became 12,030 verified emails. The list came from Clay's search and trade-show directories for 0 data credits; then Claygent checked 24,506 of them at about 0.18 credits each. Three of its five segments cleared my bar only after I relabelled borderline companies; the other two missed it and still ran." },
      // 17,164 of 22,491 looked up, 1 Oct to 2 Jan.
      { id: "skill-emails", title: "Email finder", line: "From October to December I found verified emails for 17,000+ people: 76% of those looked up.", fine: "Several providers in order, with a cap on each. A free mail-server check had already taken some people out before the 76% was counted." },
      // 104 lookups, 98 people, 96 found, 20 Nov to 4 Dec, on the one copy that logs its lookups.
      { id: "skill-phone", title: "Phone finder", line: "Tick a box in the sales sheet and the person's phone number comes back.", fine: "Found for 96 of 98 people, and the number goes back to the sending tool too. Counted on the one copy that logs its lookups, 20 November to 4 December; two more copies don't." },
      // 15 Oct to 23 Dec. 431 distinct per client, 444 with repeats; the 337 and 216 are one tally of the run reports.
      { id: "skill-lookalike", title: "Lookalikes and referrals", line: "A good reply starts a search for companies like it. Another workflow added 79 people that replies pointed to.", fine: "From 15 October to 23 December, 101 runs found 431 companies (444 with repeats), 337 people and 216 verified emails. 28 lookalikes and 58 referred people had been emailed by then, with no interested reply yet. The 79 include stand-ins named in away messages." },
    ],
  },
  {
    id: "built-send",
    head: "Send safely",
    rows: [
      // 2 Jan 2027: 17,461 seed results on 436 inboxes, 414 of them judged pass, watch or fail. Never that the bot brought
      // an inbox back. The teammate credit also stays in view in The inbox fleet. "are mine": 650 of 671 counts his merges.
      { id: "skill-inbox", title: "Inbox bot", line: "Our bot read 17,461 test emails, judged 414 inboxes and posted 571 problems; 307 were later checked as cleared.", fine: "The test emails and the 414 cover 5 November to 26 December; the problems run from 15 October. 650 of its 671 commits are mine; a teammate built its renewal tracker, and a person decides what we buy and retire. Cleared doesn't prove the bot fixed it. Of 85 inboxes whose warm-up score fell below 90 since mid November, 50 are back above; most had slipped a few points." },
      // Never "before they went out": some of those versions were never sent. The read-back: 90 uploads, 34 campaigns,
      // 28 Oct to 11 Dec; no lead count, because one upload of 1,341 hit the sending tool's lead limit: 942 landed, 399 were cut off.
      { id: "skill-launch", title: "Copy and launch checks", line: "Fresh AI readers check my sequences, and a script reads each loaded campaign back: 34 so far.", fine: "The readers refused 2,195 of 7,819 versions at least once. This covers campaigns I upload myself, and some of those versions were never sent. A separate AI copy reviewer matched a person's choice, or their stated rule, on 22 of 41 pairs, so a named person can overrule it. One read-back showed 942 of an upload's 1,341 leads in: the sending tool's lead limit had cut off the other 399." },
      // 121 saved runs, 2 Oct to 9 Dec: 295 of the 426 on do-not-contact lists.
      { id: "skill-listcheck", title: "List check", line: "Anyone on a do-not-contact list, contacted recently, or already in another campaign.", fine: "426 people stopped in 121 saved runs, 2 October to 9 December. 295 of them were on do-not-contact lists." },
      // SOURCES.md row 31: 2.74% then 0.73%, said to one decimal, "after", never "because". The logger: 141 of 143 since
      // 16 Oct, current clients, to 29 Dec.
      { id: "skill-deliverability", title: "Deliverability", line: "Before and after I screened out high-bounce mail servers. 141 of the last 143 bounces were logged automatically.", fine: "Lists I loaded before 16 September bounced 2.7%, and those loaded in the month after, 0.7%; a teammate's lists fell a little too. On one client's later lists, 0.9% bounced (47 of 5,374 leads, 16 October to 11 December). 99.8% of bounced addresses are blocked. The 143 are current clients' bounces, 16 October to 29 December. I also built checks for DNS, warm-up and inbox placement." },
      // The 13 came from his first check on 30 Oct, before the daily job existed, and were removed by hand.
      { id: "skill-exclusions", title: "HubSpot exclusions", line: "Found on my first check of a client's exclusions. A daily n8n sync now keeps excluded companies out.", fine: "All 13 leads came out of live campaigns; 5 had already been emailed. None of the 7,738 emails sent from 30 October to 11 December reached an excluded domain by mistake; one went there at the client's request. That covers email only, matched on the exact company domain." },
    ],
  },
  {
    id: "built-replies",
    head: "Handle replies, know when it breaks",
    rows: [
      // Median 1.5 min, 42 of the 77 inside two minutes. The approval and its one exception stay in view.
      { id: "skill-agents", title: "Reply system", line: "When a lead replies with interest, an AI draft goes to Slack: 77 of 85 since 24 November, more than half of those within two minutes.", note: "526 drafts for 127 people since 16 October. A person approves them, usually after a rewrite, except when confirming a call time we offered and they accepted.", fine: "People rewrote 81 of the 120 drafts they sent from Slack." },
      // Two facts, never one causing the other. "extended": an earlier version covered one client.
      { id: "skill-stop", title: "Stop on reply", line: "Email or LinkedIn, whichever they answer, across 4 accounts.", note: "Since mid October, 0 of 243 people who replied got another campaign email within 30 days; before, 19 of 431 did.", fine: "I run this sync and extended it from a version that covered one client. The count is campaign emails only, and it doesn't show that the pause caused the drop. On one LinkedIn tool a person still does the stopping." },
      // Never 64 of 75 as the sorter's accuracy: that is his own score. Never 41 of 75 either: 22 of the last 25 were compared with the
      // sending tool's labels, so the sorter's count is the first two sittings, 27 of 50.
      { id: "skill-sorter", title: "Reply sorter", line: "It sorts and routes replies. I labelled 75 real ones by hand to find sorting mistakes.", fine: "Switched on for the agency and 4 clients. On the first 50 the sorter matched my label on 27. Of the 23 differences I was right on 14 and the sorter on 4; 3 were judgement calls and we were both wrong on 2. The other 25 mostly checked the sending tool's own labels. The fixes went in the same day." },
      // The blind set is from 3 Nov; 260 and 1,333 of 6,000, rerun 2 Jan 2027.
      { id: "skill-assistant", title: "Campaign assistant", line: "In a blind set of 214 people another AI labelled. Between equal versions it picks a false winner 4% of the time; a plain test, 22%.", fine: "It found all 55 yeses and marked none wrongly. The 4% and 22% come from 6,000 made-up campaigns with no real difference between versions. Nothing on record yet shows that one of its suggestions was used." },
      // 2 Jan 2027, his yes: campaign and mailbox only, until a real reply has passed through the two fields fixed that
      // day. Not a log of touches.
      { id: "skill-crm", title: "HubSpot outreach sync", line: "My n8n sync writes the campaign and sending mailbox on a client's contacts.", fine: "12,000+ contacts carry their campaign: 12,172 of the 13,212 people emailed since August." },
      // The n8n API (91 active, 72 with an error workflow) and the second bot's own log (666 triaged), 2 Jan 2027.
      { id: "skill-alerts", title: "Failure alerts", line: "72 of our 91 live n8n workflows post their own failures to Slack, and a second bot sorts them.", fine: "As of 2 January the bot had sorted 381 of 666 alerts: 206 needed no fix, 9 it fixed and 166 matched a known problem. The other 285 came to me." },
    ],
  },
  {
    id: "built-also",
    head: "Also built",
    folded: true,
    rows: [
      // The public repo: 206 of 206, rerun 2 Jan 2027. Never "clients" or "real leads".
      { id: "skill-inbound", title: "Inbound CRM demo", line: "Forms and cold-email replies land in one HubSpot, each in one queue with a written reason; sales leads get a deadline.", fine: "Made-up leads only. It also flags deals that hang on one person and opens one task for each: 23 of 23 live checks passed. 24 replies were sent twice, and the second pass wrote nothing. 206 of 206 tests pass." },
      // 38 daily reports, two sending domains: 3,887 and 3,175 sends. The store is never named.
      { id: "skill-warmup", title: "Online store warm-up", line: "I automated an online store's email warm-up and cleared about 19,000 dead warm-up profiles.", fine: "About 7,000 sends over 38 days, with no spam complaints. They went to warm-up addresses, never to customers." },
    ],
  },
];

/** Every tile, in page order. */
export const SKILLS: Skill[] = SKILL_GROUPS.flatMap((g) => g.rows);

/** What a tile's click opens, for a reader who hears the label without seeing the tile. */
export const FINE = "Details";
export const fineLabel = (s: Skill) => `${FINE}: ${s.title}`;

// ── How I test (9 Nov, late): the second section, right after What I've built ──
// Manveen, 9 Nov: "i want it to showcase how i build and make sure it has a narative and shows my skills and make them
// belive in me without saying out loud that they should hire me" and "all should have test wherever needed as i come from
// enginnering i want my workflows to be tested like software and i should know if anything breaks or goes live". The
// page reads as one story: what he built, how he tests it, how he checks what AI gets wrong, how he changes a rule,
// where a person decides, what a reader can check. Every row is a fact already on this page or in his claims table, in
// its words, one sentence each, never a standing rule ("when X, I always Y"):
// - test-code: NERD.testing[0] (SOURCES.md row 79: 149 tests).
// - test-suite: NERD.testing[1] (SOURCES.md row 25: "full suite 872 passed, 6 skipped", 19 Oct).
// - test-alerts: the daily health check, Proof bank 8 ("compares each day's replies and bounces with the webhook runs
//   that received them; when I replayed 13 Oct's data, a day our webhook had dropped a reply, it flagged the miss"). A
//   regression test: the miss was first found by hand, so never "it caught". The 40 error alerts are the n8n row's.
// - test-gates: NERD.testing[2], scoped "On campaigns I upload myself" (ticked rows reach the sending tool without these
//   checks); the reader's own caveat ("no known-answer test yet") stays behind the click.
// - test-stop: SOURCES.md "Claygent production gate (3 Nov 2026)", his Say line, merged and never live (the jury, 9 Nov
//   late: the old "Since 3 Nov it does" said it ran); the market is the 34,044-company one.
export const TESTING: Skill[] = [
  // Jury (9 Nov, late, round 2): the day-job suite first, then his own tracker.
  { id: "test-suite", title: "A test suite", line: "My day-job pipeline's test suite passed 872 tests on 19 Oct, including replays of stored data and old-versus-new runs." },
  // 2 Jan 2027: 98 source tests on 6 Dec, 25 at the bar. Two AI readers graded; the limits are in NERD.testing.
  { id: "test-signals", title: "Buying-signal tests", line: "I had 98 small tests run on sources of buying signals, and 25 passed my bar." },
  // Jury (9 Nov, late, truth): the replay with its actor, a regression test (Proof bank 8: "when I replayed 13 Oct's data,
  // a day our webhook had dropped a reply, it flagged the miss"), in 27 words.
  { id: "test-alerts", title: "A daily health check", line: "A daily health check matches replies and bounces to webhook runs; when I replayed 13 Oct, a day our webhook dropped a reply, it flagged the miss." },
  // SOURCES.md row 74: 40 is the 14 Oct count (the error workflow was linked that day). The public repo's README: 45
  // tests.
  { id: "skill-n8n", title: "n8n error alerts", line: "Error alerts cover 72 of our 91 live workflows, as of 2 January; my public n8n repo runs 45 tests." },
  { id: "test-gates", title: "Checks before a send", line: "On campaigns I upload myself, my scripts can't upload, start or resume one until the rule checks pass and AI readers clear the wording; a named person can overrule either." },
  // Jury (9 Nov, late, truth): "My own n8n task tracker" (NERD.testing[0]), so the 149 tests don't read as the agency's
  // workflows'. The agency's 40 live workflows have error alerts (the next row), not tests.
  { id: "test-code", title: "My n8n task tracker", line: "My own n8n task tracker has 149 tests: its JavaScript runs in Node exactly as n8n runs it, and recorded Slack clicks are replayed against the webhook." },
  // The public README (snapshot of 31 Oct, line 9): 60 tests and a release gate in CI. Rules code with AI-written labels
  // on made-up data, so it backs no claim about AI steps; its README says so itself.
  { id: "skill-python", title: "Public Python repo", line: "My public Python repo has 60 tests and a release gate in CI: [champion-move-checker](https://github.com/Manveen07/champion-move-checker)." },
  // Jury (9 Nov, late, truth, a blocker): merged, never live (SOURCES.md "Claygent production gate (3 Nov 2026)", his Say
  // line: "On 3 Nov I merged that check for those 5 niches: any niche that misses its bar stops before it runs, and it put
  // all five on hold until they're re-scored").
  { id: "test-stop", title: "A gate on the fit check", line: "On 3 Nov I merged a gate for the 34,044-company market: a Claygent segment that misses its bar stops before it runs, and all five segments wait for fresh labels." },
];

// ── The click under the skills: the pipeline drawing, how he tests, Clay in depth ──
// v2.1 (2 Nov): the email story and its one-line twin in How I test left this click; the habit card tells it once.
// 2 Nov: present-tense "every"/"each" claims scoped to what a source backs (the builder check): tests for mistakes that
// reached a draft, a list check that blocks a list, each paid provider in his pipeline.
export const NERD = {
  // Round 4 (2 Nov): the click's own three sub-heads ("The pipeline, and nerd details" until then; a round 3 reader
  // flagged it).
  // 9 Nov, late (jury, 3 of 4): the How I test section sits right under this click, so the click names only what it holds.
  summary: "The pipeline and Clay in depth",
  // 9 Nov, late: the testing list is How I test's own click now (VISUAL.clicks["how-i-test"]).
  caption: "Built at my day job, an outbound agency, since November 2025.",
  testingHead: "How I test",
  clayHead: "Clay in depth",
  testing: [
    // SOURCES.md row 79 and the public README (45 tests, a stand-in for the private one).
    "My own n8n task tracker has 149 automated tests: the JavaScript inside each n8n step is tested in Node exactly as n8n runs it, recorded Slack clicks are replayed against the webhook, and deploys run from a script. [The write-up](/writing/149-tests-for-a-few-slack-buttons), and [a public version with 45 tests](https://github.com/Manveen07/n8n-workflow-tests).",
    // SOURCES.md row 25: "full suite 872 passed, 6 skipped", 19 Oct. Never "870+" as today's count.
    "My day-job pipeline's test suite passed 872 tests on 19 Oct, in a private repo. They include replays of stored data, old-versus-new runs on past results, and tests for mistakes that reached a draft. One that paid off: a merge once matched rows by position and put email addresses on the wrong people, and now the list check blocks a list where one address sits on two people.",
    // Said of campaigns he uploads himself: ticked rows reach the sending tool without these checks. The eval inventory
    // rates the fresh-reader gates "accuracy unmeasured", so the line says so (review, 2 Nov).
    "On campaigns I upload myself, my scripts can't upload, start or resume a campaign until the rule checks pass, or a named person waives one, and fresh AI readers or a named person clear the wording. When AI writes a personal email for one lead, a draft is rejected if a name or number isn't in its research. Those readers have no known-answer test yet.",
    // Resume bullet 3 ("per-provider caps and a spend ledger").
    "Each paid provider in my pipeline has a cap and every lookup goes into a spend ledger, so a run stops and asks before it goes over. The ledger holds 2,454 entries since October, 2,311 with a named approver.",
    // things-ai-got-confidently-wrong, 11 Aug note. 2 Nov: the October outage line is out until it has a claims-table
    // row. Round 6 (2 Nov): the bars left the home page (its runs showed green while its AI step failed on every new
    // notice since September, a suspended API key), so the line says that instead of pointing at them.
    "My Tender Radar once passed 12 of 12 tests and still crashed every morning for three weeks, because no test opened the new files. [The three-week story](/writing/things-ai-got-confidently-wrong)",
    // 2 Jan 2027 (his yes): five results recounted at the source that day. "After", never "because".
    "Fresh AI readers have checked 7,819 versions of my email sequences, written for about 3,200 people, and refused 2,195 at least once.",
    "Two AI readers, blind to each other, graded 98 small tests of buying-signal sources. 25 passed my bar. 56 scored under 80%, and most of those stayed off; a few still add a little weight. A signal decides who to write to first; it has shown no clear difference between won and lost deals yet.",
    "My campaign assistant named a false winner in 4% of 6,000 made-up campaigns with no real difference. A plain test did in 22%.",
    "Since mid October, nobody who replied got another campaign email in the next 30 days (0 of 243). Before, 19 of 431 did.",
    "Before 16 October, 92 of 21,775 leads loaded had already bounced once. After I blocked every old bounce, it was 4 of 16,019.",
  ],
  clay: [
    // SOURCES.md row 9 (31 loops enabled across 3 accounts); the lead finder in the past tense, paused 27 Oct. 2 Nov: no
    // "every day" (the builder check: two runs were killed and one task paused, so a day was missed).
    "It started as 31 Clay workflows across 3 accounts, finding new people on a schedule. The searches paused on 27 Oct to save search quota; the lead finder came back in December. Each Clay workflow served one account, wrote its people to Clay Audiences (Clay's saved lists) so nobody was found twice, and posted them to n8n by webhook.",
    // 18 Dec 2026, his words on how it works; 31 Dec 2026, his line around them (the skill-finder row's two sentences).
    // Never name a client.
    "My lead finder searches for companies that fit each of my agency's clients. An AI judge checks fit from each company's website, then it finds the right buyers and verifies their emails within set spend limits. A signals lane scans qualified companies for buying signals (new leaders, open roles and running ads) and moves those companies to the front of the line. From 1 to 29 December it found 41,000+ companies, qualified 11,000 and turned up 1,000+ verified work emails.",
    // 18 Dec 2026 (his words: "account based program for thier whole tam and getting those specific signals for them";
    // "we are building a buying commite that lets us get insight of how desicion would be made and we are also checking
    // continuously that they still work there and all of their activity inside the company and industry"). His approved
    // wording, word for word. Being built: present tense, no results, and the client (an agency client) is never named.
    "For one client's list of target accounts, I map the likely buying committee, check in batches that people still work there, and collect dated public events about each company.",
    // 3 Nov evening, his yes: the line that said the free check figure's numbers in words is cut; the figure above
    // carries every number and caveat it had (FREE_CHECK; tests/how.test.mjs keeps the line as its source).
    // SOURCES.md rows 17 and 18: one batch, never a rate. "multi-provider", never "cheapest first".
    "In one batch, verified emails for 12,030 of 15,514 decision makers (78%), from a multi-provider waterfall with a cap per provider. From October to December: 17,000+ people with a verified email, 76% of those looked up, after a free mail-server check had already taken some out.",
    "Claygent prompts live as code: one shared template, five segments, built by a script, and tested against companies I labelled by hand, after reading its misses, before the 24,506-company run.",
    // Review (2 Nov, truth): the Clay lookalike workflow is live, its n8n caller a prototype, so "I built a Clay
    // workflow"; the line before already says Clay posted people to n8n.
    "I built a Clay workflow that takes a company from n8n by webhook and posts its lookalikes back: 395 companies kept for 77 seed companies, 15 October to 23 December.",
    // SOURCES.md's HubSpot section (2 Nov). "No Salesforce" (his profile). 18 Dec 2026 (his words: "on hubspot we sync
    // every touch"): the 2 Jan 2027 count corrected that to the campaign and mailbox.
    "Through n8n, the campaign and sending mailbox are written on a client's HubSpot contacts, 12,000+ so far.",
  ],
};

// ── The free check before the AI spend (3 Nov 2026): a figure under Clay in depth, before the list ──
// Option 4 of that day's animation mockups (his pick: "other can be in their respected blogs"). NERD.clay[1] says this
// funnel in words; the figure draws it, one market top to bottom, then the bounces after. SOURCES.md rows 11, 12, 13 and
// 15: each bar is its share of the 34,044 (the red hatch on row 2 is the 28% the free mail-server check cut). 24,506 is
// what went to Claygent, its own count, not what the cut left (24,492), so no line says one comes from the other and the
// figure prints no 72%. Drawn to scale, row 3's bar (24,506) is 71.98% of row 1 and the cut leaves 72% (24,492): the 14
// companies between them are under a pixel at this width, so the stack is accepted as drawn (review, 3 Nov), and no line
// says one number came from the other. "16,728 passed" across five segments (the Claygent story's own words). Never
// "qualified", never beside 17,056.
// The bounce row is the bounces story's sentence (SOURCES.md row 31: every lead he loaded, 1 Aug to 15 Oct), the
// teammate's lists beside mine. Review (3 Nov, truth): under "Checked by Claygent" and a head saying "On one market",
// "after the check went in" read as Claygent's drop on that market, so the row says which check (the mail-server
// check, the story's DNS check) and that it covers all the lists he built.
// Each caveat sits under its number, in the site's words: the fit check's is SOURCES.md's short form of the segment
// results ("none of the 5 niches cleared my full bar until I relabelled borderline companies; then 3 did") with the
// Claygent story's "so I don't count those passes as proof" and "Two ran with one check short" (review, 3 Nov: "Not
// every segment had passed its bar" understated it, and 3 of 4 readers could not decode it); the bounces' is their
// story's "so I say after, not because", naming the check. The mockup's "195 companies I labelled" had no source and is
// out.
// 3 Nov, late (his "whatever makes sense"): the figure also sits on the home page, in the Precise Leads entry, where it
// takes the place of two tiles ("2.74% → 0.73%" with the teammate's control, and "34,044 / companies sorted in four
// days"); the bounce row carries the first, and the market row now carries the second's "sorted in four days" (claims
// rows 79 and 82: the one run, 6 to 9 Oct, that sorted all 34,044, the free check and Claygent both). It says the
// sorting took four days, never the people or the emails, and never the bounces, which cover every list he built.
// Review of the home change (3 Nov, later): three of four blind readers asked "sorted into what?" or "sorted how?" of
// "All of them sorted in four days.", so the line names what sorted them: the checks below it (the pipeline doc's
// stages 1 and 3, the free mail-server check and the Claygent fit check, whose undecided rows are re-read).
// `n` is drawn to scale of the first row's; `cut` is a percent of it, hatched in red, the figure's one red mark.
export type FunnelRow = { name: string; sub: string; value: string; n?: number; cut?: number; note?: string };

export const FREE_CHECK: {
  id: string;
  head: string;
  rows: FunnelRow[];
  result: { name: string; sub: string; lines: [string, string]; note: string };
  replay: string;
} = {
  id: "free-check-first",
  head: "On one market, I ran the free check before the AI spend",
  rows: [
    { name: "Companies in the market", sub: "from Clay's search and trade-show directories, 0 data credits", value: "34,044", n: 34044, note: "All of them sorted by the checks below, in four days." },
    { name: "Cut by a free mail-server check", sub: "before a single credit was spent", value: "28%", cut: 28 },
    { name: "Checked by Claygent", sub: "about 0.18 credits each", value: "24,506", n: 24506 },
    {
      name: "Passed",
      sub: "across five segments",
      value: "16,728",
      n: 16728,
      note: "Three segments cleared my bar only after I relabelled borderline companies, so that's not proof. Two missed it and ran; on 3 Nov I merged a check to stop that.",
    },
  ],
  result: {
    name: "Bounces on all the lists I built",
    sub: "after the mail-server check went in",
    lines: ["2.74% (8,649 leads) to 0.73% (2,047 leads)", "a teammate's lists, loaded without it: 2.26% to 2.09%"],
    note: "Not all of that drop is the mail-server check, so I say after, not because.",
  },
  replay: "replay",
};

// ── The inbox fleet (3 Nov 2026): the agency's inbox bot, stage by stage, and where a person decides ──
// Manveen, 3 Nov: "you did not have anything about inboxes we have ramping up killing odering fleet management domain
// renewal all automated but i don;t thnk we mention it"; "start with outcome how it would look on the website and then
// we can build". The outcome he saw and approved: a bot runs the routine parts of the sending inboxes, and a person
// approves anything that costs money or puts a sender at risk. His correction the same day: "but [teammate] built an app
// that tracked renwals we imporved it and built all of the rest" (the bot's git history agrees: 365 of its 386 commits
// are his; the teammate's 16 are the renewal tracker and its reminders, 2 to 5 Mar 2026).
// Every line comes from a read-only, adversarially checked inventory of the bot (3 Nov) and the bot's own files, and
// only what that check marked safe for this site. What it marked missing stays off: the bot orders nothing, renews
// nothing and retires nothing by itself (a person places each order by hand, the providers charge renewals themselves,
// and the retire list is a warning a person acts on), and nothing it runs has raised a send limit yet. Stage 5 is a test
// he described at his standup on 2 Nov, in the past tense, on a subset of the agency's own inboxes (results by the end
// of that week, every inbox only if it works), so it is drawn as an open dot and said as a test as of that date, never
// as running, and never as the bot's (the standup doesn't say which code runs it). "Daily" here names a job's schedule,
// never a record of every day. No client names: "the agency" and "our" only. Each number has a row in his private
// claims draft, checked with claims_check.py --strict-numbers. The truth review the same day corrected four click lines
// against the bot's own files: orders are placed by hand (Slack ordering stays switched off), the setup intake sits
// behind a switch no file shows is on, the warm-up test isn't shown to be the bot's, and the renewal review marks the
// bot's own tracker.
export type InboxStage = {
  /** Drawn beside the stage's number; capitalised, it starts the click's bold head. */
  name: string;
  /** The drawing's grey line under the name. */
  sub: string;
  /** bot: an ink dot (the bot does it). person: circled in red (a person decides). 2 Jan 2027: the open dot (a test) is
      gone with the warm-up test, which never got a recorded result. */
  who: "bot" | "person";
  /** Behind the click. */
  detail: string;
};

const INBOX_STAGES: InboxStage[] = [
  // The bot's order runbook and its 13 Oct handoff: each order is staged as a plan (in Slack or from the command line)
  // and placed by a person, one plan per command, with the spend switch set for that one run; the server's spend
  // switches stay unset, so Slack doesn't order. The plan re-checks price ceilings first, and placing reads the order
  // back. On 12 Oct four plans, 15 domains and 94 inboxes, placed that way.
  {
    name: "order",
    sub: "placed after a yes",
    who: "person",
    detail:
      "The bot keeps each order as a staged plan, made in Slack or from its command line. A person places each one by hand; the bot re-checks it against price ceilings first and reads the order back after. On 12 Oct, 4 orders went through this way: 15 domains and 94 inboxes.",
  },
  // The setup standard (15 Oct, from the providers' and Smartlead's support answers). The intake that writes it runs
  // only behind a switch no file shows is on, so the bot is never said to write it. The fleet watch (daily, no switch)
  // checks inboxes carrying the setup tag against it: a limit changed by hand, a campaign before the ready date. The
  // weekly raises: a volume review set to pilot 6 domains with 5 held flat; it holds below 100 sends a domain, and the
  // pilot domains had sent nothing by 31 Oct, so it had changed 0 limits.
  {
    name: "set up",
    sub: "a standard per type",
    who: "bot",
    detail:
      "I wrote a standard for each inbox type from the providers' and Smartlead's support answers. For Google it's 15 emails a day to start, then 2 more a week, up to 20. On inboxes tagged as set up to it, the daily watch flags a limit changed by hand and an inbox put in a campaign before its ready date. Nothing raises those limits by itself yet: a weekly review is set to pilot that on 6 domains, with 5 kept flat to compare. It waits for 100 sends a domain, and by 31 Oct those domains had sent nothing, so it hadn't changed a limit.",
  },
  // The health weights in the bot's config (each the most points a part can give: placement 45, warm-up 10, bounces 25,
  // connection 20), its letter grades (A from 90, B from 70, C from 50, else D), the 10:00 daily sync, and the feature
  // check of 3 Jul: 442 inboxes scored and graded.
  {
    name: "score",
    sub: "0 to 100, daily",
    who: "bot",
    detail:
      "A daily job pulls every inbox it can read from Smartlead and scores it 0 to 100: up to 45 points for placement tests, 25 for bounces, 20 for connection and DNS and 10 for warm-up, with a letter grade from A to D. Its first full run, on 3 Jul, scored and graded 442 inboxes.",
  },
  // The fleet watch (10:30 daily, no switch; posts only problems that start, each with what to do) and its 12 kinds; SPF,
  // DKIM and DMARC inside the daily sync; the Monday blocklist check (Spamhaus DBL, SURBL, URIBL).
  {
    name: "watch",
    sub: "16 kinds of problem",
    who: "bot",
    detail:
      "A daily fleet watch looks for 16 kinds of problem; the daily post covers the 8 that need action, only the new ones, each with a suggested fix. The 16 include warm-up switched off, a disconnected inbox, bounces of 4% or more on a domain, a domain on a blocklist, and an inbox in a campaign before its ready date. Every day the bot also checks each domain's SPF, DKIM and DMARC, and every week it checks every domain against 3 blocklists.",
  },
  // His standup, 2 Nov, in the past tense ("I did a test on a subset of inboxes"): a test on the agency's own inboxes
  // that raises or lowers each inbox's warm-up from placement tests, how it does in active campaigns and in warm-up; "by
  // the end of this week, we'll know if it works or not"; every inbox only if it works. The standup says "it", never
  // which code, so the bot isn't named. Smartlead runs the warm-up (the bot's 8 Oct audit: Smartlead's own warm-up owns
  // warm-up).
  {
    name: "warm-up",
    sub: "watched below 90",
    who: "bot",
    detail:
      "Smartlead does the warming itself. The bot tracks every inbox whose warm-up score drops below 90 until it recovers. In November we cut 32 of them to 10 warm-up emails a day; I have no proof yet that the cut helps.",
  },
  // The kill rule (agreed 8 Oct; a warning only, a person decides and acts): two strikes 7 or more days apart, one test
  // under 50% on 20 or more seeds, or a failing domain; its binomial note (about 17%, near 3%); the first live run, 33 to
  // retire of 301 judged (33 + 7 + 143 + 118); the Tuesday post.
  {
    name: "retire list",
    sub: "a two-strike rule",
    who: "person",
    detail:
      "A two-strike rule reads the placement tests and posts a weekly list of inboxes to retire; a person makes the call. An inbox lands on it after two failed tests at least a week apart, one test under 50% on 20 seeds or more, or a failing domain. It takes two strikes because one 20-seed test wrongly flags a good inbox (one that truly lands 85% in the inbox) about 17% of the time; two strikes bring that near 3%. Its first run judged 301 inboxes and flagged 33.",
  },
  // The renewal review (09:50 daily, 7 days ahead; keep, retire or check per inbox, with copy-ready support messages).
  // Its cron passes --flag-tracker, which marks DROP or CHECK on the bot's own tracker rows, so "changes nothing" is said
  // only of the provider; retiring is an approver's button. The billing watch: every 2 hours, 09:05 to 21:05.
  {
    name: "before the bill",
    sub: "keep, check or retire",
    who: "person",
    detail:
      "A daily review looks 7 days ahead at the provider bills and sorts each inbox on them into keep, check or retire, with the cancel message already written. It changes nothing at the provider; it only marks the retire and check inboxes on the bot's own tracker, and retiring is a person's call. Every 2 hours through the day, a billing watch flags any subscription that failed to renew, failed payment or was cancelled.",
  },
];

const INBOX_KEY = { bot: "the bot does it", person: "a person decides" };
// The kill rule's binomial note, said plainly: "a good inbox" is one that truly lands 85% in the inbox.
const INBOX_NOTE = "one test wrongly flags a good inbox about 17% of the time; two strikes, about 3%";
const INBOX_GATES = INBOX_STAGES.flatMap((s, i) => (s.who === "person" ? [i + 1] : []));

/** A stage's bold head behind the click: "Order, a person decides." */
export const stageHead = (s: InboxStage) => `${s.name[0].toUpperCase()}${s.name.slice(1)}, ${INBOX_KEY[s.who]}.`;

export const INBOX = {
  lead: "A bot runs the routine work on our sending inboxes; a person decides what we buy and what we retire.",
  stages: INBOX_STAGES,
  key: INBOX_KEY,
  note: INBOX_NOTE,
  /** The drawing's reading, built from what it draws, so the markdown copy prints every drawn word. */
  label: `Our inbox bot, stage by stage: ${INBOX_STAGES.map((s, i) => `${i + 1} ${s.name}, ${s.sub}.`).join(" ")} Steps ${INBOX_GATES.slice(0, -1).join(", ")} and ${INBOX_GATES.at(-1)} are circled in red: ${INBOX_KEY.person}. A dot means ${INBOX_KEY.bot}. Red note: ${INBOX_NOTE}.`,
  // The inventory's count, read from the bot's database on 2 Nov: about 72 + 281 tracked inboxes.
  caption: "About 350 sending inboxes tracked, as of 2 Nov.",
  // His wording (3 Nov), and git's count (the bot's log, 3 Nov: 343 commits plus his 22 pull-request merges, of 386).
  credit: "My teammate built its renewal tracker; I improved it and built the rest: 650 of the bot's 671 commits are mine.",
  summary: "How the inbox bot works",
  // The inventory's missing list, said once: a person places each order, renewals are the providers' own, retiring is
  // a person's button.
  never: "The bot never orders, renews or retires anything by itself.",
};

// ── Check it yourself: what to click, and what you'll see ──
// The public READMEs, as snapshotted 29 to 31 Oct: champion-move-checker lines 12 to 16 ("8/29", BLOCKED);
// n8n-workflow-tests line 9 (45 tests); tender-radar-showcase line 56 (the three weeks it crashed, 21 July to 11
// August). His GitHub profile README, line 3 (read 2 Nov).
export type LiveItem = { id: string; href: string; label: string; code?: string; text?: string; extra?: { href: string; label: string } };
export type LogEntry = { id: string; date: string; text: string; link?: { href: string; label: string } };

export const LIVE: { items: LiveItem[]; privacy: string; log: LogEntry[] } = {
  items: [
    {
      id: "live-champion",
      href: "https://github.com/Manveen07/champion-move-checker",
      label: "champion-move-checker ↗",
      code: "python -m champion gate cases/dev.jsonl --matcher naive",
      // 10 Nov (blind readers, 3 of 3: "sounds like a chess tool"): what the repo is, in the job agent profile's words.
      text: "prints BLOCKED: a plain name match gets 8 of 29. The tool finds a past customer at their new company.",
    },
    {
      id: "live-n8n",
      href: "https://github.com/Manveen07/n8n-workflow-tests",
      label: "n8n-workflow-tests ↗",
      code: "npm test",
      text: "runs 45 tests on a small n8n workflow.",
    },
    // 9 Nov, late (his pick, "Drop them"): Tender Radar left Check it yourself; its AI step is down since September, and
    // the corrections log's 3 Nov entry says so.
    {
      // Round 4 (2 Nov): the link only. Its gloss ("where I've measured it, each project says how often it's wrong",
      // from the profile README) was flagged as AI-sounding by 3 of 4 round 3 readers; the repos above show it.
      id: "live-profile",
      href: "https://github.com/Manveen07",
      label: "My GitHub profile ↗",
    },
  ],
  // Review (2 Nov, truth): no screen share of day-job tools, so no demo offer; Say hi offers the call.
  privacy: "Day-job code stays private.",
  // Where he corrected his own public claims, newest first. A new entry goes in the same commit as the correction it
  // records; tests/how.test.mjs warns when the newest is more than 21 days old. The two 1 Nov entries carry no commit
  // link: that commit's diff shows old comments with internal folder names (decision 4).
  log: [
    {
      // 2 Jan 2027: the upload script had counted 0 in, too early; the campaign's own read-back says 942.
      id: "log-2027-01-02-launch",
      date: "2027-01-02",
      text: "Corrected my launch example. It said none of an upload's 1,341 leads had landed; 942 had, and the sending tool's lead limit cut off the other 399.",
    },
    {
      // 2 Jan 2027: the tracker's 67 rows held 3 copied-in colleagues and 4 people who registered without replying.
      id: "log-2027-01-02-meetup",
      date: "2027-01-02",
      text: "Corrected my meetup line. It said 67 people replied, but that count held 3 colleagues copied in and 4 people who registered without replying. It now gives registrations and who came.",
    },
    {
      // 2 Jan 2027 (his yes): a field-by-field count in the client's HubSpot.
      id: "log-2027-01-02-hubspot",
      date: "2027-01-02",
      text: "Corrected my HubSpot line: the sync stamps the campaign and mailbox on each contact. It doesn't log every touch.",
    },
    {
      // 31 Dec 2026 (his words: both "came from one day's Slack report that wasn't deduplicated, so remove both").
      id: "log-2026-12-31-lead-finder",
      date: "2026-12-31",
      text: "Took two wrong numbers off my lead finder: 46,000+ companies judged and 15,700 people found. Both came from one day's Slack report that wasn't deduplicated, so some were counted more than once. The line now covers 1 to 29 December and counts each company once per client.",
    },
    {
      // 18 Dec 2026 (his words, 18 Dec 2026, the job agent's candidate profile "Update 18 Dec 2026"; "on hubspot we sync every touch").
      id: "log-2026-12-18-lead-finder",
      date: "2026-12-18",
      text: "Updated my lead finder lines with its first 18 days for 4 clients, and my HubSpot line: the sync now writes every outreach touch, not only replies.",
    },
    {
      // 9 Dec (Manveen: "it runs for 4 clients now"; gtm always-on sourcing resumed 8 Dec).
      id: "log-2026-12-09-lead-finder",
      date: "2026-12-09",
      text: "Updated my lead finder lines: it was paused from 27 Oct, came back on 8 Dec, and now runs for 4 clients.",
    },
    {
      // 9 Nov, late (jury, truth): "since 3 Nov a miss stops the run" on this page and the home page's figure said the
      // gate runs live; SOURCES.md "Claygent production gate (3 Nov 2026)": merged, and the lead finder it guards is paused.
      id: "log-2026-11-09-claygent-gate",
      date: "2026-11-09",
      text: "Corrected how I described my Claygent gate: it said a miss stops the run since 3 Nov. I merged that check on 3 Nov, but the lead finder it was built for has been paused since 27 Oct and doesn't run it yet.",
    },
    {
      // Round 6 (2 Nov, the round 5 jury's blocker): the 1 Nov run ended "success" with 8,274 403 errors (a suspended
      // key), and the classified total has stood at 3,671 since 3 Sep. The session's wording.
      id: "log-2026-11-03-tender-radar",
      date: "2026-11-03",
      text: "Took Tender Radar off my home page: its AI step had been failing on every new notice since September (a suspended API key), and no run went red for it.",
    },
    {
      // The reviews of 2 Nov: the live page said one segment (5) cleared only after a relabel; segments 1 and 4 did too.
      id: "log-2026-11-02-claygent",
      date: "2026-11-02",
      text: "Corrected my Claygent story. It said one segment cleared my bar only after a relabel; three did.",
    },
    {
      id: "log-2026-11-02-headline",
      date: "2026-11-02",
      text: "Rewrote this page's headline again. \"Hold the rest for a person\" read as something my workflows always do, and two Claygent segments had run with a failed gate.",
    },
    {
      id: "log-2026-11-01-claygent-rows",
      date: "2026-11-01",
      text: "Took two rows off my Claygent chart: one was scored against a cheap AI model's answers instead of my labels, and the other had my labels on only 10 of its 25 rows.",
    },
    {
      id: "log-2026-11-01-headline",
      date: "2026-11-01",
      text: "Rewrote this page's headline. It said more than my tests could back: two Claygent segments had run with a failed gate.",
    },
    {
      id: "log-2026-10-31-leaks",
      date: "2026-10-31",
      text: "A later audit found two more leaks in my leadlens test, so its 9 of 11 needs a re-run.",
      link: { href: "/writing/schema-as-eval-spec", label: "the note" },
    },
    {
      id: "log-2026-10-31-rate",
      date: "2026-10-31",
      // c7ac598 took out the pooled wrong-alert bound ("up to about 5%"), not the per-set scores.
      text: "Took a wrong-alert rate out of champion-move-checker's README: too few blind cases to claim one.",
      link: { href: "https://github.com/Manveen07/champion-move-checker/commit/c7ac598fc568649740da1d30ab8d559c0b06ec76", label: "c7ac598 ↗" },
    },
    {
      id: "log-2026-09-26-answer-key",
      date: "2026-09-26",
      text: "Two of my own labels in the drawing test were wrong, and the AI was right.",
      link: { href: "/writing/marking-the-ais-homework", label: "the post" },
    },
  ],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2 Nov" from "2026-11-02", the way the log shows a date. */
export const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
/** The log's summary line names its newest entry, so a reader can see it is kept up. Round 5 (2 Nov): "Where I
    corrected myself (newest: …)" until then (the round 4 founder flagged it). */
export const logSummary = () => `My corrections log (last entry ${shortDate(LIVE.log[0].date)})`;

// ── Say hi ──
// 2 Nov: "our process stops at the reply, so there's no meetings number" is cut (decision 3); the hours line says
// where he is (home keeps its own hours line).
// Round 5 (2 Nov): the ask without the question (data/portfolio.ts SAY_HI.ask, held equal by a test).
export const CONTACT = {
  ask: "If you're hiring a GTM engineer, email me about the role.",
  where: "I'm in Delhi and can work US or UK hours.",
  results: "I'll walk you through campaign results on a call.",
};

// ── What the page draws, and its section labels ──
// Manveen, 29 Oct: "people don't have that much intrest to read wall of text we want it to be easily consumable", and
// "i want it edgey i don't want it to be safe make everything casual", "not cocky". Pictures and numbers carry the
// page; the long words sit behind clicks.
export const VISUAL = {
  // The share card (app/how-i-build/opengraph-image.tsx): the h1, then the miss circled. The caveat travels with the
  // number (SOURCES.md row 34). Review (2 Nov, Karpathy): the reviewer was the Claude session that wrote the rubric.
  share: ["43 of 50", "agreed with the Claude session that wrote the rubric, under my 90% bar, so I held the list"] as [string, string],
  // Cut 3 (2 Nov): the hero's links down the page ("What I can do", "Check it yourself") went; the rail does the job.
  // 10 Nov (his ask: "easy to follow"): back, as the page's map under the h1: four jumps in the sections' own labels.
  // A phone has no rail, and a reader who gives the page ten seconds sees where the proof, the misses and the tests are.
  heroLinks: [
    { label: "What I've built", href: "#skills" },
    { label: "What I caught", href: "#failures" },
    { label: "How I test", href: "#how-i-test" },
    { label: "Check it yourself", href: "#live" },
    // 10 Nov (blind readers, 3 of 3): the resume sat only at the foot of the page.
    { label: "R\u00e9sum\u00e9 (PDF)", href: "/resume.pdf" },
  ] as { label: string; href: string }[],
  stories: {
    claygent: {
      head: "Claygent, Clay's AI step that reads websites, said no to the good companies",
      // 9 Nov (jury, hiring manager): "tuned on" is jargon to a RevOps reader; the same fact in plain words.
      caption: "Grey rows are ones I used while rewriting the prompt, or labelled after seeing its answers.",
      // 9 Nov (the first-story shape): one line from the story behind the click, in its words ("I rewrote it as a
      // briefing, the way you'd brief a new SDR"; two readers called it the most relatable idea on the page). Never "25
      // companies I labelled": only 10 of the 25 tuning rows carry his labels. The tag names whose labels and when; the limit is the
      // free check figure's caveat (FREE_CHECK.rows[3].note) with the story's scope ("Since 3 Nov it does in this market").
      lines: ["I rewrote its prompt as a briefing, the way you'd brief a new SDR."],
      // Jury (9 Nov, truth): "my labels" alone overclaimed: the segment bar's agreement partly used a cheap AI judge's key,
      // and only 10 of the 25 tuning rows carry his labels. The tag says which rows: the chart's, his labels, the 30 written
      // after seeing its answers.
      checked: "checked against: my labels on these rows",
      // 9 Nov, late (jury, truth): "since 3 Nov a miss stops the run" said the gate runs live; SOURCES.md "Claygent production
      // gate (3 Nov 2026)": "Merged", never "now stops" (the lead finder's checkout lacks it, and the finder is paused).
      // 30 words (the page's cap for a visible block): FREE_CHECK.rows[3].note with the story's scope. "companies" (truth:
      // "ones" read as relabelled segments) and "their bar" (hiring manager: "my bar" two cards from "my 90% bar" read as
      // the same bar).
      // 10 Nov (blind readers, 3 of 3 re-read it three times; his call: "they all ar true either way"): this limit opens
      // the story's click instead of sitting above it (moved, not removed). The caption above still says whose labels.
      limitInClick: true,
      limit: "Three segments passed only after I relabelled borderline companies, which isn't proof; two missed their bar and ran, so on 3 Nov I merged a check that stops a miss.",
      // The four good ones are his labels in the tuning set; the r4 and r6 runs answer "fit" for all four after the
      // rewrite. The last row is segment 5's 30 later rows he labelled: 18 good, all 18 answered "fit". He labelled
      // them after reading the model's answers, so the caveat sits in the row's own label (2 Nov), and both rows after
      // the fix are greyed, not highlighted. Retired 1 Nov: "30 of 30, none lost" and "25 of 25".
      rows: [
        { label: "Good ones kept, before", n: 4, filled: 0, value: "0 of 4", kind: "bad" },
        { label: "Same 4, after", n: 4, filled: 4, value: "4 of 4", kind: "tuned" },
        { label: "30 more, labelled after its answers", n: 18, filled: 18, value: "18 of 18 good ones", kind: "tuned" },
      ],
    },
    bounces: {
      head: "Mail servers that bounce you anyway",
      // 9 Nov (jury, founder and hiring manager): the card sat under "what I changed" but said the change only in a
      // passive caption, under the second chart. The change is now the card's line, in the Deliverability row's words
      // ("I screened out high-bounce mail servers") and the caption's ("before any paid lookup"); it also says what "the
      // screen" in the chart is.
      caption: "505,461 of our sends by receiving server.",
      // `shown` is printed exactly as the claims table writes it (one decimal for the servers, two for the lists); the
      // width is value / 5.1, one scale for both groups.
      bars: [
        { label: "Google", value: 0.5, shown: "0.5%", skipped: false },
        { label: "Barracuda", value: 2.4, shown: "2.4%", skipped: true },
        { label: "Mimecast", value: 5.1, shown: "5.1%", skipped: true },
      ],
      resultHead: "Bounce rate before and after 16 Sep: my lists, and a teammate's that skipped the screen",
      result: [
        { label: "Mine, before (8,649 leads)", value: 2.74, shown: "2.74%", skipped: false },
        { label: "Mine, after (2,047 leads)", value: 0.73, shown: "0.73%", skipped: false },
        { label: "Teammate's, before", value: 2.26, shown: "2.26%", skipped: false },
        { label: "Teammate's, after", value: 2.09, shown: "2.09%", skipped: false },
      ],
      // Round 3 (2 Nov): "After, not because:" is cut (two round 2 readers flagged it, two called it cryptic); the
      // teammate's bars carry the control, and the story behind the click still says "after, not because". Round 5 (2 Nov):
      // "Not all of the drop is the screen." read as a tagline to the round 4 recruiter; the line now says what the
      // teammate's bars show (SOURCES.md row 31: "a teammate's unscreened uploads 2.26% then 2.09%", "so not all of the
      // drop is the screen").
      after: "The teammate's list fell a little too, so the screen isn't the whole cause.",
      // 9 Nov (the first-story shape): what the bars were checked against, in the bounces story's words ("A teammate's
      // lists, loaded without it"); the chart already prints the limit (`after`).
      lines: ["I screened out high-bounce mail servers before any paid lookup."],
      checked: "checked against: a teammate's lists",
      limit: "",
    },
  },
  // Each click says what it opens (round 6, 2 Nov, 2 of 3 jurors: "How it actually went" on all six read as a template,
  // and nothing told a reader which one was worth opening). His phrase starts the label where it fits. Keyed by the
  // story's id or the card's slug.
  clicks: {
    "held-list": "How the held list actually went",
    identity: "How the re-run actually went",
    claygent: "How the Claygent rewrite went",
    bounces: "How the mail-server split went",
    "caught-my-own-test": "How the leadlens test actually went",
    "crm-second-opinion": "How the lead routing test went",
    "labelled-drawings": "How the drawing test actually went",
    // 3 Nov: the click under the agents lines (SPLIT above).
    "on-its-own": "What runs on its own, and what waits for a person",
    // 9 Nov, late: How I test's own click, holding the testing list that sat in the pipeline click.
    "how-i-test": "How each test works",
  } as Record<string, string>,
  // The rail on wide screens, read top to bottom as one story.
  kickers: {
    agents: "Me and my agents",
    // Verify loop round 2 (2 Nov): was "One habit, with receipts" (4 of 4 round 1 readers flagged it as a slogan); now a
    // plain label for what the row shows.
    habits: "Before I change a rule",
    // Cut 1: two stories showed here; the email check is the habit card's (v2.1). 9 Nov: three stories, the held list
    // first (HELD), and the section opens the page. Round 5 (2 Nov): "Two times it
    // broke" until then; the round 4 agency reader called the bounce chart under it his strongest deliverability proof,
    // and the old label undersold it.
    // 9 Nov, late (his ask, "we should not undersell"): it follows What I've built, and its label says what the three
    // stories show: how he checks the work (an AI check, an AI step, a data check). Was "What broke, and what I changed".
    // 9 Nov, late (jury, founder): "How I check the work" right after "How I test" read as the same thing; the stories are
    // what he caught and changed, and they now come straight after What I've built.
    failures: "What I caught, and what I changed",
    // v2.1 (2 Nov): the gaps are one "Not yet" line under the rows, so the kicker names what he can do.
    // 9 Nov, late (his pick, "What I've built"): the rows are the systems he built, and they open the page.
    skills: "What I've built",
    // 9 Nov, late (his ask: workflows "tested like software", and he "should know if anything breaks or goes live").
    testing: "How I test",
    // 3 Nov: the agency's inbox bot, after the skills and their clicks (his ask; the mockup he approved).
    fleet: "The inbox fleet",
    live: "Check it yourself",
    contact: "Say hi",
  },
};

// ── 10 Nov (his ask: "someone visiting my website get's my skills without that wall of text", "does not undersell"):
// each row of What I've built and How I test leads with its figure, a few words lifted from the row's own sentence, so a
// skimmer reads nine results and seven tests without reading a paragraph. Nothing here may say more than its sentence:
// the gate is "merged", never running; the agents "draft". components/SkillRows.tsx draws it above the title. ──
export const FIGS: Record<string, string> = {
  "skill-roundtable": "41 positive replies from 1,820 emails",
  "skill-event": "90 registered, 45 came",
  "skill-finder": "11,000 companies qualified in December",
  "skill-clay": "34,044 companies to 12,030 emails",
  "skill-emails": "Verified emails for 17,000+ people",
  "skill-phone": "Phone numbers for 96 of 98",
  "skill-lookalike": "431 lookalike companies",
  "skill-inbox": "571 inbox problems flagged",
  "skill-launch": "2,195 of 7,819 email versions refused",
  "skill-listcheck": "426 people stopped",
  "skill-deliverability": "Bounces 2.7% to 0.7%",
  "skill-exclusions": "13 live leads removed",
  "skill-agents": "77 of 85 replies drafted",
  "skill-stop": "A reply pauses the other channel",
  "skill-sorter": "Live for the agency and 4 clients",
  "skill-assistant": "55 of 55 yeses found",
  "skill-crm": "12,000+ HubSpot contacts synced",
  "skill-alerts": "381 of 666 alerts sorted without me",
  "skill-inbound": "206 tests pass",
  "skill-warmup": "7,000 sends, no spam complaints",
  "test-signals": "98 tests, 25 passed",
  "test-suite": "872 tests",
  "test-code": "149 tests",
  "skill-n8n": "Alerts on 72 workflows",
  "test-alerts": "Flagged a dropped reply",
  "skill-python": "60 tests, a release gate",
  "test-gates": "Blocks an unchecked send",
  "test-stop": "Gate merged 3 Nov",
};

// ── 10 Nov (blind readers, 3 of 3: seven rows of test counts lost them): How I test shows this many rows; the rest sit
// behind one click whose label counts and names them from their own titles (components/SkillRows.tsx). ──
export const TESTS_SHOWN = 3;
export const moreLabel = (rest: { title: string }[]) => `${rest.length} more: ${rest.map((s) => s.title).join(", ")}`;

// ── 10 Nov (his ask: "any impovement you want to make on landing page"; the blind readers' top gap on /how-i-build was
// no result on the first screens, and home had none either): home shows the first rows of What I've built right under
// the hero, the same rows and sentences as /how-i-build, with one link to the rest. ──
// 31 Dec 2026 (his go): picked by id, no longer the first four. The lead finder leads (his newest result), and the two
// HubSpot builds are in; bounces, emails found and the Clay market are out of the tiles because the Work section right
// below prints the same numbers with their caveats (data/portfolio.ts JOBS, FREE_CHECK). /how-i-build keeps all ten.
// 2 Jan 2027 (his yes): six builds, the campaign first; the event and both HubSpot rows are on /how-i-build only.
const HOME_ROWS = ["skill-roundtable", "skill-finder", "skill-emails", "skill-agents", "skill-inbox", "skill-alerts"];
// 2 Jan 2027, later: the same six, then one line of links to six more tiles, each a name and its number (data above).
const ALSO: [string, string][] = [
  ["skill-phone", "phone finder, 96 of 98"],
  ["skill-lookalike", "lookalike engine, 431 companies"],
  ["skill-stop", "stop on reply, 4 accounts"],
  ["skill-assistant", "campaign assistant, 55 of 55"],
  ["skill-launch", "launch checks, 34 campaigns"],
  ["skill-listcheck", "list check, 426 stopped"],
];
export const HOME_BUILT = {
  id: "systems",
  rows: HOME_ROWS.map((id) => SKILLS.find((s) => s.id === id)!),
  also: { label: "Also built:", links: ALSO.map(([id, label]) => ({ label, href: `/how-i-build#${id}` })) },
  link: { label: `All ${SKILLS.length}, and how I test them \u2192`, href: "/how-i-build#skills" },
};
