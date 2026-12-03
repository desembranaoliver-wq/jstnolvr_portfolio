import type { Metadata } from "next";
import { Source, SourceBlank, SourceStatement } from "@/components/source";
import { WorksCarousel } from "@/components/works-carousel";
import {
  projects,
  workCategories,
} from "@/lib/content";
import { slideFor } from "@/lib/works-slides";

export const metadata: Metadata = {
  title: "JSTN",
  description:
    "Unified archive of development, graphic design, digital art and game development work.",
};

const developmentSubcategories = workCategories
  .filter((category) =>
    ["software", "web", "uiux", "graphic"].includes(category.id),
  )
  .flatMap((category) => category.subcategories)
  .join(", ");

const developmentProjects = projects.filter(
  (project) =>
    ["software", "web", "uiux", "graphic"].includes(project.categoryId),
);

export default function WorksPage() {
  return (
    <>
      <h1 className="sr-only">Works archive</h1>

      {/* development */}
      <section aria-label="Development projects">
        <h2 className="eyebrow">development</h2>
        <div className="hairline" />
        <p className="eyebrow" style={{ marginTop: "0.5rem" }}>
          {developmentSubcategories}
        </p>
        <WorksCarousel
          works={developmentProjects.map((project) => slideFor(project))}
          label="Development projects"
        />
      </section>

      {/* art: portraits */}
      <section aria-label="Digital art — portraits">
        <h2 className="eyebrow">art / portraits</h2>
        <div className="hairline" />
        <WorksCarousel
          works={projects
            .filter(
              (p) =>
                p.categoryId === "art" &&
                p.subcategory === "Portraits",
            )
            .map((p) => slideFor(p))}
          label="Portraits"
        />
      </section>

      {/* art: character */}
      <section aria-label="Digital art — character design">
        <h2 className="eyebrow">art / character</h2>
        <div className="hairline" />
        <WorksCarousel
          works={projects
            .filter(
              (p) =>
                p.categoryId === "art" &&
                p.subcategory === "Character Design",
            )
            .map((p) => slideFor(p))}
          label="Character"
        />
      </section>

      {/* art: commissions */}
      <section aria-label="Digital art — commissions">
        <h2 className="eyebrow">art / commissions</h2>
        <div className="hairline" />
        <WorksCarousel
          works={projects
            .filter(
              (p) =>
                p.categoryId === "art" &&
                p.subcategory === "Commissions",
            )
            .map((p) => slideFor(p))}
          label="Commissions"
        />
      </section>

      <Source label="works/works.css source">
        <SourceBlank />
        <SourceStatement>
          <span className="tok-com">
            {`/* works/works.css — ${projects.length} works */`}
          </span>
        </SourceStatement>
        <SourceBlank />

        <SourceStatement>
          <span className="tok-com">
            {"   development: " + developmentProjects.length + " works"}
          </span>
        </SourceStatement>
        <SourceStatement>
          <span className="tok-com">
            {"   art/portraits: " +
              projects.filter((p) => p.categoryId === "art" && p.subcategory === "Portraits").length +
              " works"}
          </span>
        </SourceStatement>
        <SourceStatement>
          <span className="tok-com">
            {"   art/character: " +
              projects.filter((p) => p.categoryId === "art" && p.subcategory === "Character Design").length +
              " works"}
          </span>
        </SourceStatement>
        <SourceStatement>
          <span className="tok-com">
            {"   art/commissions: " +
              projects.filter((p) => p.categoryId === "art" && p.subcategory === "Commissions").length +
              " works"}
          </span>
        </SourceStatement>
        <SourceStatement>
          <span className="tok-com">
            {"   game: " +
              projects.filter((p) => p.categoryId === "game").length +
              " works"}
          </span>
        </SourceStatement>
        <SourceBlank />
        <SourceStatement>
          <span className="tok-com">
            {"   project entries: " + projects.length + " entries"}
          </span>
        </SourceStatement>
      </Source>
    </>
  );
}
