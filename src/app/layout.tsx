import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Saas Workspace",
  description: "Backend API and workspace services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
