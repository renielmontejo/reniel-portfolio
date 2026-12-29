// Sidebar content. Text in [brackets] is a placeholder.
// Phase 2 replaces this file with database data.

export const profile = {
  name: "Reniel Montejo",
  title: "Software Developer",
  location: "[City, Country]",
  currentRole: "[Current role, Company]",
};

// Groups marked `badges` are lists of technologies. The others are plain text.
export const technicalProfile = [
  {
    title: "Frontend",
    badges: true,
    items: ["[Skill 1]", "[Skill 2]", "[Skill 3]"],
  },
  {
    title: "Backend",
    badges: true,
    items: ["[Skill 1]", "[Skill 2]", "[Skill 3]"],
  },
  { title: "Database", badges: true, items: ["[Skill 1]", "[Skill 2]"] },
  {
    title: "Development tools",
    badges: true,
    items: ["[Tool 1]", "[Tool 2]", "[Tool 3]"],
  },
  { title: "Currently learning", items: ["[Topic or course]"] },
  { title: "Beyond development", items: ["[Interest 1]", "[Interest 2]"] },
  {
    title: "Collaboration",
    items: ["[Type of work and availability]"],
    link: { href: "/services#contact", label: "Contact me" },
  },
];
