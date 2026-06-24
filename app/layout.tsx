import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Profile Setup",
  description: "Complete your professional profile in four simple steps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
