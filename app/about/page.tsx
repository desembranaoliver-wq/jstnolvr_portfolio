import type { Metadata } from "next";
import { Tok } from "@/components/code";
import {
  Source,
  SourceBlank,
  SourceComment,
  SourceConst,
  SourcePanels,
  SourceStatement,
  link,
} from "@/components/source";
import { educationEntries, profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description: "About Justin Oliver Desembrana — Junior Front-End Developer and UI/UX & Web Designer.",
};

const education = educationEntries[0];
const professionalSummary =
  "Computer Science student with experience in front-end development, web design, UI/UX design, and collaborative full-stack academic projects. Builds web interfaces and interactive components using HTML, CSS, and JavaScript, with independent study in React, React Native, and Tailwind CSS. Interested in front-end and web application development, interface design, and user-centered digital experiences.";

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About — {profile.fullName}</h1>
      <SourcePanels>
        <Source label="src/about.js — profile">
          <SourceStatement>
            <Tok kind="str">&apos;use strict&apos;</Tok>
            <Tok kind="pn">;</Tok>
          </SourceStatement>
          <SourceBlank />
          <SourceComment>src/about.js</SourceComment>
          <SourceBlank />

          <SourceConst
            name="profile"
            value={{
              name: profile.fullName,
              alias: profile.alias,
              role: profile.role,
              location: profile.location,
              email: link(profile.email, `mailto:${profile.email}`, false),
              summary: professionalSummary,
            }}
          />
          <SourceBlank />
          <SourceConst
            name="focus"
            value={[
              "Front-end and web application development",
              "UI/UX and user-centered interface design",
              "Collaborative full-stack academic projects",
              "Digital illustration and graphic design",
            ]}
          />
        </Source>

        <Source label="src/about.js — education and links">
          <SourceComment>Education</SourceComment>
          <SourceBlank />
          <SourceConst
            name="education"
            value={{
              institution: education?.institution,
              degree: education?.program,
              period: "2023–2027 (Expected)",
            }}
          />
          <SourceBlank />
          <SourceConst
            name="links"
            value={{
              github: link("desembranaoliver-wq", profile.github),
              linkedin: link("justin-oliver-desembrana", profile.linkedin),
              instagram: link("@mioniarchive", profile.instagram),
            }}
          />
        </Source>
      </SourcePanels>
    </>
  );
}
