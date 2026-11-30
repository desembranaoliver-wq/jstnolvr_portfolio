import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategory,
  getProject,
} from "@/lib/content";
import { worksToc } from "@/lib/works-toc";
import { CollectionGallery, type CollectionItem } from "@/components/collection-gallery";

// Each file scopes its accent to the matching data-project-slug attribute.
import "@/app/works/projects/euspace/euspace.css";
import "@/app/works/projects/portraits/tzuyu.css";
import "@/app/works/projects/portraits/haroltiswardo.css";
import "@/app/works/projects/portraits/jisoo.css";
import "@/app/works/projects/portraits/mina.css";
import "@/app/works/projects/portraits/sans.css";
import "@/app/works/projects/character/onioc1.css";
import "@/app/works/projects/character/onioc2.css";
import "@/app/works/projects/character/onioc3.css";
import "@/app/works/projects/commissions/abram.css";
import "@/app/works/projects/commissions/bennet.css";
import "@/app/works/projects/commissions/bituin.css";
import "@/app/works/projects/commissions/cunanan.css";
import "@/app/works/projects/commissions/dave.css";
import "@/app/works/projects/commissions/honeygaile.css";
import "@/app/works/projects/commissions/janri.css";
import "@/app/works/projects/commissions/kevs.css";
import "@/app/works/projects/commissions/kurt.css";
import "@/app/works/projects/commissions/oliber.css";
import "@/app/works/projects/commissions/vidal.css";
import "@/app/works/projects/commissions/kim.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return worksToc.map(({ folder, slug }) => ({ folder, slug }));
}

type ProjectRouteProps = {
  params: Promise<{ folder: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { folder, slug } = await params;
  const routeExists = worksToc.some(
    (item) => item.folder === folder && item.slug === slug,
  );
  const project = routeExists ? getProject(slug) : undefined;

  if (!project) return { title: "JSTN" };

  return {
    title: "JSTN",
    ...(project.summary ? { description: project.summary } : {}),
  };
}

export default async function ProjectPage({ params }: ProjectRouteProps) {
  const { folder, slug } = await params;
  const routeIndex = worksToc.findIndex(
    (item) => item.folder === folder && item.slug === slug,
  );
  const project = routeIndex >= 0 ? getProject(slug) : undefined;

  if (!project) notFound();

  const category = getCategory(project.categoryId);
  const previous = routeIndex > 0 ? worksToc[routeIndex - 1] : undefined;
  const next = routeIndex < worksToc.length - 1 ? worksToc[routeIndex + 1] : undefined;

  return (
    <article
      className="project-page"
      data-project-slug={`${folder}/${slug}`}
    >
      <Link href="/works" className="project-back">
        <span aria-hidden>←</span>
        <span>Back to works.css</span>
      </Link>

      <header className="border-b border-line pb-7 pt-7 lg:pb-9">
        <p className="eyebrow">
          {category?.title ?? "Work"}
          {project.subcategory ? ` / ${project.subcategory}` : ""}
        </p>
        <h1 className="project-title">{project.title}</h1>
        {project.summary ? (
          <p className="project-summary">{project.summary}</p>
        ) : null}

        <dl className="project-meta">
          {project.role ? (
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
          ) : null}
          {project.team ? (
            <div>
              <dt>Team</dt>
              <dd>{project.team}</dd>
            </div>
          ) : null}
          {project.year ? (
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          ) : null}
          {project.status ? (
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
          ) : null}
        </dl>
      </header>

      {project.media?.length ? (
        <CollectionGallery
          title={`${project.title} / media`}
          description="Browse the visual materials for this project. The selected image details update as the collection moves."
          items={project.media.map((media, index) => ({
            id: `${project.slug}-media-${index}`,
            title: media.alt,
            subtitle: project.title,
            description: `${media.alt} — project media preview.`,
            src: media.src,
            alt: media.alt,
            orientation: (media.aspect === "landscape" ? "landscape" : media.aspect === "square" ? "square" : "portrait") as CollectionItem["orientation"],
            details: [
              ...(project.year ? [{ label: "Year", value: project.year }] : []),
              ...(project.role ? [{ label: "Role", value: project.role }] : []),
              { label: "Project", value: project.title },
            ],
          }))}
        />
      ) : null}

      {project.sections?.length ? (
        <div className="project-sections">
          {project.sections.map((section) => (
            <section className="project-section" key={section.id}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph, index) => (
                <p key={`${section.id}-${index}`}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      ) : null}

      {project.tools?.length ? (
        <section className="project-tools" aria-label="Tools and technologies">
          <h2 className="eyebrow">Tools & technologies</h2>
          <ul>
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.links?.length ? (
        <section className="project-links" aria-label="Project links">
          <h2 className="eyebrow">Project links</h2>
          {project.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
            >
              {item.label} ↗
            </a>
          ))}
        </section>
      ) : null}

      <nav className="project-pagination" aria-label="Adjacent works">
        {previous ? (
          <Link href={`/works/${previous.folder}/${previous.slug}`}>
            ← {previous.label}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/works/${next.folder}/${next.slug}`}>
            {next.label} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
