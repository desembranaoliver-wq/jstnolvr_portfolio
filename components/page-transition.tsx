
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fileForPath } from "@/lib/editor";

function OpeningFile({ path }: { path: string | null }) {
  const [typedPath, setTypedPath] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!path) {
      setTypedPath("");
      return;
    }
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

  if (!path) return null;

  return (
    <div className="route-file-indicator" aria-hidden="true">
      <span className="route-file-indicator__label">OPEN FILE</span>
      <span className="route-file-indicator__path">{typedPath}</span>
      <span className="route-file-indicator__cursor" />
    </div>
  );
}

function animatePageBlocks(stage: HTMLElement) {
  // Animate existing elements instead of replacing React-managed text nodes.
  // This keeps client components such as galleries safe when their state updates.
  const blocks = stage.querySelectorAll<HTMLElement>(
    "h1, h2, h3, h4, p, li, blockquote, dt, dd, .eyebrow, .source-line, .project-meta dt, .project-meta dd",
  );
  const animations: Animation[] = [];
  let blockOrder = 0;

  blocks.forEach((block) => {
    if (
      block.closest(
        "[aria-hidden='true'], button, svg, code, pre, .route-file-indicator",
      )
    ) {
      return;
    }

    if (typeof block.animate !== "function") return;

    animations.push(
      block.animate(
        [
          { opacity: 0, transform: "translateY(5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 220,
          delay: Math.min(blockOrder * 25, 300),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        },
      ),
    );
    blockOrder += 1;
  });

  return () => animations.forEach((animation) => animation.cancel());
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const filePath = fileForPath(pathname)?.path ?? null;

  useEffect(() => {
    if (prefersReducedMotion) return;

    let cleanupAnimation: (() => void) | undefined;
    const frame = window.requestAnimationFrame(() => {
      const stage = Array.from(
        document.querySelectorAll<HTMLElement>(".page-transition-stage"),
      ).find((element) => element.dataset.pagePath === pathname);

      if (stage) cleanupAnimation = animatePageBlocks(stage);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanupAnimation?.();
    };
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
