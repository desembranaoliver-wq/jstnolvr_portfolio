
import { worksToc } from "./works-toc";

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
): EditorFile => ({ type: "file", label, path, href, kind });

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
    "works/system projects development/futureprojects.css",
    "futureprojects.css",
    "/works/projects/futureprojects",
    "css",
  ),
];

const artFiles: EditorFile[] = [
  file(
    "works/Artandillustrations/portraits.css",
    "portraits.css",
    "/works/portraits",
    "css",
  ),
  file(
    "works/Artandillustrations/character.css",
    "character.css",
    "/works/character",
    "css",
  ),
  file(
    "works/Artandillustrations/commissions.css",
    "commissions.css",
    "/works/commissions",
    "css",
  ),
];

const designFiles: EditorFile[] = [
  file(
    "works/ui/ux designs/future design.css",
    "future design.css",
    "/works/designs/future",
    "css",
  ),
];

/**
 * Development contains the former System Projects and UI/UX design files.
 * Their original file paths and routes are preserved.
 */
const developmentFiles: EditorFile[] = [
  ...systemFiles,
  ...designFiles,
];

export const worksFiles: EditorFile[] = [
  file("works/works.css", "works.css", "/works", "css"),
  ...developmentFiles,
  ...artFiles,
];

export const explorerTree: ExplorerNode[] = [
  {
    type: "folder",
    label: "src",
    path: "src",
    children: srcFiles,
  },
  {
    type: "folder",
    label: "more",
    path: "more",
    children: moreFiles,
  },
  {
    type: "folder",
    label: "works",
    path: "works",
    children: [
      worksFiles[0],
      {
        type: "folder",
        label: "Development",
        path: "works/Development",
        children: developmentFiles,
      },
      {
        type: "folder",
        label: "Artandillustrations",
        path: "works/Artandillustrations",
        children: artFiles,
      },
    ],
  },
];

export const allFiles = [...srcFiles, ...moreFiles, ...worksFiles];

export const homeFile = srcFiles[0];
export const worksFile = worksFiles[0];

export const languageFor = (kind: FileKind) =>
  ({ js: "JavaScript", html: "HTML", css: "CSS", pdf: "PDF" })[kind];

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Resolve editor routes to their virtual file. The welcome route has no file. */
export function fileForPath(pathname: string): EditorFile | undefined {
  const exact = allFiles.find((item) => item.href === pathname);
  if (exact) return exact;

  // Individual artwork detail routes are represented by their collection file.
  if (pathname.startsWith("/works/portraits/")) return artFiles[0];
  if (pathname.startsWith("/works/character/")) return artFiles[1];
  if (pathname.startsWith("/works/commissions/")) return artFiles[2];

  const legacyWork = worksToc.find(
    (item) => `/works/${item.folder}/${item.slug}` === pathname,
  );

  if (legacyWork?.folder === "portraits") return artFiles[0];
  if (legacyWork?.folder === "character") return artFiles[1];
  if (legacyWork?.folder === "commissions") return artFiles[2];

  return undefined;
}

export const directoryPaths = [
  "",
  "src",
  "more",
  "works",
  "works/Development",
  "works/Artandillustrations",
] as const;
