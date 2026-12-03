import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Braces, FolderOpen } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "JSTN",
  description: "Welcome to JSTN's portfolio workspace.",
};

export default function WelcomePage() {
  return (
    <section className="welcome-screen" aria-labelledby="welcome-title">
      <div className="welcome-screen__topline">
        <span>PERSONAL WORKSPACE</span>
        <span className="welcome-screen__index">00 — START</span>
      </div>
      <div className="welcome-screen__artwork" aria-hidden="true">
        <Image
          className="welcome-screen__artwork-portrait"
          src="https://raw.githubusercontent.com/desembranaoliver-wq/euspace_images/refs/heads/main/0692c7bb-060e-4320-af65-a3372e6de1bf.png"
          alt=""
          width={768}
          height={1024}
          priority
          sizes="(max-width: 700px) 55vw, 38vw"
        />
      </div>
      <div className="welcome-screen__hero">
        <p className="welcome-screen__eyebrow">WELCOME TO</p>
        <h1 id="welcome-title">JSTN</h1>
        <p className="welcome-screen__headline">{siteConfig.headline}</p>
        <p className="welcome-screen__description">A collection of software, design explorations, and visual work — organized in one workspace.</p>
      </div>
      <div className="welcome-screen__bottom">
        <div className="welcome-screen__hint">
          <FolderOpen aria-hidden className="size-4" />
          <span>SELECT A FILE FROM THE EXPLORER TO BEGIN</span>
        </div>
        <Link href="/home" className="welcome-screen__link">
          OPEN HOME FILE <ArrowUpRight aria-hidden className="size-4" />
        </Link>
      </div>
      <div className="welcome-screen__ornament" aria-hidden="true">
        <span className="welcome-screen__ornament-line" />
        <Braces className="size-7" strokeWidth={1} />
        <span className="welcome-screen__ornament-label">DEV / DESIGN / ART</span>
      </div>
    </section>
  );
}
