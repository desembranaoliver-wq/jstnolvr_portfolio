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
