import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

import { pageMetadata } from "../lib/search";

export const metadata = pageMetadata("/privacy/", "Writing samples and privacy | Write Like Me", "See what happens to your samples, portable pattern and optional feedback when you use Write Like Me.");

export default function Privacy() {
  const blocks = readFileSync(resolve(process.cwd(), "../PRIVACY.md"), "utf8")
    .trim().replaceAll("`", "").split(/\n\n+/);
  return (
    <>
      <SiteHeader />
      <main className="shell" style={{ maxWidth: 800, paddingBlock: 56, overflowWrap: "anywhere", lineHeight: 1.6 }}>
        {blocks.map((block) => {
          if (block.startsWith("# ")) return <h1 key={block}>{block.slice(2)}</h1>;
          if (block.startsWith("## ")) return <h2 key={block} style={{ marginTop: 28 }}>{block.slice(3)}</h2>;
          if (block.startsWith("- ")) return <ul key={block} style={{ paddingLeft: 24 }}>{block.split("\n").map(line => <li key={line}>{line.slice(2)}</li>)}</ul>;
          return <p key={block} style={{ marginTop: 12 }}>{block}</p>;
        })}
      </main>
      <SiteFooter />
    </>
  );
}
