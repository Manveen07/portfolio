// The resume, as data: public/resume.pdf (made 2 Jan 2027), line for line. Nothing is added and nothing is
// left out: tests/ai.test.mjs checks every line and link of data/resume-pdf.txt (the PDF's text, written by
// scripts/resume-text.py) against this file, and every string here against the PDF. A new PDF fails the tests
// until its text is re-extracted and this file matches it. Where the page knowingly says something newer than the
// PDF, PDF_OVERRIDES holds the swap and its source.
//
// It feeds /resume.md, /resume.json (JSON Resume), /llms.txt, /llms-full.txt and the home page's JSON-LD.
// No imports, so the tests can load it directly.

export type ResumeLink = { label: string; href: string };

export type ResumeJob = {
  org: string;
  /** As printed on the PDF. */
  dates: string;
  /** The same dates as YYYY-MM, for /resume.json. No end date: still there. */
  start: string;
  end?: string;
  title: string;
  location: string;
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  stack: string[];
  links: ResumeLink[];
  /** Printed after the stack, before the links (the 1 Dec PDF: "synthetic data"). */
  note?: string;
  date: string;
  bullets: string[];
};

/** Where the data knowingly differs from public/resume.pdf, with the source. The PDF test swaps these in. */
// 18 Dec 2026: the 9 Dec "4 clients" override is gone; the 18 Dec PDF says it itself.
export const PDF_OVERRIDES: { pdf: string; data: string; source: string }[] = [];

