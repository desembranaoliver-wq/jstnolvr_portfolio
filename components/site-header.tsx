import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="workspace-titlebar">
      <Link href="/" className="workspace-titlebar__logo-link" aria-label="JSTN home">
        <Image
          className="workspace-titlebar__logo"
          src="https://raw.githubusercontent.com/desembranaoliver-wq/art-portfolio/refs/heads/main/olvrlogowhite.png"
          alt="JSTN OLVR"
          width={280}
          height={80}
          priority
          sizes="160px"
        />
      </Link>
      <span className="workspace-titlebar__title">JSTN</span>
      <span className="workspace-titlebar__state">
        <span className="workspace-titlebar__pulse" /> PERSONAL WORKSPACE
      </span>
    </header>
  );
}
