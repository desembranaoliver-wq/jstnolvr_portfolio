export function SiteHeader() {
  return (
    <header className="workspace-titlebar">
      <span className="window-controls">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://raw.githubusercontent.com/desembranaoliver-wq/art-portfolio/refs/heads/main/olvrlogowhite.png"
          alt="OLVR logo"
          className="h-6 w-auto object-contain"
        />
      </span>
      <span className="workspace-titlebar__title">JSTN</span>
      <span className="workspace-titlebar__state">
        <span className="workspace-titlebar__pulse" /> PERSONAL WORKSPACE
      </span>
    </header>
  );
}
