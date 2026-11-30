export function SiteHeader() {
  return (
    <header className="workspace-titlebar">
      <span aria-hidden className="window-controls">
        <span className="window-dot window-dot--red" />
        <span className="window-dot window-dot--amber" />
        <span className="window-dot window-dot--green" />
      </span>
      <span className="workspace-titlebar__title">JSTN</span>
      <span className="workspace-titlebar__state">
        <span className="workspace-titlebar__pulse" /> PERSONAL WORKSPACE
      </span>
    </header>
  );
}
