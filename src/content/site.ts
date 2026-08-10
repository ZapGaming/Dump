/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE.
 *  This file is the single source of truth for the whole site.
 *  Change text, links, projects, skills — no component edits needed.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Zander Mullins",
  nickname: "Zandy",
  /** Shown under the giant hero name */
  role: "Builder · Zo Computer Ambassador",
  /** The one-liner. Keep it punchy. */
  tagline:
    "I build strange, beautiful software with AI — hardware that feels, interfaces that breathe, and tools that think.",
  location: "Somewhere on the internet",
  email: "zandy@failure.fail",
  /** Rotating words in the hero. Add or remove freely. */
  hotwords: ["ships fast", "vibe codes", "breaks things", "ships again"],

  links: {
    x: "https://x.com/Zap_Gaming_",
    github: "https://github.com/ZapGaming",
    email: "mailto:zandy@failure.fail",
    zo: "https://zo.computer",
  },

  /** Marquee strip that scrolls under the hero */
  marquee: [
    "ZO COMPUTER AMBASSADOR",
    "AI-NATIVE BUILDER",
    "OPEN TO MENTORSHIP",
    "SHIPPING IN PUBLIC",
    "AVAILABLE FOR COLLABS",
  ],
} as const;

/* ───────────────────────────── ABOUT ───────────────────────────── */

export const about = {
  heading: "About",
  /** Each string is a paragraph. */
  paragraphs: [
    "I'm Zandy — a self-taught builder who fell head-first into AI and never climbed back out. I like the projects that sound impossible in the first sentence and obvious by the last one.",
    "Most of what I make lives at the seam between hardware and software: drives that sense their environment, desktops that react to the files you open, agents that do the boring half of the job. If it can be automated, animated, or given a personality, I'm probably already prototyping it.",
    "I work in public, I ship faster than I plan, and I learn by building the thing before I know how to build the thing.",
  ],
  /** Small stat tiles. Keep to 3–4 for the layout to breathe. */
  stats: [
    { value: "Zo", label: "Computer Ambassador" },
    { value: "24/7", label: "Building something" },
    { value: "∞", label: "Tabs open" },
  ],
} as const;

/* ──────────────────────────── SKILLS ──────────────────────────── */

export type Skill = { name: string; level: number; group: SkillGroup };
export type SkillGroup = "AI" | "Build" | "Design" | "Systems";

export const skillGroups: Record<SkillGroup, string> = {
  AI: "#7dd3fc",
  Build: "#c4b5fd",
  Design: "#f9a8d4",
  Systems: "#86efac",
};

export const skills: Skill[] = [
  { name: "Prompt Engineering", level: 0.95, group: "AI" },
  { name: "Agents & Tooling", level: 0.85, group: "AI" },
  { name: "Claude / LLM APIs", level: 0.8, group: "AI" },
  { name: "Zo Computer", level: 0.98, group: "AI" },
  { name: "TypeScript", level: 0.8, group: "Build" },
  { name: "React / Next.js", level: 0.82, group: "Build" },
  { name: "Python", level: 0.75, group: "Build" },
  { name: "Three.js / WebGL", level: 0.7, group: "Design" },
  { name: "UI & Motion", level: 0.88, group: "Design" },
  { name: "Shaders", level: 0.6, group: "Design" },
  { name: "Linux", level: 0.72, group: "Systems" },
  { name: "Embedded / PCB", level: 0.65, group: "Systems" },
  { name: "Automation", level: 0.9, group: "Systems" },
];

/* ─────────────────────────── ZO COMPUTER ─────────────────────────── */

export const zo = {
  eyebrow: "Ambassador Program",
  heading: "Zo Computer",
  /** The big statement in the Zo section */
  statement:
    "My favorite AI tool on the planet. A computer that thinks with you — not a chatbot in a box.",
  body: [
    "Zo isn't an assistant you paste things into. It's a persistent machine that has its own filesystem, its own terminal, its own memory of everything we've built together. I give it the intent; it does the work and keeps the receipts.",
    "As a Zo Computer Ambassador I get to do the fun part: pushing it into places it wasn't obviously designed for, breaking it in interesting ways, and showing people the moment it clicks.",
  ],
  /** Feature cards — each becomes an interactive glass tile */
  features: [
    {
      icon: "◈",
      title: "A real computer",
      text: "Filesystem, terminal, long-running processes. Not a sandbox that forgets you the moment you close the tab.",
    },
    {
      icon: "◉",
      title: "Persistent memory",
      text: "It remembers the project, the constraints, and the ten decisions we made last Tuesday.",
    },
    {
      icon: "⧉",
      title: "Ships artifacts",
      text: "Files, sites, scripts, automations — things that exist after the conversation ends.",
    },
    {
      icon: "⌁",
      title: "Always on",
      text: "Scheduled jobs and agents that keep working while I'm asleep. My best employee has no hands.",
    },
  ],
  /** What I actually do with it — becomes the scrolling list */
  uses: [
    "Automating my entire content pipeline end-to-end",
    "Prototyping hardware firmware and flashing it from a chat",
    "Running research agents that report back every morning",
    "Turning half-finished ideas into deployed sites overnight",
    "Wiring APIs together that were never meant to meet",
  ],
  cta: { label: "Try Zo Computer", href: "https://zo.computer" },
} as const;

