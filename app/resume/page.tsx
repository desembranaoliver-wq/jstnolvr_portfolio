
import type { Metadata } from "next";
import { Source, SourceBlank, SourceLine } from "@/components/source";

export const metadata: Metadata = {
  title: "JSTN",
  description:
    "Resume of Justin Oliver Desembrana — Junior Front-End Developer and UI/UX & Web Designer.",
};

type Attr = readonly [string, string];

function Tag({
  name,
  attrs,
  closing = false,
}: {
  name: string;
  attrs?: Attr[];
  closing?: boolean;
}) {
  if (closing) {
    return (
      <>
        <span className="tok-pn">{"</"}</span>
        <span className="tok-kw">{name}</span>
        <span className="tok-pn">{">"}</span>
      </>
    );
  }

  return (
    <>
      <span className="tok-pn">{"<"}</span>
      <span className="tok-kw">{name}</span>
      {attrs?.map(([key, value]) => (
        <span key={key}>
          <span className="tok-pn"> </span>
          <span className="tok-attr">{key}</span>
          <span className="tok-pn">=</span>
          <span className="tok-str">{`"${value}"`}</span>
        </span>
      ))}
      <span className="tok-pn">{">"}</span>
    </>
  );
}

function External({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      className="src-link"
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
    >
      {children}
    </a>
  );
}

function ListItems({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, index) => (
        <SourceLine key={`${index}-${item}`} indent={5}>
          <Tag name="li" />
          {item}
          <Tag name="li" closing />
        </SourceLine>
      ))}
    </>
  );
}

