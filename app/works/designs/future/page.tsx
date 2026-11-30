import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "JSTN" };

export default function FutureDesignPage() {
  return (
    <section className="future-file-page">
      <p className="eyebrow">WORKS / UI/UX DESIGNS</p>
      <h1>Future Design</h1>
      <p className="future-file-page__description">A collection for upcoming interface concepts, product explorations, and design studies.</p>
      <div className="future-file-page__status">
        <span className="future-file-page__status-dot" /> COMING SOON
      </div>
      <Link href="/works" className="future-file-page__link">BACK TO WORKS <ArrowUpRight aria-hidden className="size-4" /></Link>
    </section>
  );
}
