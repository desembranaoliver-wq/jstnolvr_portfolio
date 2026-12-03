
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

const tocFiles: EditorFile[] = worksToc.map((entry) =>
  file(
    entry.cssPath,
    `${entry.slug}.css`,
    `/works/${entry.folder}/${entry.slug}`,
    "css",
  ),
);

export const developmentFiles: EditorFile[] = [
  ...systemFiles,
  ...designFiles,
];

export const worksFiles: EditorFile[] = [
  ...developmentFiles,
  ...artFiles,
];

export const allFiles: EditorFile[] = [
  ...srcFiles,
  ...moreFiles,
  ...worksFiles,
  ...tocFiles,
];

export const explorerTree: ExplorerNode[] = [
  folder("src", "src", srcFiles),
  folder("more", "more", moreFiles),
  folder("works", "works", [
    folder("Development", "works/Development", developmentFiles),
    folder("Artandillustrations", "works/Artandillustrations", artFiles),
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
  "works/Development",
  "works/Artandillustrations",
] as const;
