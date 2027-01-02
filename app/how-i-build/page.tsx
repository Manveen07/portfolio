import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOW, AGENTS, SPLIT, HABITS, HELD, TESTING, FAILURES, PIPELINE_STEPS, NERD, INBOX, LIVE, CONTACT, VISUAL, CAMPAIGNS, moreLabel, stageHead } from "@/data/how";
import { WORKFLOWS, ALSO_BUILT, WATCH, methodHead } from "@/data/workflows";
import { ME, PHOTO } from "@/data/portfolio";
import { PROOF } from "@/data/proof";
import { Inline } from "@/components/Prose";
import { StoryText } from "@/components/StoryParts";
import A from "@/components/A";
import ProofCard from "@/components/ProofCard";
import HabitRow, { PenExhibit } from "@/components/HabitRow";
import StoryCard from "@/components/StoryCard";
import SkillRows from "@/components/SkillRows";
import Flow, { FlowKey } from "@/components/Flow";
import FixLog from "@/components/FixLog";
import OpenOnHash from "@/components/OpenOnHash";
import LoopSketch from "@/components/sketches/LoopSketch";
import AgentLanes from "@/components/sketches/AgentLanes";
import PipelineSketch from "@/components/sketches/PipelineSketch";
import InboxFleet from "@/components/sketches/InboxFleet";
import FreeCheckFirst from "@/components/sketches/FreeCheckFirst";
import OnItsOwn from "@/components/sketches/OnItsOwn";
import { ClaygentUnits, BounceBars } from "@/components/HowCharts";
import { pageJsonLd, ldJson } from "@/lib/md/person";

// How Manveen works, his AI edge, his skills and things a stranger can check, for a GTM founder or hiring manager with
// about 30 seconds (2 Nov 2026; design: the 2 Nov design doc, outside this repo). Order: the h1 and its two sub lines,
// his agents and where a person approves, what he can do in one sentence per skill and one "Not yet" line (the pipeline
// and the details behind one click; right after the agents since the verify loop's round 3, 2 Nov: the round 2
// recruiter gave up in "Two times it broke" before reaching it, and three readers called it the most useful part for a
// hirer), one miss he acted on (the held-list card, in the first screen until round 4, 2 Nov: three round 3 readers
// thought the home page's link "hadn't changed pages"; its own section after the skills in round 4; since round 5,
// behind a "How it actually went" click right under the skills rows, as all 4 round 4 readers said its story repeats
// what home and the Checking AI output row already tell), a habit from the day job (the email check, replayed before
// switching, its story behind the card's click), two day-job failures, what to click, and how to reach him. Numbers
// and pictures carry the page; every longer text sits behind a <details> (no JavaScript needed to open one).
// Words in data/how.ts; markdown copy at /how-i-build.md (lib/md/how.ts). The voice is his, casual on purpose.
// 3 Nov: the inbox fleet (the agency's inbox bot, stage by stage, and where a person decides) sits after the skills
// and their clicks, before the habit (his ask: "you did not have anything about inboxes").
// 9 Nov (his ask: "readable and understanble ... show them how i am diffrent not just someone uses ai to build"; his pick
// of three judged outlines, "Proof first"): the order is now the h1, What broke and what I changed (the held list, then
// Claygent and the mail servers, each with what it was checked against and its limit), What I can do, Before I change a
// rule, Me and my agents, The inbox fleet, Check it yourself, Say hi (the call offer before the hours line). Four readers had found the measured miss three
// screens down, behind a click, under an agents drawing every AI builder has.
// 2 Jan 2027 (his ask: "how i build should be focuse on gtm workflows and how i work"): the order is now two campaigns (and, later that day, one research job), the
// five GTM workflows he runs as flows (components/Flow.tsx, words in data/workflows.ts), the five ways he works, each with the
// story that shows it (the stories, the habit and the tests from before), Also built, Check it yourself, Say hi. The agents'
// and the inbox bot's drawings sit in the clicks of their own workflows. Every id from before still opens something.

const DESCRIPTION = `${HOW.headline} ${HOW.sub.join(" ")}`;

export const metadata: Metadata = {
  title: `${HOW.searchTitle} | Manveen Singh`,
  description: DESCRIPTION,
  alternates: { canonical: "/how-i-build", types: { "text/markdown": "/how-i-build.md" } },
  openGraph: { title: HOW.title, description: DESCRIPTION, url: "/how-i-build", type: "website", siteName: "Manveen Singh", locale: "en_US" },
  twitter: { card: "summary_large_image", title: HOW.title, description: DESCRIPTION },
};

const CHARTS: Record<string, () => React.ReactElement> = {
  claygent: ClaygentUnits,
  bounces: BounceBars,
};

