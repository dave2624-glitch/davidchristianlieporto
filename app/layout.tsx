import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Christian Lie | Communication, Business & Innovation",
  description: "Professional portfolio of David Christian Lie, Communication Science student at Universitas Dian Nuswantoro.",
  openGraph: {
    title: "David Christian Lie | Communication, Business & Innovation",
    description: "Communication. Business. Innovation.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
