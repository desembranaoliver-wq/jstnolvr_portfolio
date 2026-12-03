import { Braces, Palette, Sparkles } from "lucide-react";

export function StatusBar() {
  return (
    <div className="statusbar" aria-label="Portfolio status strip">
      <span className="statusbar__brand">JSTN</span>
      <span className="statusbar__item"><Braces aria-hidden className="size-3" /> DEVELOPMENT</span>
      <span className="statusbar__item"><Palette aria-hidden className="size-3" /> DESIGN</span>
      <span className="statusbar__item"><Sparkles aria-hidden className="size-3" /> ART</span>
      <span className="statusbar__right">PERSONAL PORTFOLIO · 2026</span>
    </div>
  );
}
