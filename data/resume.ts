// The resume, as data: public/resume.pdf (made 18 Dec 2026), line for line. Nothing is added and nothing is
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
  updated: "2026-12-18",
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
        // Manveen, 18 Dec 2026 (his words, the job agent's candidate profile, "Update 18 Dec 2026"): the lead finder runs
        // daily for 4 clients with an AI fit judge and a signals lane; first 18 days 46,000+ judged, 10,700 qualified,
        // 15,700 people (the contactable count dropped, his call 18 Dec: "all are contactable"). The ABM program is being built: present tense, no results, the client unnamed.
        "Built and running our lead finder, daily for 4 clients: an AI judge checks fit; a signals lane puts companies with new leaders, open roles, recent news or running ads first. In 18 days: 46,000+ companies judged, 10,700 qualified, 15,700 people found.",
        "Running an account-based program for one client's whole TAM, tracking the buying signals they care about. At each account we map the buying committee to see how decisions get made, check each person still works there and follow their activity.",
        "Mapped a 34,044-company market through Clay for 0 data credits and cut 28% with a DNS mail-server (MX) check before paying for any AI scoring; then rewrote the shared Claygent qualification prompt from yes/no rules, which rejected good fits on wording, into a briefing tested on hand labels: it checked 24,506 companies.",
        "Built an AI check that picks which companies fit a LinkedIn campaign; it agreed with a separate Claude review on only 43 of 50 sampled rows, under my 90% bar, so I held the list, added a second pass that rechecks each pick's evidence, and signed it off when a new sample of 50 came back 47 in agreement.",
        "Built Claude Code follow-up agents that run daily (since Oct. 2026): they pick up each lead who replied with interest to the agency's own outbound and is due a follow-up, read where the conversation stands and draft the next message; a person reviews, edits and approves each draft before it sends.",
        "Built two HubSpot integrations through n8n: a sync that writes every outreach touch into a client's HubSpot, and a daily sync from a client's HubSpot that rebuilds 80 exclusions and 501 pipeline companies each morning; it blocks new customers in the sending tool. First check: 13 leads at 6 excluded companies in live campaigns, 5 already emailed; all 13 came out.",
        "Built the agency's n8n failure alerts: an error workflow on 40 live workflows posts failures to Slack with the node, error and execution link. A daily health check compares replies and bounces with the webhook runs that received them; when I replayed 13 Oct's data, a day our webhook had dropped a reply, it flagged the miss.",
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
        "A form webhook scores each lead on fit and intent, routes it to one of 7 queues and writes HubSpot: the contact, one company per domain, a deal for sales-ready leads and a first-touch task due by SLA. The first live run caught HubSpot's own company auto-create making a second company for every domain; after writing the company first, a replay of 20 leads, sent twice, passed 8 of 8 checks.",
        "Added rep accept and reject with a reason, an SLA watchdog, nightly data hygiene and a weekly funnel report. Tested with 300 made-up leads: all 300 landed where my rules said they should.",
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
