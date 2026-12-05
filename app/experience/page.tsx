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
import { experienceCategories, experienceEntries, profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description: "Professional, academic, leadership, and freelance experience.",
};

export default function ExperiencePage() {
  return (
    <>
      <h1 className="sr-only">Experience</h1>
      <SourcePanels>
        <Source label="more/experience.html — experience">
          <SourceStatement>
            <Tok kind="str">&apos;use strict&apos;</Tok>
            <Tok kind="pn">;</Tok>
          </SourceStatement>
          <SourceBlank />
          <SourceComment>more/experience.html — {experienceEntries.length} verified entries</SourceComment>
          <SourceBlank />
          <SourceConst
            name="experience"
            value={experienceEntries.map((entry) => ({
              role: entry.role,
              organization: entry.organization,
              period: entry.period,
              type: entry.type,
              responsibilities: entry.responsibilities,
              outcomes: entry.outcomes,
              skills: entry.skills,
              link: entry.link
                ? link("Instagram — @mioniarchive", entry.link)
                : undefined,
            }))}
          />
        </Source>

        <Source label="more/experience.html — links and categories">
          <SourceComment>Social link for freelance illustration and commission enquiries</SourceComment>
          <SourceBlank />
          <SourceConst
            name="creativePortfolio"
            value={link("Instagram · @mioniarchive", profile.instagram)}
          />
          <SourceBlank />
          <SourceConst name="categories" value={experienceCategories} />
          <SourceBlank />
          <SourceComment>Interested In</SourceComment>
          <SourceBlank />
          <SourceConst
            name="interestedIn"
            value={[
              "Junior Front-End Developer",
              "Junior Web Developer",
              "Front-End / UI Developer",
              "Junior Web Application Developer",
              "UI/UX Designer",
              "UI Designer",
              "Web Designer",
              "Junior Full-Stack Developer",
              "Graphic Designer",
              "Digital Illustrator / Commission Artist",
            ]}
          />
        </Source>
      </SourcePanels>
    </>
  );
}
