import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mini Gambling Platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
