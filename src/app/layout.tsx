import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carol Chase — A Life Lived in Full Color",
  description:
    "A celebration of the life of Carol Irene Newton Andrews Chase — beloved teacher, mother, athlete, and social butterfly. Born September 20, 1938 in Burlington, Vermont.",
  openGraph: {
    title: "Carol Chase — A Life Lived in Full Color",
    description:
      "A celebration of the life of Carol Irene Newton Andrews Chase.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
