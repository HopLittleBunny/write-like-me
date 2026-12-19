import type { Metadata } from "next";

export const base = (process.env.NEXT_PUBLIC_SITE_URL ??
  "https://hoplittlebunny.github.io/write-like-me").replace(/\/$/, "");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = base + path;
  const images = [base + "/og-write-like-me.png"];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const author = { "@type": "Person", name: "Amit Sharma", url: "https://github.com/HopLittleBunny" };
export const repository = author.url + "/write-like-me";
