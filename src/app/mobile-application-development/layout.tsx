import { IBM_Plex_Sans, Outfit } from "next/font/google";

const madDisplay = Outfit({
  variable: "--font-mad-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const madSans = IBM_Plex_Sans({
  variable: "--font-mad-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
