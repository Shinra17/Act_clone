import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facebook – log in or sign up", 
  description: "Connect with friends and the world around you on Facebook.",
  icons: {
    icon: "/icon.png", 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}