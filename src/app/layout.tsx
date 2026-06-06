import type { Metadata } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "APEX & CO. | Luxury Barber Shop & Men's Grooming Lounge",
  description: "Experience the pinnacle of gentlemen's grooming. APEX & CO. offers ultra-premium haircuts, master hot-towel shaves, bespoke beard styling, and high-end facial treatments in a cinematic, private-lounge atmosphere.",
  keywords: ["barber shop", "luxury barber", "grooming lounge", "men's haircut", "beard trim", "hot towel shave", "premium salon", "APEX & CO"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cinzel.variable} ${montserrat.variable} font-sans bg-background text-foreground antialiased selection:bg-gold-primary selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