export const RESUME = {
  pdf: "/resume.pdf",
  /** The PDF's own creation date (its metadata), so a reader knows how fresh it is. */
  updated: "2027-01-02",
  name: "Manveen Singh",
  /** The line under the name, as printed: "GTM Engineer · I build lead finding, ...". */
  role: "GTM Engineer",
  focus: "I build lead finding, scoring, routing and follow-up systems, with a check before anything spends or sends",
  location: "Delhi, India (IST, UTC+5:30) · Can work US or European hours · Open to full-time remote or contract",
  phone: "+91 9289644633",
  links: [
    { label: "manveen9650@gmail.com", href: "mailto:manveen9650@gmail.com" },
    { label: "linkedin.com/in/manveen-singh-b9b7672a0", href: "https://www.linkedin.com/in/manveen-singh-b9b7672a0" },
    { label: "github.com/Manveen07", href: "https://github.com/Manveen07" },
    { label: "manveen.me", href: "https://manveen.me/" },
  ] as ResumeLink[],
  /** Section headings, as printed. */
  headings: { experience: "Experience", projects: "Projects", education: "Education", skills: "Skills" },
  experience: [
    {
      org: "Precise Leads",
      dates: "Nov. 2025 - Present",
      start: "2025-11",
      title: "GTM Automation Engineer (outbound agency), full-time",
      location: "Delhi, India · Remote",
      bullets: [
        // 2 Jan 2027 (his yes to the recount): the roundtable, the reply numbers and the inbox bot are in; the HubSpot, ABM and
        // approval lines say only what the records show. The lead finder line is his (31 Dec 2026), word for word.
        // 2 Jan 2027, later (his ask: no tool undersold): the inbox bot, HubSpot, market and alert lines lead with their best count;
        // the phone finder, the lookalikes, stop on reply and the campaign assistant are new.
        "Built the list from company websites and ran the email campaign for one B2B roundtable: 41 positive replies from 1,820 emails, more than seven times the rate per person of the agency's other roundtable invites over the same six weeks. 13 people came, 12 of them from companies that had replied with interest.",
        "My lead finder searches for companies that fit each of my agency's clients. From 1 to 29 December it found 41,000+ companies, qualified 11,000 and turned up 1,000+ verified work emails.",
        "Built AI drafters for the agency and a client: 77 of 85 interested replies since 24 Nov got a draft in Slack, more than half of those within two minutes; 526 drafts for 127 people since 16 Oct. A person approves them, usually after a rewrite, except confirmations of a call time we offered and they accepted.",
        "For one client's 800 or so target accounts, I checked 22,000+ CRM contacts, found 9,500+ more people the CRM was missing, and map the likely buying committee. Accounts with 10 or more relevant people went from 107 to 148.",
        "Took one market from 34,044 companies (Clay search and trade-show directories, 0 data credits) to 12,030 verified emails: a free mail-server check cut 28% before I spent a credit, then Claygent checked 24,506 with a prompt tested on hand labels.",
        "Held an AI-picked LinkedIn list when a separate Claude review agreed on only 43 of 50 sampled rows, under my 90% bar; after a second pass on each pick's evidence, a new sample of 50 came back 47 in agreement.",
        "Built two HubSpot integrations through n8n: one writes the campaign and sending mailbox on a client's contacts (12,000+ carry their campaign); the other rebuilds about 80 exclusions and 540 pipeline companies each morning and blocks new customers in the sending tool. My first check found 13 leads in live campaigns, 5 already emailed; all 13 came out.",
        "Built most of the agency's inbox bot (650 of its 671 commits; a teammate built its renewal tracker). It has read 17,461 test emails, judged 414 sending inboxes and posted 571 problems; 307 have since been checked as cleared.",
        "Built the agency's n8n alerts: 72 of 91 live workflows post their own failures to Slack, and a second bot sorted 381 of 666 without me. My daily health check, replayed on 13 Oct's data, flagged a reply our webhook had dropped.",
        "Also built a phone finder (a ticked box in the sales sheet brought back numbers for 96 of 98 people) and a lookalike engine (a good reply starts a search for similar companies: 431 companies and 216 verified emails so far). I run and extended the sync that pauses email or LinkedIn when a lead answers on the other, across 4 accounts.",
        "Built a campaign assistant that found all 55 yeses in a blind, AI-labelled set of 214 people. On made-up campaigns it calls a false winner 4% of the time, against 22% for a plain test.",
      ],
    },
    {
      org: "Caprae Capital Partners",
      dates: "Aug. 2025 - Jan. 2026",
      start: "2025-08",
      end: "2026-01",
      title: "Machine Learning Intern",
      location: "Remote (Glendale, US)",
      bullets: [
        "Led a team of 3 building a recruitment platform (n8n intake, scoring and scheduling, embeddings-based ranking); it cut the recruiting team's resume screening from 10 to 3 hours a week.",
      ],
    },
  ] as ResumeJob[],
  projects: [
    {
      name: "Inbound CRM",
      stack: ["HubSpot API", "n8n", "JavaScript"],
      note: "synthetic data",
      links: [{ label: "manveen.me/writing/an-inbound-crm-on-hubspot-and-n8n", href: "https://manveen.me/writing/an-inbound-crm-on-hubspot-and-n8n" }],
      date: "2026",
      bullets: [
        "A form webhook scores each lead on fit and intent, routes it to one of 7 queues and writes HubSpot: the contact, one company per domain, a deal if sales-ready and a first-touch task due by SLA. Cold-email replies land there too. A live run caught HubSpot's own company auto-create making a second company for every domain; once fixed, 20 leads sent twice passed 8 of 8 checks.",
        "Added rep accept and reject with a reason, an SLA watchdog, nightly data hygiene and a weekly funnel report. Tested with 300 made-up leads: all 300 landed where my rules said they should. 206 automated tests pass.",
      ],
    },
  ] as ResumeProject[],
  education: [
    {
      school: "Maharaja Surajmal Institute of Technology",
      gpa: "GPA 8.6/10",
      degree: "Bachelor of Technology in Computer Science",
      dates: "Nov. 2022 - Aug. 2026",
      start: "2022-11",
      end: "2026-08",
      /** The degree split for /resume.json. */
      studyType: "Bachelor of Technology",
      area: "Computer Science",
      score: "8.6/10",
    },
  ],
  skills: [
    { name: "GTM", keywords: ["n8n (webhooks, Code nodes, error workflows)", "Clay (waterfalls, Claygent)", "HubSpot (API)", "Apollo", "Smartlead", "Make"] },
    { name: "AI & LLM", keywords: ["Claude Code agents", "Claude API (in n8n)", "Gemini API", "Claygent prompt design", "LLM-as-judge evals", "human review steps"] },
    { name: "Code", keywords: ["Python", "JavaScript/TypeScript", "SQL", "JSON", "REST APIs", "webhooks", "Git", "GitHub Actions", "Docker", "Playwright"] },
  ],
};
