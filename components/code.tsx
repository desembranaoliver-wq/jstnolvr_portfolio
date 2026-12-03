import type { ReactNode } from "react";
import { cx } from "./editorial";

export type TokenKind =
  | "kw"
  | "str"
  | "com"
  | "fn"
  | "attr"
  | "num"
  | "pn"
  | "var"
  | "plain";

export function Tok({
  kind = "plain",
  children,
}: {
  kind?: TokenKind;
  children: ReactNode;
}) {
  return <span className={`tok-${kind}`}>{children}</span>;
}

export function CodeLine({
  n,
  children,
  className,
}: {
  n: number | string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("code-line", className)}>
      <span aria-hidden className="ln">
        {n}
      </span>
      <span className="code-body">{children}</span>
    </div>
  );
}

export function CodeBlock({
  lines,
  start = 1,
  label,
  className,
}: {
  lines: ReactNode[];
  start?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cx("code-block", className)} role="group" aria-label={label}>
      {lines.map((line, index) => (
        <CodeLine key={index} n={start + index}>
          {line}
        </CodeLine>
      ))}
    </div>
  );
}

export function Annotation({
  children,
  tone = "note",
}: {
  children: ReactNode;
  tone?: "note" | "warn";
}) {
  return (
    <span className={cx("annotation", tone === "warn" && "annotation--warn")}>
      {tone === "warn" ? "⚠ " : ""}
      {children}
    </span>
  );
}
