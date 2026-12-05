
export type FileKind = "js" | "html" | "css" | "pdf";

export type EditorFile = {
  type: "file";
  label: string;
  path: string;
  href: string;
  kind: FileKind;
};

export type EditorFolder = {
  type: "folder";
  label: string;
  path: string;
  children: ExplorerNode[];
};

export type ExplorerNode = EditorFile | EditorFolder;

const file = (
  path: string,
  label: string,
  href: string,
  kind: FileKind,
): EditorFile => ({
  type: "file",
  label,
  path,
  href,
  kind,
});

const folder = (
  label: string,
  path: string,
  children: ExplorerNode[],
): EditorFolder => ({
  type: "folder",
  label,
  path,
  children,
});

export const srcFiles: EditorFile[] = [
  file("src/home.js", "home.js", "/home", "js"),
  file("src/about.js", "about.js", "/about", "js"),
  file("src/skills.js", "skills.js", "/skills", "js"),
];

export const moreFiles: EditorFile[] = [
  file("more/resume.html", "resume.html", "/resume", "html"),
  file("more/experience.html", "experience.html", "/experience", "html"),
  file("more/achievements.html", "achievements.html", "/achievements", "html"),
  file("more/contact.html", "contact.html", "/contact", "html"),
];

const systemFiles: EditorFile[] = [
  file(
    "works/system projects development/euspace.css",
    "euspace.css",
    "/works/projects/euspace",
    "css",
  ),
  file(
    "works/system projects development/jstnolvr.css",
    "jstnolvr.css",
    "/works/projects/jstnolvr",
    "css",
  ),
  file(
    "works/system projects development/lets-play.css",
    "lets-play.css",
    "/works/projects/lets-play",
    "css",
  ),
];

const artFiles: EditorFile[] = [
  file(
    "works/Art and illustrations/portraits.css",
    "portraits.css",
    "/works/portraits",
    "css",
  ),
  file(
    "works/Art and illustrations/character.css",
    "character.css",
    "/works/character",
    "css",
  ),
  file(
    "works/Art and illustrations/commissions.css",
    "commissions.css",
    "/works/commissions",
    "css",
  ),
];

export const developmentFiles: EditorFile[] = [
  ...systemFiles,
];

export const worksFiles: EditorFile[] = [
  ...developmentFiles,
  ...artFiles,
];

// These routes are reachable from project navigation but are not Explorer
// entries. They still need real editor identities so their tabs can activate,
// switch, and close like every other page.
const auxiliaryRouteFiles: EditorFile[] = [
  file("works/works.css", "works.css", "/works", "css"),
  file("more/education.html", "education.html", "/education", "html"),
];

export const allFiles: EditorFile[] = [
  ...srcFiles,
  ...moreFiles,
  ...worksFiles,
  ...auxiliaryRouteFiles,
];

export const explorerTree: ExplorerNode[] = [
  folder("src", "src", srcFiles),
  folder("more", "more", moreFiles),
  folder("works", "works", [
    folder("system projects development", "works/system projects development", developmentFiles),
    folder("Art and illustrations", "works/Art and illustrations", artFiles),
  ]),
];

export function fileForPath(
  pathname: string,
): EditorFile | undefined {
  return allFiles.find(
    (entry) =>
      entry.href === pathname ||
      entry.path === pathname,
  );
}

export const directoryPaths = [
  "",
  "src",
  "more",
  "works",
  "works/system projects development",
  "works/Art and illustrations",
] as const;
