"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal, RevealFrame } from "@/components/reveal";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

export type CollectionItem = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  src: string;
  alt: string;
  details?: { label: string; value: string }[];
  orientation?: "portrait" | "landscape" | "square";
};

const pad = (value: number) => String(value).padStart(2, "0");

export function CollectionGallery({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: CollectionItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveItem = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 2 && track.scrollLeft >= maxScroll - 2) {
      setActiveIndex(items.length - 1);
      return;
    }
    const leftEdge = trackRect.left + 8;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const rect = item.getBoundingClientRect();
      const nextDistance = Math.abs(leftEdge - rect.left);
      if (nextDistance < distance) {
        distance = nextDistance;
        closest = index;
      }
    });
    setActiveIndex(closest);
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", syncActiveItem, { passive: true });
    const observer = new ResizeObserver(syncActiveItem);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", syncActiveItem);
      observer.disconnect();
    };
  }, [syncActiveItem]);

  const move = (direction: -1 | 1) => {
    const targetIndex = Math.max(0, Math.min(items.length - 1, activeIndex + direction));
    itemRefs.current[targetIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setActiveIndex(targetIndex);
  };

  const current = items[activeIndex];

  if (!items.length) {
    return (
      <div className="collection-empty">
        <ImageIcon aria-hidden className="size-6" />
        <p>No images have been added to this collection yet.</p>
      </div>
    );
  }

  return (
    <section className="collection-page" aria-label={`${title} collection`}>
      <Reveal as="div" className="collection-page__intro" delay={0.02}>
        <div>
          <p className="eyebrow">WORKS / {title}</p>
          <h1 className="collection-page__title">{title}</h1>
          <p className="collection-page__description">{description}</p>
        </div>
        <div className="collection-page__count">
          <span>{pad(items.length)}</span>
          <small>ITEMS</small>
        </div>
      </Reveal>

      <Reveal as="div" className="collection-gallery__toolbar" delay={0.06}>
        <span className="eyebrow">IMAGE COLLECTION</span>
        <div className="collection-gallery__controls">
          <span>{pad(activeIndex + 1)} / {pad(items.length)}</span>
          <button type="button" onClick={() => move(-1)} disabled={activeIndex === 0} aria-label="Previous image">
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={activeIndex === items.length - 1} aria-label="Next image">
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </Reveal>

      <div className="collection-gallery__track" ref={trackRef}>
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => { itemRefs.current[index] = element; }}
            type="button"
            className="collection-gallery__item"
            data-active={activeIndex === index}
            aria-pressed={activeIndex === index}
            aria-label={`Select image ${item.title}`}
            onClick={() => {
              setActiveIndex(index);
              itemRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            }}
          >
            <div className="collection-gallery__image-frame" data-orientation={item.orientation ?? "portrait"}>
              <RevealFrame
                className="collection-gallery__image-reveal"
                delay={Math.min(index * 0.025, 0.18)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  sizes="(max-width: 700px) 78vw, 34rem"
                />
              </RevealFrame>
            </div>
            <span className="collection-gallery__item-index">{pad(index + 1)}</span>
          </button>
        ))}
      </div>

      {current ? (
        <Reveal as="div" className="collection-gallery__metadata" delay={0.1} ariaLive="polite" ariaAtomic>
          <div className="collection-gallery__metadata-main">
            <p className="eyebrow">SELECTED IMAGE / {pad(activeIndex + 1)}</p>
            <h2>{current.title}</h2>
            {current.subtitle ? <p className="collection-gallery__subtitle">{current.subtitle}</p> : null}
            {current.description ? <p className="collection-gallery__description">{current.description}</p> : null}
          </div>
          {current.details?.length ? (
            <dl className="collection-gallery__details">
              {current.details.map((detail) => (
                <div key={`${detail.label}-${detail.value}`}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Reveal>
      ) : null}
    </section>
  );
}
