import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portofolio Website",
  description: "Website Portofolio Rendani A H Hutagaol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${monaSans.variable} ${monaSans.variable} antialiased animate-soft-gradient-bg`}
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
