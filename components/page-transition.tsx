
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fileForPath } from "@/lib/editor";

function OpeningFile({ path }: { path: string }) {
  const [typedPath, setTypedPath] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedPath(path);
      return;
    }

    let cursor = 0;
    setTypedPath("");
    const interval = window.setInterval(() => {
      cursor += 1;
      setTypedPath(path.slice(0, cursor));
      if (cursor >= path.length) window.clearInterval(interval);
    }, 38);

    return () => window.clearInterval(interval);
  }, [path, prefersReducedMotion]);

  return (
    <div className="route-file-indicator" aria-hidden="true">
      <span className="route-file-indicator__label">OPEN FILE</span>
      <span className="route-file-indicator__path">{typedPath}</span>
      <span className="route-file-indicator__cursor" />
    </div>
  );
}

function animatePageText(stage: HTMLElement) {
  const blocks = stage.querySelectorAll<HTMLElement>(
    "h1, h2, h3, h4, p, li, blockquote, dt, dd, .eyebrow, .project-meta dt, .project-meta dd",
  );
  let blockOrder = 0;
  const finalCharacterRef: { current: HTMLSpanElement | null } = {
    current: null,
  };

  blocks.forEach((block) => {
    if (
      block.closest(
        "[aria-hidden='true'], button, svg, code, pre, .route-file-indicator",
      )
    )
      return;

    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.textContent?.trim()
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });

    const textNodes: Text[] = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode as Text);
    }

    if (!textNodes.length) return;

    textNodes.forEach((textNode) => {
      const value = textNode.nodeValue ?? "";
      if (!value.trim()) return;

      const fragment = document.createDocumentFragment();
      const lineByTop = new Map<number, number>();
      let lastLine = 0;
      const baseDelay = Math.min(blockOrder * 0.025, 0.35);

      for (let index = 0; index < value.length; index += 1) {
        const range = document.createRange();
        range.setStart(textNode, index);
        range.setEnd(textNode, index + 1);

        const rect = range.getBoundingClientRect();
        const top = Math.round(rect.top);

        if (rect.width > 0 || rect.height > 0) {
          if (!lineByTop.has(top)) {
            lineByTop.set(top, lineByTop.size);
          }
          lastLine = lineByTop.get(top) ?? lastLine;
        }

        const character = document.createElement("span");
        character.className = "page-typewriter-char";
        character.textContent = value[index];
        character.style.animationDelay = `${
          baseDelay +
          lastLine * 0.12 +
          Math.min(index * 0.006, 0.28)
        }s`;

        finalCharacterRef.current = character;
        fragment.appendChild(character);
      }

      textNode.parentNode?.replaceChild(fragment, textNode);
    });

    blockOrder += 1;
  });

  const finalCharacter = finalCharacterRef.current;

  if (finalCharacter) {
    const caret = document.createElement("span");
    caret.className = "page-typewriter-cursor";
    caret.setAttribute("aria-hidden", "true");

    const finalDelay =
      Number.parseFloat(finalCharacter.style.animationDelay) || 0;

    caret.style.animationDelay = `${finalDelay + 0.12}s`;
    finalCharacter.insertAdjacentElement("afterend", caret);
  }
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const filePath =
    fileForPath(pathname)?.path ??
    (pathname === "/" ? "app/page.tsx" : `app${pathname}/page.tsx`);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const frame = window.requestAnimationFrame(() => {
      const stage = Array.from(
        document.querySelectorAll<HTMLElement>(".page-transition-stage"),
      ).find((element) => element.dataset.pagePath === pathname);

      if (stage) animatePageText(stage);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, prefersReducedMotion]);

  return (
    <div className="page-transition-shell">
      <OpeningFile path={filePath} />

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={pathname}
          className="page-transition-stage"
          data-page-path={pathname}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 6, filter: "blur(1px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -4, filter: "blur(1px)" }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
