import type { Metadata } from "next";
import { Tok } from "@/components/code";
import {
  Source,
  SourceBlank,
  SourceComment,
  SourceConst,
  SourceStatement,
  note,
} from "@/components/source";
import { educationEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description:
    "Institution, program, specialization and academic recognition.",
};

export default function EducationPage() {
  return (
    <>
      <h1 className="sr-only">Education</h1>
      <Source label="src/education.js source">
        <SourceStatement>
          <Tok kind="str">&apos;use strict&apos;</Tok>
          <Tok kind="pn">;</Tok>
        </SourceStatement>
        <SourceBlank />
        <SourceComment>src/education.js</SourceComment>
        <SourceBlank />

        <SourceConst
          name="education"
          value={educationEntries.map((entry) => ({
            institution: entry.institution,
            program: entry.program,
            period: entry.period,
            graduation: entry.graduation,
            specialization: entry.specialization ?? note(null, "not supplied"),
            recognition: entry.recognition ?? note(null, "not supplied"),
            coursework: entry.coursework ?? note([], "not supplied"),
            projects: entry.projects,
          }))}
        />
        <SourceBlank />
        <SourceComment>
          fields without verified data stay null rather than invented
        </SourceComment>
      </Source>
    </>
  );
}
