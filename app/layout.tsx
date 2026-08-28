import type { Metadata } from "next";
import Cursor from "./Cursor";
import YandexMetrika from "./YandexMetrika";
import "./globals.css";
import { getSiteOrigin } from "./site-url";

const title = "Александр Чепрасов продакт-менеджер & сооснователь IT-проектов";
const description = "Портфолио продакт-менеджера Александра Чепрасова: ITmode, МИЛЬЁН, LifeKPI и онлайн-платформа для изучения SQL.";

export async function generateMetadata(): Promise<Metadata> {
  const siteOrigin = await getSiteOrigin();
  const imageUrl = `${siteOrigin}/og.png`;

  return {
    title,
    description,
    alternates: { canonical: siteOrigin },
    verification: {
      google: "pjNsR55bWvscFq_IhdW1osik0DkUGSPxNowUq4CU6PY",
    },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1732,
          height: 908,
          alt: "Александр Чепрасов — создаёт системы для людей",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    icons: {
      icon: [{ url: "/favicon.ico", type: "image/x-icon" }, { url: "/favicon.png", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteOrigin = await getSiteOrigin();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteOrigin}/#alexander-cheprasov`,
        name: "Александр Чепрасов",
        url: siteOrigin,
        jobTitle: "Продакт-менеджер и сооснователь IT-проектов",
        email: "work@alexandercheprasov.aleeas.com",
        sameAs: [
          "https://github.com/AlexanderCheprasov",
          "https://t.me/alexandercheprasov",
          "https://vk.ru/alexandercheprasov",
          "https://max.ru/join/IC8Q7kSI5InsvEi-QY20Qb1FZEsz1iD4vw5AnrPxeV8",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: "Александр Чепрасов",
        url: siteOrigin,
        inLanguage: "ru-RU",
        publisher: { "@id": `${siteOrigin}/#alexander-cheprasov` },
      },
    ],
  };

  return (
    <html lang="ru">
      <head>
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/assets/portrait-alexander-cheprasov-hero.webp"
          imageSrcSet="/assets/portrait-alexander-cheprasov-hero-900.webp 900w, /assets/portrait-alexander-cheprasov-hero.webp 1417w"
          imageSizes="(max-width: 900px) 145vw, 820px"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><YandexMetrika /><Cursor />{children}</body>
    </html>
  );
}
