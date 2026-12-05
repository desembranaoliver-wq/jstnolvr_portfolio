export type TocEntry = {
  folder: string;
  slug: string;
  label: string;
  cssPath: string;
};

export const worksToc: TocEntry[] = [
  { folder: "projects", slug: "euspace", label: "EUSPACE", cssPath: "works/projects/euspace/euspace.css" },
  { folder: "projects", slug: "jstnolvr", label: "JSTNOLVR", cssPath: "works/projects/jstnolvr/jstnolvr.css" },
  { folder: "projects", slug: "lets-play", label: "Let's Play!", cssPath: "works/projects/lets-play/lets-play.css" },
  { folder: "portraits", slug: "tzuyu", label: "Tzuyu (TWICE)", cssPath: "works/projects/portraits/tzuyu.css" },
  { folder: "portraits", slug: "haroltiswardo", label: "Haroltiswardo", cssPath: "works/projects/portraits/haroltiswardo.css" },
  { folder: "portraits", slug: "jisoo", label: "Jisoo (BLACKPINK)", cssPath: "works/projects/portraits/jisoo.css" },
  { folder: "portraits", slug: "mina", label: "Mina (TWICE)", cssPath: "works/projects/portraits/mina.css" },
  { folder: "portraits", slug: "sans", label: "San (ATEEZ)", cssPath: "works/projects/portraits/sans.css" },
  { folder: "character", slug: "onioc1", label: "Onioc 01", cssPath: "works/projects/character/onioc1.css" },
  { folder: "character", slug: "onioc2", label: "Onioc 02", cssPath: "works/projects/character/onioc2.css" },
  { folder: "character", slug: "onioc3", label: "Onioc 03", cssPath: "works/projects/character/onioc3.css" },
  { folder: "commissions", slug: "abram", label: "Abram", cssPath: "works/projects/commissions/abram.css" },
  { folder: "commissions", slug: "bennet", label: "Bennet", cssPath: "works/projects/commissions/bennet.css" },
  { folder: "commissions", slug: "bituin", label: "Bituin", cssPath: "works/projects/commissions/bituin.css" },
  { folder: "commissions", slug: "cunanan", label: "Cunanan", cssPath: "works/projects/commissions/cunanan.css" },
  { folder: "commissions", slug: "dave", label: "Dave", cssPath: "works/projects/commissions/dave.css" },
  { folder: "commissions", slug: "honeygaile", label: "Honeygaile", cssPath: "works/projects/commissions/honeygaile.css" },
  { folder: "commissions", slug: "janri", label: "Janri", cssPath: "works/projects/commissions/janri.css" },
  { folder: "commissions", slug: "kevs", label: "Kevs", cssPath: "works/projects/commissions/kevs.css" },
  { folder: "commissions", slug: "kurt", label: "Kurt", cssPath: "works/projects/commissions/kurt.css" },
  { folder: "commissions", slug: "oliber", label: "Oliber", cssPath: "works/projects/commissions/oliber.css" },
  { folder: "commissions", slug: "vidal", label: "Vidal", cssPath: "works/projects/commissions/vidal.css" },
  { folder: "commissions", slug: "kim", label: "Kim", cssPath: "works/projects/commissions/kim.css" },
];

export function folderTree() {
  const groups: Record<string, TocEntry[]> = {};
  for (const entry of worksToc) {
    if (!groups[entry.folder]) groups[entry.folder] = [];
    groups[entry.folder].push(entry);
  }
  const folderLabels: Record<string, string> = {
    projects: "Projects",
    portraits: "Portraits",
    character: "Character",
    commissions: "Commissions",
  };
  return Object.entries(groups).map(([folder, entries]) => ({
    folder,
    label: folderLabels[folder] ?? folder,
    entries,
  }));
}

/** Artwork slugs resolve to their shared collection; software work may have detail routes. */
export function workHref(slug: string): string {
  const entry = worksToc.find((item) => item.slug === slug);
  if (!entry) return "/works";

  // Artwork entries open their category collection, never an individual detail page.
  if (["portraits", "character", "commissions"].includes(entry.folder)) {
    return `/works/${entry.folder}`;
  }

  return `/works/${entry.folder}/${entry.slug}`;
}
