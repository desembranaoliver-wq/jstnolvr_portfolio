import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "JSTN" };

export default function FutureProjectsPage() {
  return (
    <section className="future-file-page">
      <p className="eyebrow">WORKS / SYSTEM PROJECTS DEVELOPMENT</p>
      <h1>Future Projects</h1>
      <p className="future-file-page__description">A space reserved for upcoming software, systems, and development work.</p>
      <div className="future-file-page__status">
        <span className="future-file-page__status-dot" /> IN DEVELOPMENT
      </div>
      <Link href="/works" className="future-file-page__link">BACK TO WORKS <ArrowUpRight aria-hidden className="size-4" /></Link>
    </section>
  );
}
