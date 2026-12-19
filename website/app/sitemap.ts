import type { MetadataRoute } from "next";
import { base } from "./lib/search";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/write-in-my-voice/", "/test/", "/privacy/"].map(path => ({ url: base + path }));
}
