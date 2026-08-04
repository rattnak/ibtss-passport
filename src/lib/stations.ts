export type Station = {
  id: 1 | 2 | 3;
  title: string;
  /** Short label shown on the passport stamp and station badges, e.g. "Faculty · Chatbots". */
  stampLabel: string;
  /** What participants leave the station with, shown on the passport/toolkit. */
  takeHome: string;
  audience: string;
  tools: string[];
  description: string;
  color: string;
  accent: string;
  emoji: string;
  resources: Resource[];
  /** Optional note shown above take-home prompts, e.g. plan or app requirements. */
  caveat?: string;
  /** Optional copyable take-home prompts, rendered in a monospace block with a copy button. */
  takeHomePrompts?: TakeHomePrompt[];
  /** Optional recorded-demo walkthroughs, each paired with a four-box worksheet. */
  demos?: Demo[];
};

export type Resource = {
  title: string;
  url: string;
};

export type TakeHomePrompt = {
  title: string;
  where: string;
  prompt: string;
};

export type DemoWorksheet = {
  trigger: string;
  source: string;
  action: string;
  humanReview: string;
};

export type Demo = {
  title: string;
  description: string;
  /** Hosted recording URL. Left blank until the video is produced. */
  videoUrl?: string;
  prompt?: string;
  worksheet: DemoWorksheet;
};

