import type { Metadata } from "next";
import { HashAnchorRestorer } from "./components/HashAnchorRestorer";
import { withBasePath } from "./lib/paths";
import "./globals.css";

export const metadata: Metadata = {
  icons: {
    icon: withBasePath("/favicon.svg"),
    shortcut: withBasePath("/favicon.svg"),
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
