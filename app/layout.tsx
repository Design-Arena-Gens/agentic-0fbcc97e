import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AquaFlow Pro ? High-Efficiency Water Pump",
  description:
    "Quiet, energy?efficient water pump engineered for homes, farms, aquariums, and gardens. Powerful performance. Built to last.",
  metadataBase: new URL("https://agentic-0fbcc97e.vercel.app"),
  openGraph: {
    title: "AquaFlow Pro ? High-Efficiency Water Pump",
    description:
      "Quiet, energy?efficient water pump engineered for homes, farms, aquariums, and gardens.",
    url: "https://agentic-0fbcc97e.vercel.app",
    siteName: "AquaFlow Pro",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AquaFlow Pro Water Pump",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AquaFlow Pro ? High-Efficiency Water Pump",
    description:
      "Quiet, energy?efficient water pump engineered for homes, farms, aquariums, and gardens.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

