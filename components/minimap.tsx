"use client";

import { useEffect, useState } from "react";

type Mark = {
  label: string;
  ratio: number;
  element: HTMLElement;
};

/**
 * Section map drawn as an editor minimap. It reads the page's own headings, so
 * every route gets a minimap without hard-coding a section list.
 */
export function Minimap() {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    function measure() {
      const headings = Array.from(
        document.querySelectorAll<HTMLElement>("main h1, main h2"),
      ).filter((element) => element.textContent?.trim());

      const seen = new Set<string>();
      const unique = headings.filter((element) => {
        const label = element.textContent!.trim();
        if (seen.has(label)) return false;
        seen.add(label);
        return true;
      });

      const documentHeight = document.documentElement.scrollHeight || 1;
      setMarks(
        unique.map((element) => ({
          label: element.textContent!.trim(),
          ratio:
            (element.getBoundingClientRect().top + window.scrollY) / documentHeight,
          element,
        })),
      );
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (!marks.length) return;

    function onScroll() {
      let current = 0;
      marks.forEach((mark, index) => {
        if (mark.element.getBoundingClientRect().top <= 160) current = index;
      });
      setActive(current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [marks]);

  if (!marks.length) return null;

  return (
    <div className="minimap hidden xl:block" aria-hidden>
      {marks.map((mark, index) => (
        <button
          key={`${mark.label}-${index}`}
          type="button"
          tabIndex={-1}
          title={mark.label}
          className="mm-bar"
          data-active={index === active}
          style={{
            top: `${Math.min(94, Math.max(1, mark.ratio * 100))}%`,
            width: `${52 + (index % 3) * 16}%`,
          }}
          onClick={() =>
            window.scrollTo({ top: mark.element.offsetTop - 96, behavior: "smooth" })
          }
        />
      ))}
    </div>
  );
}
