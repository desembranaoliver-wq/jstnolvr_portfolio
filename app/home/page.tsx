import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealFrame } from "@/components/reveal";
import { professionalSummary, profile, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description:
    "Justin Oliver Desembrana — Junior Front-End Developer | UI/UX & Web Designer.",
};

const previewDefinitions = [
  { id: "euspace", title: "EUSPACE", category: "SYSTEM / WEB DEVELOPMENT", projectSlug: "euspace", href: "/works/projects/euspace" },
  { id: "jstnolvr", title: "JSTNOLVR", category: "WEB / PORTFOLIO DESIGN", projectSlug: "jstnolvr", href: "/works/projects/jstnolvr" },
  { id: "lets-play", title: "LET'S PLAY!", category: "GAME DEVELOPMENT", projectSlug: "lets-play", href: "/works/projects/lets-play" },
  { id: "portraits", title: "PORTRAITS", category: "DIGITAL ART", projectSlug: "tzuyu", href: "/works/portraits" },
  { id: "character", title: "CHARACTER", category: "CHARACTER DESIGN", projectSlug: "onioc1", href: "/works/character" },
  { id: "commissions", title: "COMMISSIONS", category: "CLIENT ILLUSTRATION", projectSlug: "abram", href: "/works/commissions" },
];

const homePreviews = previewDefinitions.flatMap((definition) => {
  const project = projects.find((item) => item.slug === definition.projectSlug);
  const media = project?.media?.[0];
  return media ? [{ ...definition, src: media.src, alt: media.alt }] : [];
});

export default function HomeFilePage() {
  return (
    <div className="home-page">
      <section className="home-intro" aria-labelledby="home-title">
        <div className="home-intro__identity">
          <p className="eyebrow">PORTFOLIO / INTRODUCTION</p>
          <p className="home-intro__name">{profile.fullName}</p>
          <h1 id="home-title">
            {profile.alias}<span>.</span>
          </h1>
          <p className="home-intro__role">{profile.role.toUpperCase()}</p>
          <p className="home-intro__description">{professionalSummary}</p>
        </div>
        <nav className="home-intro__links" aria-label="Explore portfolio">
          <Link className="home-intro__link home-intro__link--primary" href="/works">
            EXPLORE WORKS <span aria-hidden="true">↗</span>
          </Link>
          <Link className="home-intro__link" href="/about">
            ABOUT
          </Link>
        </nav>
      </section>

      <section className="home-collection" aria-labelledby="home-collection-title">
        <Reveal as="div" className="home-collection__heading" delay={0.04}>
          <div>
            <p className="eyebrow">SELECTED WORKS / 06 COLLECTIONS</p>
            <h2 id="home-collection-title">A look inside my work</h2>
          </div>
          <Link className="home-collection__all" href="/works">
            VIEW ALL WORKS <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <div className="home-collection__track" aria-label="Featured project and art collections">
          {homePreviews.map((item, index) => (
            <Link className="home-collection__item" href={item.href} key={item.id}>
              <div className="home-collection__image-frame">
                <RevealFrame className="home-collection__image-reveal" delay={Math.min(index * 0.04, 0.2)}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    sizes="(max-width: 700px) 76vw, (max-width: 1100px) 42vw, 25vw"
                  />
                </RevealFrame>
                <span className="home-collection__index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <span className="home-collection__category">{item.category}</span>
              <span className="home-collection__title">{item.title}</span>
              <span className="home-collection__open">OPEN COLLECTION ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
