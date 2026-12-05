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


type WorkspaceContextValue = {
  tabs: EditorFile[];
  openFile: (file: EditorFile) => void;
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
          openFile(node);
          router.push(node.href);
        }}
        title={node.path}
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
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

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
      window.removeEventListener("pointercancel", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
    window.addEventListener("pointercancel", onUp, { once: true });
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
  const tabbarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const activeTab = tabbarRef.current?.querySelector<HTMLElement>(
      '.editor-tab[data-active="true"]',
    );
    activeTab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeFile?.href, tabs.length]);

  return (
    <div
      ref={tabbarRef}
      className="editor-tabbar"
      role={tabs.length > 0 ? "tablist" : undefined}
      aria-label="Open files"
    >
      {tabs.length === 0 ? (
        <div className="editor-tab editor-tab--welcome" aria-hidden="true">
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
  const [tabs, setTabsState] = useState<EditorFile[]>([]);
  const tabsRef = useRef<EditorFile[]>([]);
  const [explorerWidth, setExplorerWidth] = useState(258);

  // Keep a synchronous reference to the latest tab list. This lets navigation
  // handlers and the pathname effect share one source of truth without making
  // the effect rerun whenever tabs change (which could reopen a tab being closed).
  const commitTabs = useCallback((nextTabs: EditorFile[]) => {
    tabsRef.current = nextTabs;
    setTabsState(nextTabs);
  }, []);

  useEffect(() => {
    const currentTabs = tabsRef.current;
    const current = fileForPath(pathname);

    // The Welcome Page is the empty-editor state only. If browser history or
    // an external navigation reaches / while files remain open, return to the
    // most recently active open file instead of showing Welcome beside tabs.
    if (!current) {
      if (pathname === "/" && currentTabs.length > 0) {
        router.replace(currentTabs[currentTabs.length - 1].href);
      }
      return;
    }

    if (currentTabs.some((tab) => tab.href === current.href)) return;

    commitTabs([...currentTabs, current]);
  }, [pathname, router, commitTabs]);

  const openFile = useCallback((file: EditorFile) => {
    const currentTabs = tabsRef.current;
    if (currentTabs.some((tab) => tab.href === file.href)) return;

    commitTabs([...currentTabs, file]);
  }, [commitTabs]);

  const closeFile = useCallback((file: EditorFile) => {
    const currentTabs = tabsRef.current;
    const index = currentTabs.findIndex((tab) => tab.href === file.href);
    if (index < 0) return;

    const next = currentTabs.filter((tab) => tab.href !== file.href);
    const wasActive = fileForPath(pathname)?.href === file.href;
    const replacement = next[Math.min(index, next.length - 1)];

    // Update the tab ref before navigating. The pathname effect only responds
    // to route changes, so closing the current tab cannot re-add the old route.
    commitTabs(next);

    if (wasActive) router.push(replacement?.href ?? "/");
  }, [commitTabs, pathname, router]);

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
