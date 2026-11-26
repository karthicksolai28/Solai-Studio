import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  display: "swap",
});

export const metadata = {
  title: "Solai Studio | Design agency in Chennai",
  description:
    "Solai Studio is a Chennai design agency creating websites, brands and digital products that people remember.",
  keywords: ["design agency", "UI/UX", "web development", "branding", "Chennai"],
  openGraph: {
    title: "Solai Studio | Design agency in Chennai",
    description:
      "Websites, brands and digital products that are clear, fast and good-looking.",
    type: "website",
  },
};

// Runs before first paint so the page never flashes the wrong theme
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
