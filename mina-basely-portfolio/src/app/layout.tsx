import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mina Basely | Bonsai & OpenBIM Specialist",
  description: "Freelance OpenBIM Specialist focused on helping AEC professionals validate, repair, optimize, and automate IFC workflows using Bonsai.",
  keywords: ["OpenBIM Specialist", "Bonsai BIM", "IFC Validation", "IFC Repair", "IFC Optimization", "BIM Automation", "IfcOpenShell", "buildingSMART", "OpenBIM Consultant", "BIM Consulting", "Architecture BIM", "Structural BIM", "MEP BIM", "IFC Workflow"],
  authors: [{ name: "Mina Basely" }],
  openGraph: {
    title: "Mina Basely | OpenBIM Specialist",
    description: "Repair, Validate & Optimize IFC Files in Hours — Not Days.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
