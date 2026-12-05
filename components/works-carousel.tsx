"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal, RevealFrame } from "@/components/reveal";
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
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 2 && track.scrollLeft >= maxScroll - 2) {
      setIndex(works.length - 1);
      return;
    }
    const leftEdge = bounds.left + 8;
    let selected = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, cardIndex) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(leftEdge - rect.left);
      if (distance < minDistance) {
        minDistance = distance;
        selected = cardIndex;
      }
    });
    setIndex(selected);
  }, [works.length]);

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
    cardRefs.current[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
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
      <Reveal as="div" className="work-bar" delay={0.03}>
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
      </Reveal>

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
              cardRefs.current[position]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            }}
          >
            <div className="work-card__image">
              {work.image ? (
                <RevealFrame
                  className="work-card__image-reveal"
                  delay={Math.min(position * 0.025, 0.18)}
                >
                  <Image
                    src={work.image.src}
                    alt={work.image.alt}
                    width={1000}
                    height={700}
                    loading="lazy"
                    sizes="(max-width: 700px) 75vw, 30vw"
                  />
                </RevealFrame>
              ) : (
                <span className="work-card__placeholder"><ImageIcon aria-hidden className="size-5" /></span>
              )}
            </div>
            <span className="work-card__index">{pad(position + 1)}</span>
          </button>
        ))}
      </div>

      <Reveal as="div" className="work-metadata" delay={0.08} ariaLive="polite" ariaAtomic>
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
      </Reveal>
    </section>
  );
}
