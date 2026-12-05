import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "./editorial";

/**
 * Renders the portfolio body as a source file: real data serialized to
 * syntax-highlighted lines, the way an editor would show it. Nothing here
 * invents values — `null` slots carry an honest comment.
 */

type Primitive = string | number | boolean | null;

export type SourceLink = { label: string; href: string; external?: boolean };
export type SourceNote = { note: string; value: SourceValue };
export type SourceValue =
  | Primitive
  | SourceLink
  | SourceNote
  | SourceValue[]
  | { [key: string]: SourceValue }
  | undefined;

export function link(label: string, href: string, external = true): SourceLink {
  return { label, href, external };
}

export function note(value: SourceValue, text: string): SourceNote {
  return { note: text, value };
}

function isLink(value: SourceValue): value is SourceLink {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "href" in value &&
    "label" in value
  );
}

function isNote(value: SourceValue): value is SourceNote {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "note" in value &&
    "value" in value
  );
}

function quote(text: string) {
  return `'${text.replace(/'/g, "\\'")}'`;
}

function formatKey(key: string) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : quote(key);
}

function LinkToken({ value }: { value: SourceLink }) {
  const external = value.external ?? value.href.startsWith("http");
  const className = "src-link tok-str";
  const label = (
    <>
      <span className="tok-pn">&apos;</span>
      {value.label}
      <span className="tok-pn">&apos;</span>
    </>
  );

  if (value.href.startsWith("/")) {
    return (
      <Link href={value.href} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <a
      href={value.href}
      className={className}
      {...(external && /^https?:/i.test(value.href)
        ? { target: "_blank", rel: "noreferrer noopener" }
        : {})}
    >
      {label}
    </a>
  );
}

function primitiveNode(value: Primitive, key: string): ReactNode {
  if (value === null) {
    return (
      <span key={key} className="tok-kw">
        null
      </span>
    );
  }
  if (typeof value === "string") {
    return (
      <span key={key} className="tok-str">
        {quote(value)}
      </span>
    );
  }
  if (typeof value === "number") {
    return (
      <span key={key} className="tok-num">
        {value}
      </span>
    );
  }
  return (
    <span key={key} className="tok-kw">
      {String(value)}
    </span>
  );
}

/** Short arrays of scalars read better on one line, like the reference. */
function inlineArray(value: SourceValue[]): ReactNode[] | null {
  if (!value.length) return null;
  let length = 4;
  for (const item of value) {
    if (isNote(item) || Array.isArray(item) || (item && typeof item === "object" && !isLink(item))) {
      return null;
    }
    length += isLink(item) ? item.label.length + 2 : String(item ?? "null").length + 4;
    if (length > 64) return null;
  }

  return value.flatMap((item, index) => {
    const nodes: ReactNode[] = [];
    if (index > 0) {
      nodes.push(
        <span key={`sep-${index}`} className="tok-pn">
          {", "}
        </span>,
      );
    }
    if (isLink(item)) {
      nodes.push(<LinkToken key={`link-${index}`} value={item} />);
    } else {
      nodes.push(primitiveNode(item as Primitive, `prim-${index}`));
    }
    return nodes;
  });
}

type SrcLine = { indent: number; nodes: ReactNode[] };

const INDENT = 1.5;

function indentNode(indent: number, nodes: ReactNode[]): ReactNode[] {
  return [
    <span key="indent" className="tok-pn">
      {" ".repeat(indent * 2)}
    </span>,
    ...nodes,
  ];
}

function render(value: SourceValue, indent: number, terminator = ""): SrcLine[] {
  const term = terminator ? (
    <span key="term" className="tok-pn">
      {terminator}
    </span>
  ) : null;

  if (isNote(value)) {
    const lines = render(value.value, indent, terminator);
    const last = lines[lines.length - 1];
    last.nodes = [
      ...last.nodes,
      <span key="note" className="tok-com">
        {` // ${value.note}`}
      </span>,
    ];
    return lines;
  }

  if (isLink(value)) {
    return [
      {
        indent,
        nodes: [<LinkToken key="link" value={value} />, term],
      },
    ];
  }

  if (value === null || value === undefined) {
    return [{ indent, nodes: [primitiveNode(null, "null"), term] }];
  }

  if (typeof value !== "object") {
    return [{ indent, nodes: [primitiveNode(value, "prim"), term] }];
  }

  if (Array.isArray(value)) {
    const inline = inlineArray(value);
    if (inline) {
      return [
        {
          indent,
          nodes: [
            <span key="open" className="tok-pn">
              [
            </span>,
            ...inline,
            <span key="close" className="tok-pn">
              ]
            </span>,
            term,
          ],
        },
      ];
    }

    const lines: SrcLine[] = [
      {
        indent,
        nodes: [
          <span key="open" className="tok-pn">
            [
          </span>,
        ],
      },
    ];
    value.forEach((item) => {
      lines.push(...render(item, indent + 1, ","));
    });
    lines.push({
      indent,
      nodes: [
        <span key="close" className="tok-pn">
          ]
        </span>,
        term,
      ],
    });
    return lines;
  }

  const entries = Object.entries(value).filter(([, item]) => item !== undefined);
  if (!entries.length) {
    return [
      {
        indent,
        nodes: [
          <span key="empty" className="tok-pn">
            {"{}"}
          </span>,
          term,
        ],
      },
    ];
  }

  const lines: SrcLine[] = [
    {
      indent,
      nodes: [
        <span key="open" className="tok-pn">
          {"{"}
        </span>,
      ],
    },
  ];
  entries.forEach(([key, item]) => {
    const child = render(item as SourceValue, indent + 1, ",");
    child[0] = {
      indent: child[0].indent,
      nodes: [
        <span key={`key-${key}`} className="tok-attr">
          {formatKey(key)}
        </span>,
        <span key={`colon-${key}`} className="tok-pn">
          {": "}
        </span>,
        ...child[0].nodes,
      ],
    };
    lines.push(...child);
  });
  lines.push({
    indent,
    nodes: [
      <span key="close" className="tok-pn">
        {"}"}
      </span>,
      term,
    ],
  });
  return lines;
}

function SourceLines({ lines }: { lines: SrcLine[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <div
          key={index}
          className="source-line"
          style={{ paddingLeft: `${line.indent * INDENT}rem` }}
        >
          {indentNode(0, line.nodes)}
        </div>
      ))}
    </>
  );
}

