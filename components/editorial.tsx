import type { ReactNode } from "react";

export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Small comment-style label used above sections and inside cards. */
export function Kicker({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cx("eyebrow inline-flex items-center gap-2", className)}>
      <span aria-hidden className="tok-pn">
        {"//"}
      </span>
      {index ? <span className="text-paper/60">{index}</span> : null}
      <span>{children}</span>
    </span>
  );
}

export function SectionHeader({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div className="flex items-start gap-3 sm:gap-4">
        <span aria-hidden className="ln ln--inline">
          {index}
        </span>
        <div>
          <p className="font-mono text-[0.625rem] leading-none text-muted/70">
            <span className="tok-pn">{"/* "}</span>
            <span className="tok-com">{slugify(title)}</span>
            <span className="tok-pn">{" */"}</span>
          </p>
          <h2 className="mt-2 font-display text-lg leading-tight tracking-tight sm:text-xl lg:text-2xl">
            {title}
          </h2>
        </div>
      </div>
      {aside ? <div className="eyebrow">{aside}</div> : null}
    </div>
  );
}

/**
 * An intentionally empty content area, drawn as a commented-out region. The
 * label names the exact item still required from the owner — no placeholder
 * copy, no invented content.
 */
export function Slot({
  label,
  hint = "Awaiting content",
  className,
  ratio,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  ratio?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "slot frame-crop flex flex-col justify-between gap-6 p-4",
        ratio,
        className,
      )}
    >
      <span className="slot-label">
        <span aria-hidden className="tok-pn">
          {"// "}
        </span>
        {label}
      </span>
      {children}
      <span className="annotation">{`/* ${hint} */`}</span>
    </div>
  );
}

/** Skeleton code lines standing in for owner-written copy. */
export function TextSpecimen({
  lines = 3,
  widths = ["100%", "96%", "72%"],
  className,
}: {
  lines?: number;
  widths?: string[];
  className?: string;
}) {
  return (
    <div aria-hidden className={cx("flex flex-col gap-2.5", className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <span
          key={index}
          className="specimen-bar"
          style={{ width: widths[index % widths.length] }}
        />
      ))}
    </div>
  );
}

export function PageHeader({
  index,
  title,
  lede,
  meta,
  file,
}: {
  index: string;
  title: string;
  lede?: string;
  meta?: string[];
  file?: string;
}) {
  const filename =
    file ?? `${title.toLowerCase()}.${title.toLowerCase() === "resume" ? "pdf" : "html"}`;

  return (
    <header className="border-b border-line pb-7 pt-6 lg:pb-10 lg:pt-8">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[0.625rem] text-muted">
        <span>src</span>
        <span aria-hidden className="tok-pn">
          /
        </span>
        <span className="text-paper">{filename}</span>
        <span aria-hidden className="tok-pn">
          {`  :${index}`}
        </span>
        {meta?.length ? (
          <div className="ml-auto hidden items-center gap-5 sm:flex">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ) : null}
      </div>
      <h1 className="display-xl mt-6 break-words">{title}</h1>
      {lede ? (
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">{lede}</p>
      ) : null}
    </header>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cx("shell py-10 lg:py-14", className)}>
      {children}
    </section>
  );
}

export function Divider() {
  return (
    <div className="shell" aria-hidden>
      <div className="hairline" />
    </div>
  );
}
