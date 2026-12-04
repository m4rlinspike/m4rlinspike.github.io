export const writeupCategories = [
  {
    slug: "ctf",
    label: "CTF",
    description: "Timed puzzles. Loose ends remain.",
  },
  {
    slug: "hackthebox",
    label: "HackTheBox",
    description: "Machines, notes, and the paths between them.",
  },
  {
    slug: "tryhackme",
    label: "TryHackMe",
    description: "Rooms, traces, and unanswered questions.",
  },
  {
    slug: "cyberdefenders",
    label: "CyberDefenders",
    description: "Artifacts are rarely the whole story.",
  },
  {
    slug: "hacks",
    label: "Bored at 3am",
    description: "Small experiments after the useful hours.",
  },
] as const;

export type WriteupCategorySlug = (typeof writeupCategories)[number]["slug"];
