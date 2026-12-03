"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  X,
} from "lucide-react";
import { explorerTree, fileForPath, type EditorFile, type ExplorerNode } from "@/lib/editor";
import { SiteHeader } from "@/components/site-header";
import { StatusBar } from "@/components/status-bar";
import { TerminalPanel } from "@/components/terminal-panel";
import { PageTransition } from "@/components/page-transition";

const MAX_OPEN_TABS = 5;

type WorkspaceContextValue = {
  tabs: EditorFile[];
  openFile: (file: EditorFile) => boolean;
  closeFile: (file: EditorFile) => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used inside WorkspaceShell");
  return context;
}

function FileGlyph({ kind }: { kind: EditorFile["kind"] }) {
  return kind === "html" ? (
    <FileText aria-hidden className="tree-file-icon tree-file-icon--html" />
  ) : (
    <FileCode2 aria-hidden className={`tree-file-icon tree-file-icon--${kind}`} />
  );
}

function ExplorerBranch({
  node,
  depth,
  expanded,
  onToggle,
}: {
  node: ExplorerNode;
  depth: number;
  expanded: Set<string>;
  onToggle: (path: string) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { openFile } = useWorkspace();

  if (node.type === "file") {
    const active = fileForPath(pathname)?.href === node.href;
    return (
      <button
        type="button"
        className="tree-row"
        data-active={active}
        style={{ paddingLeft: `${0.72 + depth * 0.9}rem` }}
        onClick={() => {
          if (openFile(node)) router.push(node.href);
        }}
        title={node.path}
        onMouseEnter={() => router.prefetch(node.href)}
        onFocus={() => router.prefetch(node.href)}
      >
        <FileGlyph kind={node.kind} />
        <span className="tree-file-label">{node.label}</span>
      </button>
    );
  }

  const isExpanded = expanded.has(node.path);
  return (
    <div className="tree-folder">
      <button
        type="button"
        className="tree-folder__head"
        aria-expanded={isExpanded}
        onClick={() => onToggle(node.path)}
        style={{ paddingLeft: `${0.55 + depth * 0.9}rem` }}
      >
        {isExpanded ? (
          <ChevronDown aria-hidden className="tree-chevron" />
        ) : (
          <ChevronRight aria-hidden className="tree-chevron" />
        )}
        {isExpanded ? (
          <FolderOpen aria-hidden className="tree-folder-icon" />
        ) : (
          <Folder aria-hidden className="tree-folder-icon" />
        )}
        <span className="tree-folder-label">{node.label}/</span>
      </button>
      {isExpanded ? (
        <div className="tree-children">
          {node.children.map((child) => (
            <ExplorerBranch
              key={child.path}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Explorer({ width, setWidth }: { width: number; setWidth: (value: number) => void }) {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(["src", "more", "works", "works/Development", "works/Artandillustrations"]),
  );

  const toggle = useCallback((path: string) => {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  }, []);

  const beginResize = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = width;
    const onMove = (moveEvent: PointerEvent) => {
      setWidth(Math.max(190, Math.min(440, startWidth + moveEvent.clientX - startX)));
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
  };

  const resizeByKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setWidth(Math.max(190, width - 16));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setWidth(Math.min(440, width + 16));
    }
  };

  return (
    <aside className="explorer" style={{ width, flexBasis: width }} aria-label="Explorer">
      <div className="explorer-head">
        <span>EXPLORER</span>
        <span className="explorer-head__workspace">JSTN</span>
      </div>
      <nav className="tree" aria-label="Portfolio files">
        {explorerTree.map((node) => (
          <ExplorerBranch
            key={node.path}
            node={node}
            depth={0}
            expanded={expanded}
            onToggle={toggle}
          />
        ))}
      </nav>
      <div
        className="explorer-resizer"
        role="separator"
        aria-label="Resize Explorer sidebar"
        aria-orientation="vertical"
        aria-valuemin={190}
        aria-valuemax={440}
        aria-valuenow={width}
        tabIndex={0}
        onPointerDown={beginResize}
        onKeyDown={resizeByKeyboard}
      />
    </aside>
  );
}

function EditorTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const { tabs, closeFile } = useWorkspace();
  const activeFile = fileForPath(pathname);

  return (
    <div className="editor-tabbar" role="tablist" aria-label="Open files">
      {tabs.length === 0 && pathname === "/" ? (
        <div className="editor-tab editor-tab--welcome" role="tab" aria-selected="true">
          <span className="editor-tab__dot" />
          welcome
        </div>
      ) : (
        tabs.map((tab) => {
          const active = activeFile?.href === tab.href;
          return (
            <div
              key={tab.href}
              className="editor-tab"
              data-active={active}
              role="tab"
              aria-selected={active}
            >
              <button
                type="button"
                className="editor-tab__select"
                onClick={() => router.push(tab.href)}
                onMouseEnter={() => router.prefetch(tab.href)}
                onFocus={() => router.prefetch(tab.href)}
              >
                <FileGlyph kind={tab.kind} />
                <span>{tab.label}</span>
              </button>
              <button
                type="button"
                className="editor-tab__close"
                aria-label={`Close ${tab.label}`}
                onClick={() => closeFile(tab)}
              >
                <X aria-hidden className="size-3" />
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [tabs, setTabs] = useState<EditorFile[]>([]);
  const tabsRef = useRef<EditorFile[]>([]);
  const [explorerWidth, setExplorerWidth] = useState(258);
  const [tabLimitNotice, setTabLimitNotice] = useState(false);

  useEffect(() => {
    const current = fileForPath(pathname);
    if (!current) return;

    const existing = tabsRef.current;
    if (existing.some((tab) => tab.href === current.href)) return;

    if (existing.length >= MAX_OPEN_TABS) {
      setTabLimitNotice(true);
      // Keep the current editor on one of the already-open files rather than
      // rendering a sixth file without a corresponding tab.
      const fallback = existing[existing.length - 1];
      if (fallback && fallback.href !== pathname) router.replace(fallback.href);
      return;
    }

    const next = [...existing, current];
    tabsRef.current = next;
    setTabs(next);
    setTabLimitNotice(false);
  }, [pathname, router]);

  const openFile = useCallback((file: EditorFile) => {
    const existing = tabsRef.current;
    if (existing.some((tab) => tab.href === file.href)) return true;

    if (existing.length >= MAX_OPEN_TABS) {
      setTabLimitNotice(true);
      return false;
    }

    const next = [...existing, file];
    tabsRef.current = next;
    setTabs(next);
    setTabLimitNotice(false);
    return true;
  }, []);

  const closeFile = useCallback((file: EditorFile) => {
    const existing = tabsRef.current;
    const index = existing.findIndex((tab) => tab.href === file.href);
    const next = existing.filter((tab) => tab.href !== file.href);
    tabsRef.current = next;
    setTabs(next);
    setTabLimitNotice(false);
    if (fileForPath(pathname)?.path === file.path) {
      const replacement = next[Math.min(index, next.length - 1)];
      router.push(replacement?.href ?? "/");
    }
  }, [pathname, router]);

  const contextValue = useMemo(
    () => ({ tabs, openFile, closeFile }),
    [tabs, openFile, closeFile],
  );

  return (
    <WorkspaceContext.Provider value={contextValue}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="workspace-app">
        <SiteHeader />
        <div className="workspace-frame">
          <Explorer width={explorerWidth} setWidth={setExplorerWidth} />
          <div className="workspace-main">
            <EditorTabs />
            {tabLimitNotice ? (
              <div className="tab-limit-notice" role="status">
                <span>Maximum of 5 open tabs reached. Close a tab to open another.</span>
                <button
                  type="button"
                  aria-label="Dismiss tab limit message"
                  onClick={() => setTabLimitNotice(false)}
                >
                  <X aria-hidden className="size-3" />
                </button>
              </div>
            ) : null}
            <main id="main" className="editor-scroll-area">
              <PageTransition>{children}</PageTransition>
            </main>
            <TerminalPanel />
          </div>
        </div>
        <StatusBar />
      </div>
    </WorkspaceContext.Provider>
  );
}
