import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lovely Studio Khamano",
  description: "Premium photography and videography studio landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
