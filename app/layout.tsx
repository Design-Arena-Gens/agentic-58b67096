import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aayam Arts - Professional 3D Architectural Visualization & VR Services",
  description: "Transform your architectural vision into reality with our premium 3D walkthrough, blueprints, building elevation, VR demos, and 3D printing services for complexes, apartments, and societies.",
  keywords: "3D walkthrough, 3D blueprint, building elevation, VR demo, 3D prints, architectural visualization, real estate visualization, 3D rendering",
  authors: [{ name: "Aayam Arts" }],
  openGraph: {
    title: "Aayam Arts - Professional 3D Architectural Visualization",
    description: "Premium 3D architectural services for complexes, apartments, and societies",
    type: "website",
    url: "https://aayamarts.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
