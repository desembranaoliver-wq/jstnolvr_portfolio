import type { WorkSlide, WorkVar } from "@/components/works-carousel";
import { getCategory, type Project } from "./content";
import { workHref } from "./works-toc";

const fileName = (src: string) => src.split("/").pop() ?? src;

/**
 * Serialises one project into its own `.work--<slug>` CSS rule.
 * Only fields the project actually supplies become custom properties.
 */
export function slideFor(project: Project, extra?: WorkVar[]): WorkSlide {
  const category = getCategory(project.categoryId);
  const vars: WorkVar[] = [{ name: "title", value: project.title }];

  if (category) vars.push({ name: "type", value: category.title });
  if (project.subcategory) vars.push({ name: "sub", value: project.subcategory });
  if (project.year) vars.push({ name: "year", value: project.year });
  if (project.status) vars.push({ name: "status", value: project.status });

  if (extra) for (const v of extra) vars.push(v);

  if (project.tools?.length) {
    vars.push({ name: "tools", value: project.tools.join(", ") });
  }
  if (project.summary) vars.push({ name: "summary", value: project.summary });

  const images = project.media ?? [];
  if (images.length) {
    vars.push(
      {
        name: "image",
        value: images
          .map((m) => `url('${fileName(m.src)}')`)
          .join(", "),
        raw: true,
      },
      {
        name: "images",
        value: String(images.length),
        raw: true,
      },
    );
  }
  if (project.links?.[0]) vars.push({ name: "link", value: project.links[0].href });

  return {
    slug: project.slug,
    title: project.title,
    // Artwork stays inside its collection gallery; only non-art projects open detail pages.
    href: project.categoryId === "art" ? undefined : workHref(project.slug),
    image: images[0]
      ? { src: images[0].src, alt: images[0].alt, label: fileName(images[0].src) }
      : undefined,
    vars,
  };
}