/** One day-job story: its chart, what it was checked against, its click. */
function story(id: string) {
  const s = FAILURES.stories.find((x) => x.id === id)!;
  const v = VISUAL.stories[id as keyof typeof VISUAL.stories];
  const Chart = CHARTS[id];
  const inClick = "limitInClick" in v && v.limitInClick;
  return (
    <StoryCard
      id={s.id}
      head={v.head}
      picture={<Chart />}
      caption={v.caption}
      lines={v.lines}
      checked={v.checked}
      limit={inClick ? undefined : v.limit}
      click={<StoryText s={s} lead={inClick ? v.limit : undefined} />}
    />
  );
}

/** What sits under a workflow's last step: the inbox bot stage by stage, and how the reply agents and a person share the work. */
const CLICKS: Record<string, () => React.ReactElement> = {
  "inbox-fleet": () => (
    <>
      <p className="flow-credit">{INBOX.creditShort}</p>
      <details className="more" id="inbox-bot">
        <summary>
          <span className="more-line more-label">{INBOX.summary}</span>
          <span className="more-hint" aria-hidden="true" />
        </summary>
        <p className="body">{INBOX.lead}</p>
        <p className="body">{INBOX.credit}</p>
        <figure className="pipe">
          <InboxFleet />
          <figcaption className="cap">{INBOX.caption}</figcaption>
        </figure>
        <ol className="steps-full">
          {INBOX.stages.map((s) => (
            <li key={s.name}>
              <b>{stageHead(s)}</b> {s.detail}
            </li>
          ))}
        </ol>
        <p className="body">{INBOX.never}</p>
      </details>
    </>
  ),
  "built-replies": () => (
    <details className="more" id={SPLIT.id}>
      <summary>
        <span className="more-line more-label">{VISUAL.clicks[SPLIT.id]}</span>
        <span className="more-hint" aria-hidden="true" />
      </summary>
      <AgentLanes />
      {AGENTS.lines.map((line) => (
        <p key={line} className="body">
          {line}
        </p>
      ))}
      <OnItsOwn />
    </details>
  ),
};

