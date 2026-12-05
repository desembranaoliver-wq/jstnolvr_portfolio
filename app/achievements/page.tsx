import type { Metadata } from "next";
import { Tok } from "@/components/code";
import { Source, SourceBlank, SourceComment, SourceConst, SourceStatement } from "@/components/source";
import { achievementCategories, achievementEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description: "Achievements and creative competition participation.",
};

export default function AchievementsPage() {
  return (
    <>
      <h1 className="sr-only">Achievements</h1>
      <Source label="more/achievements.html">
        <SourceStatement>
          <Tok kind="str">&apos;use strict&apos;</Tok>
          <Tok kind="pn">;</Tok>
        </SourceStatement>
        <SourceBlank />
        <SourceComment>more/achievements.html — recognition and participation</SourceComment>
        <SourceBlank />
        <SourceConst
          name="verifiedAwardsAndCertificates"
          value={achievementEntries.map((entry) =>
            [entry.title, entry.issuer, entry.date, entry.context, entry.discipline]
              .filter(Boolean)
              .join(" · "),
          )}
        />
        <SourceBlank />
        <SourceConst
          name="competitionParticipation"
          value={[
            "Participated in multiple department and college traditional poster-making competitions.",
            "Participated in multiple department and college digital poster-making competitions.",
          ]}
        />
        <SourceBlank />
        <SourceConst
          name="creativeContributions"
          value={[
            "Designed logos and posters for department events.",
            "Designed department organization shirts and the department uniform.",
          ]}
        />
        <SourceBlank />
        <SourceConst name="achievementCategories" value={achievementCategories} />
        <SourceBlank />
        <SourceComment>No awards, placements, or certifications are claimed without verified details.</SourceComment>
      </Source>
    </>
  );
}
