import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond, Shippori_Mincho } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import WhatsAppButton from "@/components/WhatsAppButton";
import NatakaHelper from "@/components/helper/NatakaHelper";
import "./globals.css";

// Brand face. Loaded with its width axis so headlines can run extended
// (font-stretch 112-125%) while body copy stays at normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

// Japanese mincho, used only by the Otamatsuri scroll page. Same face as the
// printed Otamatsuri Vol. 001 scroll, so the page and the poster read as one
// identity.
//
// `subsets` only controls which files get preloaded; next/font self-hosts every
// @font-face Google returns, kanji chunks included. Latin is the only subset
// Google names for this family, and preloading the CJK chunks would be wrong
// anyway: they are unicode-range split, so a visitor downloads just the few
// chunks holding the characters actually on the page.
const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jp",
  display: "swap",
});

const siteUrl = "https://www.natakainc.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Marketing Agency in Nairobi, Kenya | Nataka Inc",
    template: "%s | Nataka Inc",
  },

  description:
    "Nataka Inc is a marketing agency in Nairobi, Kenya: digital marketing, social media, SEO, brand films and paid campaigns for companies across Kenya. Published packages, scope quoted.",

  // A focused set of core terms. (Google ignores the keywords meta for ranking;
  // real targeting lives in page titles, H1s, content and the service landing pages.)
  keywords: [
    "marketing agency Nairobi",
    "marketing agencies in Kenya",
    "media and marketing agency Nairobi",
    "video production company Nairobi",
    "video production company Kenya",
    "creative agency Nairobi",
    "music video production Nairobi",
    "brand strategy Kenya",
    "digital marketing agency Nairobi",
    "corporate video production Kenya",
    "social media marketing Kenya",
    "PR agency Kenya",
    "influencer marketing Kenya",
    "Nataka Inc",
  ],

  authors: [{ name: "Nataka Inc", url: siteUrl }],
  creator: "Nataka Inc",
  publisher: "Nataka Inc",

  // NOTE: canonical is intentionally NOT set here. A root-level canonical is
  // inherited by every child route, which previously made every blog post and
  // /work page canonicalise to the homepage (de-indexing them). Each page now
  // declares its own canonical; the homepage's lives in app/page.tsx.

  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Nataka Inc",
    title: "Marketing Agency in Nairobi, Kenya | Nataka Inc",
    description:
      "Digital marketing, social media, SEO and brand films for companies in Kenya. Plan your next campaign with Nataka Inc, a marketing agency in Nairobi.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Nataka Inc — Marketing and Brand Promotion, Nairobi, Kenya",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marketing Agency in Nairobi, Kenya | Nataka Inc",
    description:
      "Digital marketing, social media, SEO and brand films for companies in Kenya. Discuss your next campaign with Nataka Inc.",
    images: [`${siteUrl}/og-image.jpg`],
    creator: "@natakainc",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "e223ee2dafac8bcd",
    // Other engines' webmaster tools: set the env var to the code each console gives you.
    ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION } : {}),
    other: Object.fromEntries(
      [
        ["msvalidate.01", process.env.NEXT_PUBLIC_BING_VERIFICATION],
        ["naver-site-verification", process.env.NEXT_PUBLIC_NAVER_VERIFICATION],
        ["baidu-site-verification", process.env.NEXT_PUBLIC_BAIDU_VERIFICATION],
        ["seznam-wmt", process.env.NEXT_PUBLIC_SEZNAM_VERIFICATION],
      ].filter((e): e is [string, string] => Boolean(e[1]))
    ),
  },

  category: "business",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-KE" className={`${archivo.variable} ${cormorant.variable} ${GeistMono.variable} ${shippori.variable}`}>
      <head>
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Geo targeting signals — tells search engines this business is in Kenya */}
        <meta name="geo.region" content="KE-30" />
        <meta name="geo.placename" content="Nairobi, Kenya" />

        {/* Icons are generated by app/icon.tsx (favicon) and app/apple-icon.tsx
            (apple-touch) via Next's file conventions — no manual <link> tags,
            no 404s. */}

        {/* Single canonical entity graph, emitted site-wide so every page's
            Service/VideoObject/BlogPosting @id references resolve to one org.
            One business node (#org) + the WebSite node. No aggregateRating
            (self-serving reviews violate Google policy), no invented types,
            no dead SearchAction. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "LocalBusiness"],
                  "@id": `${siteUrl}/#org`,
                  name: "Nataka Inc",
                  alternateName: "Nataka.inc",
                  description:
                    "Nataka Inc is a media and marketing agency in Nairobi, Kenya. Services include brand promotion, brand strategy, digital marketing, brand films, corporate video, social content and creator campaigns for businesses in Kenya.",
                  url: siteUrl,
                  logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png`, width: 512, height: 512 },
                  image: `${siteUrl}/og-image.jpg`,
                  telephone: "+254117386206",
                  email: "ogonjiandrew@gmail.com",
                  knowsAbout: [
                    "brand promotion",
                    "video production",
                    "music video production",
                    "brand strategy",
                    "digital marketing",
                    "search engine optimisation in Kenya",
                    "AI search optimisation",
                    "social media marketing in Kenya",
                    "social content production",
                    "public relations",
                    "influencer marketing",
                    "AI video production",
                    "AI commercials",
                    "generative AI video",
                    "visual effects",
                    "AI music videos",
                    "consistent AI characters",
                    "AI advertising compliance in Kenya",
                    "AI content labelling",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Nairobi",
                    addressRegion: "Nairobi County",
                    addressCountry: "KE",
                  },
                  areaServed: [
                    { "@type": "City", name: "Nairobi" },
                    { "@type": "Country", name: "Kenya" },
                  ],
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                      opens: "08:00",
                      closes: "18:00",
                    },
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: "Saturday",
                      opens: "09:00",
                      closes: "14:00",
                    },
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+254117386206",
                    email: "ogonjiandrew@gmail.com",
                    contactType: "customer service",
                    availableLanguage: ["English", "Swahili"],
                    areaServed: "KE",
                  },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Media & Marketing Services",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Promotion", url: `${siteUrl}/services/brand-promotion-kenya` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Music Video Production", url: `${siteUrl}/services/music-video-production-nairobi` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Video Production", url: `${siteUrl}/services/video-production-nairobi` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Strategy", url: `${siteUrl}/services/brand-strategy-kenya` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing", url: `${siteUrl}/services/digital-marketing-nairobi` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services", url: `${siteUrl}/services/seo-services-kenya` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Marketing Agency Services", url: `${siteUrl}/services/marketing-agency-kenya` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Marketing", url: `${siteUrl}/services/social-media-marketing-kenya` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Video Production", url: `${siteUrl}/services/ai-video-production-kenya` } },
                    ],
                  },
                  sameAs: [
                    "https://www.google.com/maps/place/Nataka+Inc/data=!4m2!3m1!1s0x0:0x9234940868201192",
                    "https://www.instagram.com/natakainc",
                    "https://www.tiktok.com/@natakainc",
                    "https://www.linkedin.com/company/128374044",
                    "https://www.youtube.com/@nataka_inc",
                    "https://www.facebook.com/61586208112869/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Nataka Inc",
                  description: "Media & Marketing Agency in Nairobi, Kenya",
                  publisher: { "@id": `${siteUrl}/#org` },
                  inLanguage: "en-KE",
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <div aria-hidden="true" className="atmosphere" />
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-gradient-to-r from-transparent via-signal to-transparent opacity-80" />
        {children}
        <WhatsAppButton />
        <NatakaHelper />
      </body>
    </html>
  );
}
