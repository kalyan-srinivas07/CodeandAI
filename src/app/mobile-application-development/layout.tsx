import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

const madDisplay = Space_Grotesk({
  variable: "--font-mad-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const madSans = Plus_Jakarta_Sans({
  variable: "--font-mad-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function MobileAppDevLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${madDisplay.variable} ${madSans.variable} mad-fonts`}>
      {children}
    </div>
  );
}
