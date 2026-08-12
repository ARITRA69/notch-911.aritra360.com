import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://notch-911.aritra360.com"),
  title: "notch-911 — answer your agents from the notch",
  description:
    "Answer Claude Code and Codex prompts from the MacBook notch, without leaving the window you're in. Now playing, a file shelf, and clipboard history while nothing is asking. Free, open source, macOS 14+.",
  openGraph: {
    title: "notch-911 — answer your agents from the notch",
    description:
      "Claude Code and Codex prompts land in the notch. Answer them without switching windows.",
    url: "https://notch-911.aritra360.com",
    siteName: "notch-911",
    type: "website",
    images: [
      {
        url: "/images/hero-macbook.png",
        width: 1448,
        height: 1086,
        alt: "notch-911 running on a MacBook Pro: a prompt hanging from the notch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "notch-911 — answer your agents from the notch",
    description:
      "Claude Code and Codex prompts land in the notch. Answer them without switching windows.",
    images: ["/images/hero-macbook.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf3e4" },
    { media: "(prefers-color-scheme: dark)", color: "#171613" },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;

const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} h-full font-sans antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
        <Analytics />
        {clarityId && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})
            (window, document, "clarity", "script", "${clarityId}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
