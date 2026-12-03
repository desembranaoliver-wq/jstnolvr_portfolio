import { worksToc, workHref } from "./works-toc";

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

const folder = (
  label: string,
  path: string,
  children: ExplorerNode[],
): EditorFolder => ({ type: "folder", label, path, children });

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

// UI/UX remains inside Development instead of appearing as a separate Explorer folder.