export default function ResumePage() {
  return (
    <>
      <h1 className="sr-only">
        Resume — Justin Oliver Desembrana
      </h1>
      <Source label="more/resume.html source">
        <SourceLine>
          <Tag name="!doctype html" />
        </SourceLine>
        <SourceLine>
          <Tag name="html" attrs={[["lang", "en"]]} />
        </SourceLine>
        <SourceLine indent={1}>
          <Tag name="head" />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="meta" attrs={[["charset", "utf-8"]]} />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="title" />
          Resume — Justin Oliver Desembrana
          <Tag name="title" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag
            name="meta"
            attrs={[
              ["name", "role"],
              ["content", "Junior Front-End Developer | UI/UX & Web Designer"],
            ]}
          />
        </SourceLine>
        <SourceLine indent={1}>
          <Tag name="head" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={1}>
          <Tag name="body" attrs={[["class", "resume"]]} />
        </SourceLine>

        <SourceLine indent={2}>
          <Tag name="header" attrs={[["id", "identity"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h1" />
          JUSTIN OLIVER DESEMBRANA
          <Tag name="h1" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" attrs={[["class", "role"]]} />
          JUNIOR FRONT-END DEVELOPER | UI/UX &amp; WEB DESIGNER
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" attrs={[["class", "contact"]]} />
          Candelaria, Quezon, Philippines ·{" "}
          <External href="tel:+639946496226">0994 649 6226</External>
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="a" attrs={[["href", "mailto:desembranaoliver@gmail.com"]]} />
          desembranaoliver@gmail.com
          <Tag name="a" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="a" attrs={[["href", "https://www.linkedin.com/in/justin-oliver-desembrana-b26a90451"]]} />
          linkedin.com/in/justin-oliver-desembrana-b26a90451
          <Tag name="a" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="a" attrs={[["href", "https://github.com/desembranaoliver-wq"]]} />
          github.com/desembranaoliver-wq
          <Tag name="a" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="header" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "summary"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          PROFESSIONAL SUMMARY
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Computer Science student with experience in front-end development, web design, UI/UX design, and collaborative full-stack academic projects. Builds web interfaces and interactive components using HTML, CSS, and JavaScript, with independent study in React, React Native, and Tailwind CSS. Contributed to the research, planning, development, and integration of EUSPACE, a web-based academic community platform. Interested in front-end and web application development, interface design, and user-centered digital experiences.
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "skills"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          TECHNICAL SKILLS
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="ul" attrs={[["class", "plain"]]} />
        </SourceLine>
        <ListItems
          items={[
            "Programming & Web: HTML, CSS, JavaScript, Dart, SQL",
            "Front-End: Flutter, React, React Native, Tailwind CSS (independent study), Bootstrap (academic coursework)",
            "Back-End: Node.js, Express.js, Socket.IO",
            "Database: MySQL",
            "Design: Figma, Canva, ibis Paint; UI Design, Web Design, Graphic Design",
            "Deployment: Vercel, Render, Aiven",
            "Version Control: Git",
          ]}
        />
        <SourceLine indent={3}>
          <Tag name="ul" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "education"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          EDUCATION
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h3" />
          Manuel S. Enverga University Foundation – Candelaria, Quezon
          <Tag name="h3" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Bachelor of Science in Computer Science | 2023–2027 (Expected)
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "technical-project"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          TECHNICAL PROJECT
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h3" />
          EUSPACE: Forum Web-based Academic Hub with Content and Search Optimization for MSEUF-CI College Students and Alumni
          <Tag name="h3" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Capstone Project | Co-Researcher &amp; Full-Stack Developer | 2026
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Technologies: Flutter, Dart, Node.js, Express.js, MySQL, Socket.IO, Cloudinary, Git
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="ul" attrs={[["class", "plain"]]} />
        </SourceLine>
        <ListItems
          items={[
            "Collaborated on a web-based academic community platform for MSEUF-CI students and alumni, centralizing announcements, discussions, academic resources, and career opportunities.",
            "Contributed to conceptualization, planning, system design, theoretical framework development, research, and requirements analysis.",
            "Participated in frontend and backend development, feature implementation, system integration, testing, debugging, and technical documentation.",
            "Helped implement community interactions, alumni networking, mentorship, career opportunities, search, notifications, and content moderation.",
          ]}
        />
        <SourceLine indent={3}>
          <Tag name="ul" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Live Project:{" "}
          <External href="https://euspace.vercel.app">euspace.vercel.app</External>
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "relevant-experience"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          RELEVANT EXPERIENCE
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h3" />
          NSTP Project Leader &amp; Instructor | A.Y. 2023–2024
          <Tag name="h3" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Empowering the Next Generation: Navigating Computer Literacy with Fundamental and Microsoft Applications
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="ul" attrs={[["class", "plain"]]} />
        </SourceLine>
        <ListItems
          items={[
            "Led and coordinated a team delivering a five-week community education program, with one instructional session per week.",
            "Taught fundamental computer literacy and Microsoft applications; collaborated with the team to prepare lesson materials.",
          ]}
        />
        <SourceLine indent={3}>
          <Tag name="ul" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h3" />
          Publication Writer — The Envergan | A.Y. 2024–2025
          <Tag name="h3" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="ul" attrs={[["class", "plain"]]} />
        </SourceLine>
        <ListItems
          items={[
            "Wrote coverage for the school's Sportsfest as a contributor to The Envergan.",
            "Covered the Mobile Legends Tournament as part of the Sportsfest coverage.",
          ]}
        />
        <SourceLine indent={3}>
          <Tag name="ul" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>
        <SourceBlank />

        <SourceLine indent={2}>
          <Tag name="section" attrs={[["id", "leadership-creative"]]} />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="h2" />
          LEADERSHIP &amp; ADDITIONAL CREATIVE EXPERIENCE
          <Tag name="h2" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Department Representative – 4th Year | Computer Science Department, A.Y. 2026–2027
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Freelance Digital Artist: Created commissioned digital portraits for multiple clients.
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={3}>
          <Tag name="p" />
          Graphic Design Contributions: Designed departmental event logos and posters, organization shirts, and department uniform; participated in traditional and digital poster-making competitions.
          <Tag name="p" closing />
        </SourceLine>
        <SourceLine indent={2}>
          <Tag name="section" closing />
        </SourceLine>

        <SourceLine indent={1}>
          <Tag name="body" closing />
        </SourceLine>
        <SourceLine>
          <Tag name="html" closing />
        </SourceLine>
      </Source>
    </>
  );
}
