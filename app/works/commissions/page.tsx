import type { Metadata } from "next";
import { CollectionGallery, type CollectionItem } from "@/components/collection-gallery";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "JSTN" };

const items: CollectionItem[] = projects
  .filter((project) => project.categoryId === "art" && project.subcategory === "Commissions")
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
      { label: "Collection", value: "Commissions" },
    ],
  })));

export default function CommissionsPage() {
  return <CollectionGallery title="Commissions" description="Selected commissioned illustrations and client artwork." items={items} />;
}
