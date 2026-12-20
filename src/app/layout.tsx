import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "OwnableWeb", template: "%s | OwnableWeb" },
  description: "Publish independent client websites from structured content.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