export default function HowIBuild() {
  const K = VISUAL.kickers;
  return (
    <>
      {/* 3 Nov: the page about him, by him, in schema.org terms (lib/md/person.ts). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageJsonLd("/how-i-build", "AboutPage", HOW.title, DESCRIPTION)) }} />
      <section id="top" className="wrap sec hero how">
        <div className="hero-head">
          {PHOTO && (
            // 72px beside the h1 on a phone, 176px from 720px, in the rail from 1100px (globals.css, .how .photo).
            <Image className="photo" src={PHOTO.src} alt={PHOTO.alt} width={PHOTO.width} height={PHOTO.height} sizes="(max-width: 719px) 72px, 176px" priority />
          )}
          {/* Round 6 (2 Nov): a kicker above the h1, as home has, so the page doesn't read as home reloaded. */}
          <p className="kicker hero-kicker">{HOW.kicker}</p>
          <h1>{HOW.headline}</h1>
          {/* In the head block, so it sits right under the h1 beside the photo (globals.css, .how .how-sub). Two lines
              since round 4 (2 Nov), each 30 words or fewer. */}
          <div className="how-sub">
            {HOW.sub.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {/* 10 Nov (his ask: "build social proof to a recuiter that visits how i build page"): the one outside
                voice he has, home's own sentence (data/portfolio.ts REFERENCE), on the first screen. */}
            <p className="how-ref">{HOW.reference}</p>
            {/* 10 Nov (blind readers, 3 of 3): where he is and the hours he works sat only in the last line of the page. */}
            <p className="how-ref">{CONTACT.where}</p>
          </div>
        </div>
        {VISUAL.heroLinks.length > 0 && (
          <p className="links">
            {VISUAL.heroLinks.map((l) => (
              <A key={l.href} href={l.href} className="">
                {l.label}
              </A>
            ))}
          </p>
        )}
      </section>

      <section id="skills" className="wrap sec">
        <h2 className="kicker">{K.workflows}</h2>
        <div className="skill-group" id={CAMPAIGNS.id}>
          <h3 className="skill-group-head">{CAMPAIGNS.head}</h3>
          <SkillRows rows={CAMPAIGNS.rows} level={4} />
        </div>
        <LoopSketch />
        <FlowKey />
        {WORKFLOWS.map((w, i) => (
          <Flow key={w.id} w={w} n={i + 1}>
            {CLICKS[w.id]?.()}
          </Flow>
        ))}
        <details className="more" id="nerd">
          <summary>
            <span className="more-line more-label">{NERD.summary}</span>
            <span className="more-hint" aria-hidden="true" />
          </summary>
          <figure className="pipe">
            <PipelineSketch />
            <figcaption className="cap">{NERD.caption}</figcaption>
          </figure>
          <ol className="steps-full">
            {PIPELINE_STEPS.steps.map((s) => (
              <li key={s.name}>
                <b>{s.name}{s.gate ? " (gate)" : ""}.</b> {s.what} <span className="check">Check: {s.check}</span>
              </li>
            ))}
          </ol>
          <h3 className="nerd-head">{NERD.clayHead}</h3>
          {/* 3 Nov (option 4 of the animation mockups): the funnel the Clay list's second line tells in words, drawn. */}
          <FreeCheckFirst />
          <ul className="nerd-list">
            {NERD.clay.map((t) => (
              <li key={t}>
                <Inline s={t} linkClass="link" />
              </li>
            ))}
          </ul>
        </details>
      </section>

      {/* 2 Jan 2027: how he works, in the five steps home's strip names, each with the story that shows it. The stories keep
          their shape and ids (components/StoryCard.tsx, HabitRow.tsx). */}
      <section id="failures" className="wrap sec">
        <h2 className="kicker">{K.failures}</h2>
        <h3 className="method-head">{methodHead("code")}</h3>
        {story("claygent")}
        <h3 className="method-head">{methodHead("sample")}</h3>
        <StoryCard
          id="held"
          head={HELD.head}
          picture={<PenExhibit x={HELD.exhibit} />}
          lines={[HELD.caught]}
          checked={HELD.checked}
          click={
            <details className="more held-click" id="held-click">
              <summary>
                <span className="more-line more-label">{VISUAL.clicks["held-list"]}</span>
                <span className="more-hint" aria-hidden="true" />
              </summary>
              <ProofCard c={PROOF["held-list"]} density="full" level={4} links={false} title={false} />
            </details>
          }
        />
        <div id="habits">
          <h3 className="method-head">{methodHead("replay")}</h3>
          {HABITS.map((h) => (
            <HabitRow key={h.id} h={h} />
          ))}
        </div>
        <h3 className="method-head">{methodHead("watch")}</h3>
        <div id={WATCH.id} className="storycard">
          <PenExhibit x={WATCH.exhibit} />
          <p className="habit-cap">{WATCH.line}</p>
          <details className="more" id="how-i-test">
            <summary>
              <span className="more-line more-label">{VISUAL.clicks["how-i-test"]}</span>
              <span className="more-hint" aria-hidden="true" />
            </summary>
            <div id="more-tests">
              <SkillRows rows={TESTING} ledger level={4} />
            </div>
            <ul className="nerd-list" id="how-each-test">
              {NERD.testing.map((t) => (
                <li key={t}>
                  <Inline s={t} linkClass="link" />
                </li>
              ))}
            </ul>
          </details>
        </div>
        <h3 className="method-head">{methodHead("mistake")}</h3>
        {story("bounces")}
      </section>

      <section id="built-also" className="wrap sec">
        <h2 className="kicker">{K.also}</h2>
        <details className="more more-rows">
          <summary>
            <span className="more-line more-label">{moreLabel(ALSO_BUILT)}</span>
            <span className="more-hint" aria-hidden="true" />
          </summary>
          <SkillRows rows={ALSO_BUILT} open />
        </details>
      </section>

      <section id="live" className="wrap sec">
        <h2 className="kicker">{K.live}</h2>
        <ul className="linkgrid">
          {LIVE.items.map((l) => (
            <li key={l.id} id={l.id}>
              <A href={l.href}>{l.label}</A>
              {(l.code || l.text) && (
                <>
                  <span className="sr-only">: </span>
                  <span>
                    {l.code && (
                      <>
                        <code>{l.code}</code>{" "}
                      </>
                    )}
                    {l.text}
                  </span>
                </>
              )}
              {l.extra && (
                <>
                  {" "}
                  <A href={l.extra.href}>{l.extra.label}</A>
                </>
              )}
            </li>
          ))}
        </ul>
        <p className="small">{LIVE.privacy}</p>
        <FixLog />
      </section>

      <section id="contact" className="wrap sec">
        <h2 className="kicker">{K.contact}</h2>
        <p className="body">{CONTACT.ask}</p>
        <p className="mail-line">
          <a className="mail" href={`mailto:${ME.email}`}>
            {ME.email}
          </a>
        </p>
        {/* 9 Nov: body size (was small grey), right under the address (jury: an agency founder's first question is
            campaign results, and this is the answer); the hours line after it. */}
        <p className="body">{CONTACT.results}</p>
        <p className="small">{CONTACT.where}</p>
        <p className="cta-row" style={{ marginTop: 28 }}>
          <A href={ME.linkedin}>LinkedIn ↗</A>
          <A href={ME.github}>GitHub ↗</A>
          <A href="/resume.pdf">Résumé (PDF)</A>
          <Link className="link" href="/">
            ← Home
          </Link>
          <Link className="link" href="/writing">
            Writing
          </Link>
        </p>
      </section>
      <OpenOnHash />
    </>
  );
}
