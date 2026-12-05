import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { profile, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description:
    "Welcome to JSTN's portfolio: front-end development, interface design, graphic design, and digital art.",
};

export default function WelcomePage() {
  const projectCount = projects.length;
  const imageCount = projects.reduce(
    (total, project) => total + (project.media?.length ?? 0),
    0,
  );

  return (
    <section className="welcome-screen" aria-labelledby="welcome-title">
      <div className="welcome-screen__topline">
        <span>JSTN / PERSONAL PORTFOLIO</span>
        <span>CANDELARIA, QUEZON · PHILIPPINES</span>
      </div>

      <div className="welcome-screen__artwork" aria-label="JSTN portrait">
        <Image
          src="https://raw.githubusercontent.com/desembranaoliver-wq/art-portfolio/refs/heads/main/portimageclear.png"
          alt="Portrait artwork representing JSTN"
          fill
          priority
          sizes="(max-width: 700px) 78vw, 48vw"
          className="welcome-screen__portrait"
        />
        <Image
          src="https://raw.githubusercontent.com/desembranaoliver-wq/art-portfolio/refs/heads/main/olvrlogowhite.png"
          alt="OLVR logo"
          width={220}
          height={90}
          className="welcome-screen__portrait-logo"
        />
      </div>

      <div className="welcome-screen__hero">
        <p className="welcome-screen__eyebrow">WELCOME TO JSTN'S PORTFOLIO</p>
        <h1 id="welcome-title">
          JSTN<br />
          <em>OLVR.</em>
        </h1>
        <p className="welcome-screen__headline">{profile.role}</p>
        <p className="welcome-screen__description">
          A personal workspace for front-end development, UI/UX and web design,
          graphic design, digital illustration, and selected creative projects.
        </p>
      </div>

      <div className="welcome-screen__bottom">
        <div className="welcome-screen__hint">
          <span className="welcome-screen__hint-number">01</span>
          <span>EXPLORE THE WORKSPACE</span>
        </div>
        <span className="welcome-screen__project-count">
          {String(projectCount).padStart(2, "0")} PROJECTS / {String(imageCount).padStart(2, "0")} IMAGES
        </span>
        <Link className="welcome-screen__link" href="/home">
          ENTER PORTFOLIO <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="welcome-screen__ornament" aria-hidden="true">
        <span className="welcome-screen__ornament-label">JSTN OLVR / 2026</span>
        <span className="welcome-screen__ornament-line" />
      </div>
    </section>
  );
}
