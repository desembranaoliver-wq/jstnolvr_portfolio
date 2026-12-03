"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

export type WorkVar = { name: string; value: string; raw?: boolean };

export type WorkSlide = {
  slug: string;
  title: string;
  href?: string;
  image?: { src: string; alt: string; label: string };
  vars: WorkVar[];
};

const pad = (value: number) => String(value).padStart(2, "0");

export function WorksCarousel({
  works,
  label = "Works",
}: {
  works: WorkSlide[];
  label?: string;
}) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const syncIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    let selected = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, cardIndex) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(center - (rect.left + rect.width / 2));
      if (distance < minDistance) {
        minDistance = distance;
        selected = cardIndex;
      }
    });
    setIndex(selected);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", syncIndex, { passive: true });
    const resizeObserver = new ResizeObserver(syncIndex);
    resizeObserver.observe(track);
    return () => {
      track.removeEventListener("scroll", syncIndex);
      resizeObserver.disconnect();
    };
  }, [syncIndex]);

  const move = (step: -1 | 1) => {
    const next = Math.max(0, Math.min(works.length - 1, index + step));
    cardRefs.current[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    setIndex(next);
  };

  if (!works.length) {
    return <p className="work-empty tok-com">{"/* no works supplied */"}</p>;
  }

  const current = works[Math.min(index, works.length - 1)];
  const description = current.vars.find((item) => item.name === "summary")?.value;
  const details = current.vars.filter(
    (item) => !["title", "summary", "image", "images"].includes(item.name),
  );

  return (
    <section className="work-carousel" aria-label={`${label} collection`}>
      <div className="work-bar">
        <span className="eyebrow">{label.toUpperCase()} / IMAGE COLLECTION</span>
        <div className="work-controls">
          <span>{pad(index + 1)} / {pad(works.length)}</span>
          <button type="button" className="work-nav" aria-label="Previous image" onClick={() => move(-1)} disabled={index === 0}>
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button type="button" className="work-nav" aria-label="Next image" onClick={() => move(1)} disabled={index === works.length - 1}>
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <div className="work-track" ref={trackRef}>
        {works.map((work, position) => (
          <button
            key={work.slug}
            ref={(element) => { cardRefs.current[position] = element; }}
            type="button"
            className="work-card"
            data-active={position === index}
            aria-pressed={position === index}
            aria-label={`Select ${work.title}`}
            onClick={() => {
              setIndex(position);
              cardRefs.current[position]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            }}
          >
            <span className="work-card__image">
              {work.image ? (
                <Image
                  src={work.image.src}
                  alt={work.image.alt}
                  width={1000}
                  height={700}
                  loading="lazy"
                  sizes="(max-width: 700px) 75vw, 30vw"
                />
              ) : (
                <span className="work-card__placeholder"><ImageIcon aria-hidden className="size-5" /></span>
              )}
            </span>
            <span className="work-card__index">{pad(position + 1)}</span>
          </button>
        ))}
      </div>

      <div className="work-metadata" aria-live="polite" aria-atomic="true">
        <div className="work-metadata__main">
          <p className="eyebrow">SELECTED WORK / {pad(index + 1)}</p>
          <h3>{current.title}</h3>
          {description ? <p className="work-metadata__description">{description}</p> : null}
          {current.href ? (
            <Link className="work-metadata__link" href={current.href}>
              OPEN PROJECT DETAILS <span aria-hidden>↗</span>
            </Link>
          ) : null}
        </div>
        {details.length ? (
          <dl className="work-metadata__details">
            {details.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
