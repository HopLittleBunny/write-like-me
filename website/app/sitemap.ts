import type { MetadataRoute } from "next";
import { base } from "./lib/search";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base + "/", lastModified: "2026-12-22" },
    { url: base + "/write-in-my-voice/", lastModified: "2026-12-22" },
    { url: base + "/test/", lastModified: "2026-12-21" },
    { url: base + "/compare-writing-tools/", lastModified: "2026-12-22" },
    { url: base + "/privacy/" },
  ];
}