export function Source({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cx("source", className)} role="region" aria-label={label}>
      {children}
    </div>
  );
}

export function SourcePanels({ children }: { children: ReactNode }) {
  return <div className="source-panels">{children}</div>;
}

export function SourceConst({
  name,
  value,
  keyword = "const",
}: {
  name: string;
  value: SourceValue;
  keyword?: string;
}) {
  const lines = render(value, 0, ";");
  lines[0] = {
    indent: 0,
    nodes: [
      <span key="kw" className="tok-kw">
        {keyword}
      </span>,
      <span key="sp" className="tok-pn">
        {" "}
      </span>,
      <span key="name" className="tok-attr">
        {name}
      </span>,
      <span key="eq" className="tok-pn">
        {" = "}
      </span>,
      ...lines[0].nodes,
    ],
  };
  return <SourceLines lines={lines} />;
}

export function SourceStatement({ children }: { children: ReactNode }) {
  return <div className="source-line">{children}</div>;
}

export function SourceComment({
  children,
  indent = 0,
}: {
  children: ReactNode;
  indent?: number;
}) {
  return (
    <div
      className="source-line source-comment"
      style={{ paddingLeft: `${indent * INDENT}rem` }}
    >
      <span className="tok-com">{"// "}</span>
      {children}
    </div>
  );
}

export function SourceBlank() {
  return <div className="source-blank" aria-hidden />;
}

/** A bare source line, for markup files that are not serialised values. */
export function SourceLine({
  children,
  indent = 0,
  className,
}: {
  children: ReactNode;
  indent?: number;
  className?: string;
}) {
  return (
    <div
      className={cx("source-line", className)}
      style={{ paddingLeft: `${indent * INDENT}rem` }}
    >
      {children}
    </div>
  );
}
