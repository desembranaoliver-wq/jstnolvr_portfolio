export type NavChild = {
  label: string;
  href: string;
  meta: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

/**
 * Hybrid navigation — §4 of the consolidated specification.
 * About and Resume stay separate pages; the More dropdown holds the
 * professional sections.
 */
export const moreNav: NavChild[] = [
  { label: "Skills", href: "/skills", meta: "Proficiencies by discipline" },
  { label: "Experience", href: "/experience", meta: "Professional and freelance" },
  { label: "Education", href: "/education", meta: "Program and coursework" },
  { label: "Achievements", href: "/achievements", meta: "Recognition and certifications" },
  { label: "Resume", href: "/resume", meta: "Summary and download" },
];

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "More", href: "#", children: moreNav },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  { title: "Site", links: primaryNav.filter((item) => !item.children) },
  { title: "Professional", links: moreNav },
];

export const siteConfig = {
  /** Replace once the confirmed display name or handle is supplied. */
  name: "JSTN",
  shortName: "JSTN",
  headline: "Software Developer & Multidisciplinary Creative",
  description:
    "Unified personal portfolio spanning software and web development, game development, UI/UX and product design, graphic design, and digital art.",
  url: "https://example.com",
};
