import type { Metadata } from "next";
import { CollectionGallery, type CollectionItem } from "@/components/collection-gallery";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "JSTN" };

const items: CollectionItem[] = projects
  .filter((project) => project.categoryId === "art" && project.subcategory === "Portraits")
  .flatMap((project) => (project.media ?? []).map((media, index) => ({
    id: `${project.slug}-${index}`,
    title: project.title,
    subtitle: project.subcategory,
    description: project.summary ?? media.alt,
    src: media.src,
    alt: media.alt,
    orientation: (media.aspect === "landscape" ? "landscape" : media.aspect === "square" ? "square" : "portrait") as CollectionItem["orientation"],
    details: [
      ...(project.year ? [{ label: "Year", value: project.year }] : []),
      ...(project.status ? [{ label: "Status", value: project.status }] : []),
      { label: "Collection", value: "Portraits" },
    ],
  })));

export default function PortraitsPage() {
  return <CollectionGallery title="Portraits" description="Portrait studies and digital illustrations collected in one visual archive." items={items} />;
}
