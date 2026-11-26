import NavigationBar from "@/components/NavigationBar";
// @ts-ignore Next.js handles global CSS imports at build time.
import "./globals.css";
import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Astronomical picture a day",
  description:
    "Get amazing astronomical picture everyday. Also get information about the image directly from NASA's database",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${display.variable} min-h-screen bg-[#080A0F] bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(90,120,220,0.12),transparent)] bg-no-repeat text-[#E8EAEE] antialiased`}
      >
        <NavigationBar />
        {children}
      </body>
    </html>
  );
}