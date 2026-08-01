import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
import AudioInitializer from "@/components/AudioInitializer";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Party Games",
  description: "Never Have I Ever, Truth or Dare, Charades, and Do or Drink — all in one app.",
  manifest: "/manifest.json",
  themeColor: "#0A0A0A",
  icons: {
    icon: "/icon-512.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
  lang="en"
  className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
>
  <body className="min-h-full flex flex-col"> <AudioInitializer />{children}</body>
</html>
  );
}
