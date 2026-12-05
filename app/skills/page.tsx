import type { Metadata } from "next";
import { Tok } from "@/components/code";
import { Source, SourceBlank, SourceComment, SourceConst, SourceStatement } from "@/components/source";
import { skillGroups, skillProficiency } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description: "Technical and creative skills.",
};

const skills = Object.fromEntries(
  skillGroups.map((group) => [
    group.title,
    Object.fromEntries(
      group.categories.map((category) => [category.title, category.items.join(" · ")]),
    ),
  ]),
);

export default function SkillsPage() {
  return (
    <>
      <h1 className="sr-only">Skills</h1>
      <Source label="src/skills.js">
        <SourceStatement>
          <Tok kind="str">&apos;use strict&apos;</Tok>
          <Tok kind="pn">;</Tok>
        </SourceStatement>
        <SourceBlank />
        <SourceComment>src/skills.js — technical and creative skills</SourceComment>
        <SourceBlank />
        <SourceConst name="proficiency" value={skillProficiency} />
        <SourceBlank />
        <SourceConst name="skills" value={skills} />
        <SourceBlank />
        <SourceComment>Frameworks and tools include independent study and academic coursework where noted.</SourceComment>
      </Source>
    </>
  );
}