/* ─────────────────────────── PROJECTS ─────────────────────────── */

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  href?: string;
  /** Two hex colors — drives the card's gradient and glow */
  colors: [string, string];
  year: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "ANIMA Drive",
    blurb:
      "An M.2 2280 NVMe drive that ships with a living operating system. Onboard environmental sensors, a hardware crypto enclave, and a desktop whose wallpaper, sound, and browser chrome all react to what the drive senses.",
    tags: ["Hardware", "Linux", "GLSL", "Embedded"],
    colors: ["#7dd3fc", "#a78bfa"],
    year: "2026",
    status: "In development",
  },
  {
    title: "Project Two",
    blurb:
      "Replace me. Describe the thing you built, why it was hard, and what it does that nothing else does. Two sentences beats ten.",
    tags: ["AI", "Agents"],
    colors: ["#f9a8d4", "#c084fc"],
    year: "2026",
  },
  {
    title: "Project Three",
    blurb:
      "Replace me. A good blurb tells someone whether to click within four words.",
    tags: ["Web", "Next.js"],
    colors: ["#86efac", "#22d3ee"],
    year: "2025",
  },
  {
    title: "Project Four",
    blurb:
      "Replace me. Add a `href` to any project and the whole card becomes a link.",
    tags: ["Automation"],
    colors: ["#fbbf24", "#fb7185"],
    year: "2025",
  },
  {
    title: "Project Five",
    blurb: "Replace me. Delete any project you don't need — the grid reflows.",
    tags: ["Experiment"],
    colors: ["#818cf8", "#38bdf8"],
    year: "2025",
  },
  {
    title: "Project Six",
    blurb:
      "Replace me. Or add a seventh — there's no limit, the layout keeps up.",
    tags: ["Design"],
    colors: ["#f472b6", "#fbbf24"],
    year: "2024",
  },
];

/* ──────────────────────────── MENTOR ──────────────────────────── */

export const mentor = {
  eyebrow: "Open call",
  heading: "I'm looking for a mentor",
  lede: "Someone further down the AI road than me, willing to point at the things I can't see yet.",
  body: [
    "I've gotten a long way on curiosity, documentation, and sheer volume of attempts. But there's a ceiling to self-teaching, and I can feel it — I know how to make things work without always knowing why they work, and I'd like to close that gap properly.",
    "I'm not looking for someone to build for me. I'm looking for someone who'll review the thing I made, tell me what's naive about it, and hand me the next hard problem.",
  ],
  /** What I'm hoping to learn */
  wants: [
    "How AI systems are architected at real scale",
    "Evaluation — how you actually know a model change helped",
    "The math underneath the intuition I've built",
    "Where the field is heading, from someone who'd know",
    "Honest, unfiltered feedback on what I ship",
  ],
  /** What I bring to the trade */
  offers: [
    "Relentless output — I build every single day",
    "Zero ego about being wrong",
    "I'll do the boring work you don't want to",
    "I take notes and I don't ask the same question twice",
  ],
  cta: { label: "Be my mentor", href: "mailto:zandy@failure.fail?subject=Mentorship" },
} as const;

/* ──────────────────────────── CONTACT ──────────────────────────── */

export const contact = {
  heading: "Let's build",
  lede: "Collab, mentorship, a question about Zo, or just to say the glass looked cool — all welcome.",
  cards: [
    { label: "X / Twitter", value: "@Zap_Gaming_", href: "https://x.com/Zap_Gaming_" },
    { label: "Email", value: "zandy@failure.fail", href: "mailto:zandy@failure.fail" },
    { label: "GitHub", value: "ZapGaming", href: "https://github.com/ZapGaming" },
  ],
} as const;

/* ──────────────────────────── NAV ──────────────────────────── */

export const nav = [
  { id: "about", label: "About" },
  { id: "zo", label: "Zo" },
  { id: "work", label: "Work" },
  { id: "mentor", label: "Mentor" },
  { id: "contact", label: "Contact" },
] as const;
