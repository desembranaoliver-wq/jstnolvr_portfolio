import Link from "next/link";
import { Tok } from "@/components/code";
import {
  Source,
  SourceBlank,
  SourceComment,
  SourceStatement,
} from "@/components/source";

export default function NotFound() {
  return (
    <>
      <h1 className="sr-only">Page not found</h1>
      <Source label="Error output">
        <SourceStatement>
          <Tok kind="kw">throw</Tok>
          <Tok kind="pn"> </Tok>
          <Tok kind="kw">new</Tok>
          <Tok kind="pn"> </Tok>
          <Tok kind="fn">Error</Tok>
          <Tok kind="pn">(</Tok>
          <Tok kind="str">&quot;ENOENT: page not found&quot;</Tok>
          <Tok kind="pn">);</Tok>
        </SourceStatement>
        <SourceBlank />
        <SourceComment>
          the route does not exist, or the project is unpublished
        </SourceComment>
        <SourceBlank />
        <SourceStatement>
          <Tok kind="com">{"// "}</Tok>
          <Link className="src-link tok-str" href="/">
            &apos;back to home.js&apos;
          </Link>
          <Tok kind="pn">;</Tok>
        </SourceStatement>
      </Source>
    </>
  );
}