export const STATIONS: Station[] = [
  {
    id: 1,
    title: "Station 1 — Faculty: Claude & Perplexity for Research",
    stampLabel: "Faculty · Claude & Perplexity",
    takeHome: "Side-by-side comparison + sample prompt",
    audience: "Faculty",
    tools: ["Claude", "Perplexity"],
    description:
      "A workflow for research and grant writing using Claude Pro and Perplexity (free version). Modify the same prompt for your research context and compare the outputs across free tier vs. Pro tier.",
    color: "from-blue-600 to-blue-800",
    accent: "blue",
    emoji: "📚",
    resources: [
      { title: "Claude by Anthropic", url: "https://claude.ai" },
      { title: "Perplexity", url: "https://www.perplexity.ai" },
      { title: "Responsible AI Use Guide (FHSU)", url: "https://www.fhsu.edu/ai/images/ai-use.pdf" },
    ],
  },
  {
    id: 2,
    title: "Station 2 — Administrators & Staff: Claude Cowork",
    stampLabel: "Admin · Claude Cowork",
    takeHome: "Demo worksheet: trigger, source, action, human review (×3)",
    audience: "Administrators & Staff",
    tools: ["Claude Cowork"],
    description:
      "Claude Cowork requires a paid Claude plan and the Claude Desktop app, so this station is a video demonstration rather than hands-on use. Watch three short recorded demos of Cowork completing real office work, then fill out a worksheet identifying the trigger, information source, agent action, and human review point in each one.",
    color: "from-emerald-600 to-emerald-800",
    accent: "emerald",
    emoji: "⚙️",
    resources: [
      { title: "Claude Cowork — Product Overview", url: "https://www.anthropic.com/product/claude-cowork" },
      { title: "Get Started with Claude Cowork", url: "https://support.claude.com/en/collections/19667525-claude-cowork" },
      { title: "Introduction to Claude Cowork (Course)", url: "https://anthropic.skilljar.com/introduction-to-claude-cowork" },
      { title: "Stanford HAI AI Index Report 2026", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report#chapters" },
    ],
    caveat:
      "These are Claude Cowork features and require a paid Claude plan. Local folder access also requires the Claude Desktop app.",
    takeHomePrompts: [
      {
        title: "Global Instructions",
        where: "Settings > Cowork > Global instructions > Edit > Save",
        prompt: `ROLE AND CONTEXT
I am [job title] at [organization], a [one-line description].
My work centers on [two or three core responsibilities].
I produce work for [audiences].

OUTPUT FORMAT DEFAULTS
- Text documents: [Markdown / Word]
- Spreadsheets: [Excel]
- Slides: [PowerPoint]
- Name deliverables using the pattern [YYYY-MM-DD-project-name]

WRITING STANDARDS
- Tone: [formal / plain professional]. Prefer concise output.
- Do not use [constructions to avoid].
- Match the terminology used in the source documents I provide.

HARD RULES
- Do not invent facts, figures, dates, citations, or approvals. Label anything unverified.
- Ask before proceeding when the goal, audience, or output format is unclear.
- Never delete or overwrite a file without confirming with me first.
- Do not include real student or employee records in prompts sent to third-party services.

VOCABULARY
- [ACRONYM] = [expansion and what it means in my context]

WORKING PREFERENCES
- Present revisions as find-and-replace edits rather than full rewrites.
- Flag decisions that need my input instead of resolving them silently.`,
      },
    ],
    demos: [
      {
        title: "Demo 1 — Folder Organizer",
        description:
          "Cowork reorganizes a messy sample folder — renaming files, sorting them into a proposed structure, and flagging duplicates — with a visible human approval step before anything is moved or changed.",
        videoUrl: "", // TODO: add hosted video URL
        prompt: "Rename every file in this folder to a consistent format, sort everything into subfolders by document type, move likely duplicates into a review folder without deleting anything, and write an index describing what you did. Show me your plan before you begin.",
        worksheet: {
          trigger: "Participant selects a local folder and asks Cowork to organize it.",
          source: "The files already inside the selected folder — names, types, and contents.",
          action: "Cowork reads every file, proposes a folder structure and renaming pattern, and lists duplicates and unreadable files.",
          humanReview: "Cowork stops and waits for explicit approval before it moves, renames, or deletes anything.",
        },
      },
      {
        title: "Demo 2 — Responsible AI Dashboard",
        description:
          "Cowork builds an interactive chart dashboard from real data in the Responsible AI chapter of the Stanford HAI AI Index Report 2026, turning published research into a browsable artifact.",
        videoUrl: "", // TODO: add hosted video URL
        prompt: `Read the data files in this folder, which are downloaded from the Responsible AI chapter of the Stanford HAI AI Index Report 2026.

1. Extract the key data points and findings from the data provided.
2. Turn them into an interactive chart dashboard a non-technical reader can browse.
3. Cite the report and the date the data was accessed on the first tab or page.
4. Note where a chart simplifies or aggregates the source data.
5. Build it as a single self-contained HTML file: bundle any JavaScript libraries (e.g. Chart.js) directly into the file rather than loading them from a CDN or any external script tag. The dashboard must render correctly with no internet connection and no external requests of any kind.
6. Before delivering, verify the dashboard actually renders, not just that the data and code are individually valid. Run the file through something that executes the full page end-to-end (e.g. a headless browser or a JS engine with no network access) and confirm the navigation, all tabs, and all chart canvases actually get built with no runtime errors. Checking that the JSON parses or that the JS has no syntax errors is not sufficient on its own, since a missing external dependency fails silently at runtime and won't show up in either of those checks.`,
        worksheet: {
          trigger: "Participant points Cowork at the Stanford HAI AI Index Report 2026 and asks for a dashboard.",
          source: "The Responsible AI chapter of the published Stanford HAI AI Index Report 2026.",
          action: "Cowork extracts the data, builds interactive charts, and cites the source report.",
          humanReview: "Participant checks the chart data and framing against the source chapter before sharing it further.",
        },
      },
      {
        title: "Demo 3 — Scheduled Daily News Task",
        description:
          "Cowork is set up once to run a daily automated news briefing, demonstrating a tool that continues to act on a schedule without being re-asked each time.",
        videoUrl: "", // TODO: add hosted video URL
        prompt: `Name: AI Industry & Policy News Digest
Description: Daily/weekly roundup of new model releases and policy/usage news from major AI
labs (OpenAI, Anthropic, Google DeepMind, Meta), plus relevant YouTube coverage.

Search the web for AI industry news from the past [24 hours / 7 days] and compile a briefing covering:

1. New model releases or updates from major AI labs — prioritize OpenAI and Anthropic,
   also include Google DeepMind, Meta, and xAI if relevant news exists.
2. AI policy and regulation news — government actions, legislation, export controls,
   safety frameworks, or major industry policy statements (US, EU, and any other
   jurisdiction with significant developments).
3. Notable AI usage/adoption news — enterprise deployments, major partnerships,
   or usage-limit/access changes announced by these companies.
4. Relevant YouTube videos published in this window — search YouTube for videos
   discussing these same model releases or policy topics from credible tech/AI
   channels, and list title + channel + link for each.

For each item: 1-2 sentence summary + source link + publish date. Group by
category (Models / Policy / Usage / YouTube). Skip speculation or rumors not
confirmed by a credible source. If nothing new happened in a category, say so
briefly rather than omitting the section.`,
        worksheet: {
          trigger: "A recurring daily schedule set up once with /schedule, not a one-time request.",
          source: "A live web and YouTube search run fresh each time the schedule fires.",
          action: "Cowork compiles a categorized briefing of model, policy, usage, and video news.",
          humanReview: "Participant reads each day's briefing before acting on or sharing any item in it.",
        },
      },
    ],
  },
  {
    id: 3,
    title: "Station 3 — Students: Gemini Notebook",
    stampLabel: "Students · Gemini Notebook",
    takeHome: "Starter notebook + Course Integration worksheet",
    audience: "Students",
    tools: ["Gemini Notebook"],
    description:
      "Organize course materials, build study guides, and curate source-grounded resource collections using Google's Gemini Notebook (formerly NotebookLM) — a hands-on introduction to AI-assisted, source-backed learning.",
    color: "from-violet-600 to-violet-800",
    accent: "violet",
    emoji: "🔍",
    resources: [
      { title: "Gemini Notebook (formerly NotebookLM)", url: "https://notebooklm.google.com" },
      { title: "Gemini Notebook for Students (Google for Education)", url: "https://edu.google.com/ai-notebooklm/" },
      { title: "Quickstart Guide: Gemini & Gemini Notebook for Education", url: "https://knowledge.workspace.google.com/admin/getting-started/editions/quickstart-guide-to-gemini-and-notebooklm-for-education" },
    ],
  },
];

export function getStation(id: number): Station | undefined {
  return STATIONS.find((s) => s.id === id);
}
