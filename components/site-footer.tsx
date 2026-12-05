import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-panel xl:pr-11">
      <div className="term-head">
        <span>Terminal</span>
        <span className="term-tab">bash</span>
        <span className="ml-auto hidden sm:inline">portfolio — zsh</span>
      </div>

      <div className="shell grid gap-10 py-10 lg:grid-cols-2 lg:py-12">
        <div>
          <p className="code-prompt">$ whoami</p>
          <Link href="/" className="mt-3 inline-flex items-center gap-3">
            <span aria-hidden className="size-2 bg-pink" />
            <span className="font-display text-xl leading-none">
              {profile.headline}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
            A unified record of development work, design practice and original
            artwork.
          </p>

          <p className="code-prompt mt-8">$ contact</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-flex font-mono text-xs text-paper/85 transition-colors hover:text-pink"
          >
            {profile.email}
          </a>
          <Link href="/contact" className="btn-ghost mt-4 flex w-fit">
            open contact.js
            <ArrowUpRight aria-hidden className="size-3.5" />
          </Link>
        </div>

        <div>
          <p className="code-prompt">$ cat resume.pdf</p>
          <Link
            href="/resume"
            className="mt-4 flex items-center justify-between gap-4 border border-line px-4 py-3 font-mono text-[0.625rem] text-muted transition-colors hover:border-pink hover:text-pink"
          >
            resume.pdf
            <span>pending</span>
          </Link>
          <p className="annotation mt-3">{`/* resume PDF not yet uploaded */`}</p>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-muted">
            {profile.location} · available for systems, project and commission
            work.
          </p>
          <p className="mt-6 font-mono text-[0.625rem] text-muted/60">
            {`// every page is listed in the file panel`}
          </p>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-line py-4 font-mono text-[0.625rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} — all work and artwork owned by the site owner</span>
        <span className="flex items-center gap-2">
          built with next.js · typescript · motion
          <span aria-hidden className="caret" />
        </span>
      </div>
    </footer>
  );
}
