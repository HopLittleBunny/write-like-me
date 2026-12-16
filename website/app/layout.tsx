import type { Metadata } from "next";
import { HashAnchorRestorer } from "./components/HashAnchorRestorer";
import { withBasePath } from "./lib/paths";
import "./globals.css";

const publicSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://hoplittlebunny.github.io/write-like-me";
const socialImageUrl = `${publicSiteUrl.replace(/\/$/, "")}/og-write-like-me.png`;

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title: {
    default: "Write Like Me by HopLittleBunny — Open-source AI writing skill",
    template: "%s | Write Like Me",
  },
  description:
    "Start with notes, a draft or an opening line. Write Like Me learns how you put things into words.",
  icons: {
    icon: withBasePath("/favicon.svg"),
    shortcut: withBasePath("/favicon.svg"),
  },
  openGraph: {
    title: "Write Like Me by HopLittleBunny — Open-source AI writing skill",
    description:
      "Turn notes and drafts into writing that sounds like you.",
    type: "website",
    url: publicSiteUrl,
    images: [socialImageUrl],
  },
  twitter: {
    card: "summary_large_image",
    title: "Write Like Me by HopLittleBunny — Open-source AI writing skill",
    description:
      "Turn notes and drafts into writing that sounds like you.",
    images: [socialImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <HashAnchorRestorer />
        {children}
      </body>
    </html>
  );
}
