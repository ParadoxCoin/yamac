import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/lib/config/site";
import StickyInstagram from "@/components/layout/StickyInstagram";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export function generateStaticParams() {
  return [{ locale: "tr" }, { locale: "en" }, { locale: "ru" }, { locale: "ar" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = siteConfig.url;
  const brandName = siteConfig.name;

  let title = "Yamaç Paraşütü Antalya | Konyaaltı Varyant Tandem Uçuş & 4K Video";
  let description =
    "Antalya yamaç paraşütü ile Konyaaltı Varyant ve Falezler üzerinde güvenli tandem uçuş! 23 yıllık lisanslı pilot Mehmet Bayraktar ile fotoğraf ve 4K video dahil randevu.";
  let keywords = [
    "yamaç paraşütü antalya",
    "antalya yamaç paraşütü",
    "antalya yamaç paraşütü fiyatları",
    "konyaaltı yamaç paraşütü",
    "varyant yamaç paraşütü",
    "falezler yamaç paraşütü",
    "antalya tandem yamaç paraşütü",
    "muratpaşa yamaç paraşütü",
    "antalya paragliding",
  ];

  if (locale === "en") {
    title = "Antalya Paragliding | Tandem Flight Over Konyaaltı & Falezler Cliffs";
    description =
      "Book tandem paragliding in Antalya over Varyant & Falezler cliffs with 23-year THSF/FAI licensed pilot Mehmet Bayraktar. HD photos & 4K video included.";
    keywords = [
      "antalya paragliding",
      "paragliding antalya",
      "tandem paragliding antalya",
      "antalya paragliding price",
      "konyaalti paragliding",
      "paragliding turkey antalya",
    ];
  } else if (locale === "ru") {
    title = "Парапланеризм в Анталии | Полет на параплане над Коньяалты и Вариант";
    description =
      "Тандем полет на параплане в Анталии над утесами Вариант и пляжем Коньяалты. Лицензированный пилот с 23-летним стажем Мехмет Байрактар. Фото и видео 4K включены.";
    keywords = [
      "парапланеризм в анталии",
      "полет на параплане анталия",
      "параплан анталия цена",
      "тандем полет анталия",
      "коньяалты параплан",
    ];
  } else if (locale === "ar") {
    title = "الطيران الشراعي في أنطاليا | رحلة تانديم فوق كونيالتي وفاريانت";
    description =
      "رحلة طيران شراعي مزدوج في أنطاليا فوق جروف كونيالتي مع الكابتن محمد بيرقدار (23 عاماً خبرة). الصور وفيديو 4K مشمولة بالسعر. حجز واتساب مباشر.";
    keywords = [
      "الطيران الشراعي في أنطاليا",
      "طيران شراعي أنطاليا",
      "اسعار الطيران الشراعي في انطاليا",
      "طيران تانديم أنطاليا",
    ];
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${brandName}`,
    },
    description,
    keywords,
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        "tr-TR": `${baseUrl}/tr`,
        "en-US": `${baseUrl}/en`,
        "ru-RU": `${baseUrl}/ru`,
        "ar-SA": `${baseUrl}/ar`,
        "x-default": `${baseUrl}/tr`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: siteConfig.brandName,
      locale: locale === "tr" ? "tr_TR" : locale === "en" ? "en_US" : locale === "ru" ? "ru_RU" : "ar_SA",
      type: "website",
      images: [
        {
          url: `${baseUrl}/images/hero/antalya-yamac-parasutu-hero.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/images/hero/antalya-yamac-parasutu-hero.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const baseUrl = siteConfig.url;
  const brandName = siteConfig.name;
  const isRtl = locale === 'ar';

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    name: siteConfig.brandName,
    alternateName: brandName,
    description:
      locale === "en"
        ? "Tandem paragliding flights over Antalya Varyant and Falezler cliffs with THSF & FAI T2 licensed pilot Mehmet Bayraktar."
        : "Antalya Konyaaltı Varyant ve Falezler üzerinde THSF & FAI T2 lisanslı pilot Mehmet Bayraktar ile tandem yamaç paraşütü uçuş deneyimi.",
    url: `${baseUrl}/${locale}`,
    telephone: `+90${siteConfig.whatsappNumber.replace(/^90/, "")}`,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Muratpaşa",
      addressRegion: "Antalya",
      addressCountry: "TR",
      streetAddress: "Konyaaltı Varyant Büyük Seyir Terası - Panoramik Seyir Terası",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Kaleiçi", "Lara"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "18:00",
      },
    ],
    sameAs: [siteConfig.social.instagram, siteConfig.social.googleMaps],
    image: `${baseUrl}/images/hero/antalya-yamac-parasutu-hero.jpg`,
    priceRange: "₺₺",
  };

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${playfair.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        {children}
        <StickyInstagram locale={locale} />
      </body>
    </html>
  );
}
