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
    "Unified archive of software, web, UI/UX, graphic design, digital art and game development work.",
};

const systemSoftwareAndWeb = (
  workCategories.find((c) => c.id === "software")!.subcategories.concat(
    workCategories.find((c) => c.id === "web")!.subcategories,
  )
).join(", ");
const uiuxAndGraphics = (
  workCategories.find((c) => c.id === "uiux")!.subcategories.concat(
    workCategories.find((c) => c.id === "graphic")!.subcategories,
  )
).join(", ");
export default function WorksPage() {
  return (
    <>
      <h1 className="sr-only">Works archive</h1>

      {/* system software & web */}
      <section aria-label="System software and web development">
        <h2 className="eyebrow">system software & web</h2>
        <div className="hairline" />
        <p className="eyebrow" style={{ marginTop: "0.5rem" }}>
          {systemSoftwareAndWeb}
        </p>
        <WorksCarousel
          works={projects
            .filter(
              (p) =>
                p.categoryId === "software" || p.categoryId === "web",
            )
            .map((p) => slideFor(p))}
          label="System software and web"
        />
      </section>

      {/* ui/ux & graphics */}
      <section aria-label="UI/UX and graphic design">
        <h2 className="eyebrow">ui/ux & graphics</h2>
        <div className="hairline" />
        <p className="eyebrow" style={{ marginTop: "0.5rem" }}>
          {uiuxAndGraphics}
        </p>
        <WorksCarousel
          works={projects
            .filter(
              (p) => p.categoryId === "uiux" || p.categoryId === "graphic",
            )
            .map((p) => slideFor(p))}
          label="UI/UX and graphics"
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
            {"   system software & web: " +
              projects.filter((p) => p.categoryId === "software" || p.categoryId === "web").length +
              " works"}
          </span>
        </SourceStatement>
        <SourceStatement>
          <span className="tok-com">
            {"   ui/ux & graphics: " +
              projects.filter((p) => p.categoryId === "uiux" || p.categoryId === "graphic").length +
              " works"}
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
