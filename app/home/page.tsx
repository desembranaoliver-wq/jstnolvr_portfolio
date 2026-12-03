import { WorksCarousel } from "@/components/works-carousel";
import { CollectionGallery } from "@/components/collection-gallery";
import {
  profile,
  projects,
} from "@/lib/content";
import { slideFor } from "@/lib/works-slides";

export default function HomeFilePage() {
  const euspace = projects.find((project) => project.slug === "euspace");
  const otherDevelopmentWorks = projects.filter(
    (project) =>
      project.slug !== "euspace" &&
      (
        project.categoryId === "software" ||
        project.categoryId === "web" ||
        project.categoryId === "uiux" ||
        project.categoryId === "graphic"
      ),
  );

  return (
    <>
      <h1 className="sr-only">{profile.fullName} — home</h1>

      {euspace?.media?.length ? (
        <CollectionGallery
          title="EUSPACE"
          description="Forum web-based academic hub for MSEUF-CI college students and alumni. Browse all ten project interface images."
          items={euspace.media.map((media, index) => ({
            id: `euspace-${index + 1}`,
            title: `EUSPACE interface ${String(index + 1).padStart(2, "0")}`,
            subtitle: "Capstone project · 2026",
            description: euspace.summary,
            src: media.src,
            alt: media.alt,
            details: [
              { label: "Role", value: "Co-researcher & full-stack developer" },
              { label: "Image", value: `${index + 1} of ${euspace.media?.length ?? 10}` },
            ],
            orientation: "landscape" as const,
          }))}
        />
      ) : null}

      {/* ---- development ---- */}
      {otherDevelopmentWorks.length ? (
        <section aria-label="Development projects">
          <h2 className="eyebrow">development</h2>
          <div className="hairline" />
          <WorksCarousel
            works={otherDevelopmentWorks.map((project) => slideFor(project))}
            label="Development projects"
          />
        </section>
      ) : null}

      {/* ---- art ---- */}
      <section aria-label="Digital art and illustration">
        <h2 className="eyebrow">art</h2>
        <div className="hairline" />
        <WorksCarousel
          works={projects
            .filter((p) => p.categoryId === "art")
            .map((p) => slideFor(p))}
          label="Art"
        />
      </section>
    </>
  );
}
