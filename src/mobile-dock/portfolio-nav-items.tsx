import type { MeniscusItem } from "@/components/ui/meniscus-liquid-tab-bar";

/** Section ids — order matches carousel tabs */
export const PORTFOLIO_SECTION_IDS = [
  "hero",
  "about",
  "expertise",
  "projects",
  "resume",
  "contact",
] as const;

export type PortfolioSectionId = (typeof PORTFOLIO_SECTION_IDS)[number];

/** Bead accents aligned with site neutrals (--text-main, --accent, --text-muted) */
export const PORTFOLIO_NAV_ITEMS: MeniscusItem[] = [
  {
    label: "Home",
    accent: "#f5f5f5",
    icon: (
      <>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    ),
  },
  {
    label: "About",
    accent: "#e8e8e8",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </>
    ),
  },
  {
    label: "Expertise",
    accent: "#dddddd",
    icon: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
  },
  {
    label: "Projects",
    accent: "#d4d4d4",
    icon: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </>
    ),
  },
  {
    label: "Resume",
    accent: "#cccccc",
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </>
    ),
  },
  {
    label: "Contact",
    accent: "#bdbdbd",
    icon: (
      <>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </>
    ),
  },
];

export function sectionIdFromScroll(): PortfolioSectionId {
  const sections = document.querySelectorAll<HTMLElement>("section[id]");
  if (!sections.length) return "hero";
  const scrollPos = (window.pageYOffset || document.documentElement.scrollTop || 0) + 140;
  let current: PortfolioSectionId = "hero";
  sections.forEach((section) => {
    const id = section.id as PortfolioSectionId;
    if (!PORTFOLIO_SECTION_IDS.includes(id)) return;
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      current = id;
    }
  });
  return current;
}

export function indexForSection(id: PortfolioSectionId): number {
  const idx = PORTFOLIO_SECTION_IDS.indexOf(id);
  return idx >= 0 ? idx : 0;
}

export function scrollToSection(id: PortfolioSectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}