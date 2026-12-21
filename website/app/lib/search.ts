import type { Metadata } from "next";

export const base = (process.env.NEXT_PUBLIC_SITE_URL ??
  "https://hoplittlebunny.github.io/write-like-me").replace(/\/$/, "");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = base + path;
  const guide = path === "/write-in-my-voice/" || path === "/compare-writing-tools/";
  const images = [{
    url: base + (guide ? "/writing-example.jpg" : "/writing-in-your-voice.jpg"),
    width: 1200, height: 630,
    alt: guide ? "A draft confuses an employee’s resignation with the writer’s own experience" : "Write Like Me turns a rough idea about a pay rise into a LinkedIn opening",
  }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images, type: guide ? "article" : "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const author = { "@type": "Person", name: "Amit Sharma", url: "https://github.com/HopLittleBunny" };
export const repository = author.url + "/write-like-me";
