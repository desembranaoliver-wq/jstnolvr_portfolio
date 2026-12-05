import type { ProjectSection } from "@/lib/content";

const pad = (value: number) => String(value).padStart(2, "0");

/** Displays project information as a CSS rule, keeping content inside its detail box. */
export function ProjectCodeBox({ section }: { section: ProjectSection }) {
  const selector = `project-${section.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

  return (
    <div className="project-codebox" role="group" aria-label={`${section.title} CSS-style details`}>
      <div className="source-line">
        <span className="ln" aria-hidden="true">{pad(1)}</span>
        <span className="tok-pn">.</span>
        <span className="tok-fn">{selector}</span>
        <span className="tok-pn"> {"{"}</span>
      </div>
      {section.declarations.map((declaration, index) => (
        <div className="source-line project-codebox__declaration" key={`${declaration.property}-${index}`}>
          <span className="ln" aria-hidden="true">{pad(index + 2)}</span>
          <span className="tok-pn">--</span>
          <span className="tok-attr">{declaration.property}</span>
          <span className="tok-pn">: </span>
          <span className="tok-str">&quot;{declaration.value}&quot;</span>
          <span className="tok-pn">;</span>
        </div>
      ))}
      <div className="source-line">
        <span className="ln" aria-hidden="true">{pad(section.declarations.length + 2)}</span>
        <span className="tok-pn">{"}"}</span>
      </div>
    </div>
  );
}
