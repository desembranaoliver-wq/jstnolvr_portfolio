import type { Metadata } from "next";
import { Tok } from "@/components/code";
import { Source, SourceBlank, SourceComment, SourceConst, SourceStatement, link } from "@/components/source";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "JSTN",
  description: "Contact details and professional links.",
};

const channels = [
  { label: "Email", value: link(profile.email, `mailto:${profile.email}`, false), context: "Professional and project enquiries" },
  { label: "Phone", value: link("0994 649 6226", "tel:+639946496226", false), context: "Contact number" },
  { label: "LinkedIn", value: link("justin-oliver-desembrana", profile.linkedin), context: "Professional profile" },
  { label: "GitHub", value: link("desembranaoliver-wq", profile.github), context: "Code and development work" },
  { label: "Instagram", value: link("@mioniarchive", profile.instagram), context: "Digital art and commission enquiries" },
  { label: "Services and availability", value: link("oldbussinesspage.vercel.app", profile.services), context: "Freelance and commissions" },
];

export default function ContactPage() {
  return (
    <>
      <h1 className="sr-only">Contact — {profile.fullName}</h1>
      <Source label="more/contact.html">
        <SourceStatement>
          <Tok kind="str">&apos;use strict&apos;</Tok>
          <Tok kind="pn">;</Tok>
        </SourceStatement>
        <SourceBlank />
        <SourceComment>more/contact.html — contact information</SourceComment>
        <SourceBlank />
        <SourceConst
          name="contact"
          value={{
            name: profile.fullName,
            location: profile.location,
            email: profile.email,
            availability: "Open to front-end development, web application, UI/UX, and creative project enquiries.",
          }}
        />
        <SourceBlank />
        <SourceConst name="channels" value={channels} />
        <SourceBlank />
        <SourceConst name="inquiryForm" value="No inquiry form is configured; please use one of the contact channels above." />
        <SourceBlank />
        <SourceComment>Choose the channel that best matches your enquiry.</SourceComment>
      </Source>
    </>
  );
}
