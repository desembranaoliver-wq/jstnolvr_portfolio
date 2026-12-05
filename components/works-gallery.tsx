"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  comingSoonDisciplines,
  getCategory,
  projectsForFilter,
  workCategories,
  workFilters,
  type FilterId,
} from "@/lib/content";
import { Slot } from "@/components/editorial";
import { workHref } from "@/lib/works-toc";

export function WorksGallery() {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = useMemo(() => projectsForFilter(filter), [filter]);
  const filterLabel =
    workFilters.find((item) => item.id === filter)?.label ?? "All";

  const activeCategories =
    filter === "all"
      ? workCategories
      : workCategories.filter((category) => category.filters.includes(filter));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-line pb-6">
        <span className="eyebrow mr-2">Filter</span>
        <div
          role="group"
          aria-label="Filter works by discipline"
          className="-mx-1 flex snap-x gap-1 overflow-x-auto px-1 pb-1"
        >
          {workFilters.map((item) => {
            const selected = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={selected}
                className={
                  "shrink-0 snap-start border px-3.5 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] transition-colors " +
                  (selected
                    ? "border-pink bg-pink text-ink"
                    : "border-line text-muted hover:border-cyan hover:text-paper")
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="eyebrow ml-auto">
          {visible.length} {visible.length === 1 ? "work" : "works"}
        </span>
      </div>

      {filter === "coming-soon" ? (
        <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {comingSoonDisciplines.map((discipline, index) => (
            <div key={discipline.title} className="bg-ink p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.5625rem] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="border border-line px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">
                  Coming soon
                </span>
              </div>
              <p className="mt-10 font-display text-2xl uppercase text-paper/55">
                {discipline.title}
              </p>
              <p className="eyebrow mt-3">No works published</p>
            </div>
          ))}
        </div>
      ) : visible.length > 0 ? (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => {
            const category = getCategory(project.categoryId);
            return (
              <li key={project.slug}>
                <Link href={workHref(project.slug)} className="group block">
                  <div className="overflow-hidden">
                    {project.media?.[0] ? (
                      <Image
                        src={project.media[0].src}
                        alt={project.media[0].alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="block h-auto max-h-[26rem] w-full object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    ) : (
                      <Slot
                        label={project.title}
                        hint="Preview pending"
                        className="min-h-64 w-full"
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg uppercase leading-tight">
                        {project.title}
                      </h3>
                      <p className="eyebrow mt-1">
                        {category?.title}
                        {project.subcategory ? ` · ${project.subcategory}` : ""}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-pink"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-10">
          <Slot
            label={`${filterLabel} — archive`}
            hint="No published works in this category yet"
            className="min-h-64 items-center justify-center text-center"
          >
            <div className="max-w-md">
              <p className="font-display text-2xl uppercase text-paper/50">
                {filterLabel}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Work appears here once real projects and assets are supplied.
                Nothing is shown in the meantime.
              </p>
            </div>
          </Slot>
        </div>
      )}

      {filter !== "coming-soon" ? (
        <div className="mt-12">
          <p className="eyebrow border-b border-line pb-3">Categories in view</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {activeCategories.map((category) => (
              <li key={category.id} className="text-xs text-muted">
                {category.title}
                <span className="ml-2 font-mono text-[0.5625rem] text-muted/50">
                  {category.subcategories.length
                    ? `${category.subcategories.length} subcategories`
                    : "upcoming"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
