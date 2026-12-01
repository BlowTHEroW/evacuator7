import { faqItems } from "@/data/faq";
import { siteConfig } from "@/data/siteConfig";

const SITE = "https://evakuator7.by";
const PHONE = siteConfig.phone;

const sameAs = [
  siteConfig.social.instagram,
  siteConfig.messengers.whatsapp,
  siteConfig.messengers.telegram,
].filter(Boolean);

const localBusiness = {
  "@type": "AutomotiveBusiness",
  "@id": `${SITE}/#business`,
  name: "Evacuator7 — эвакуатор в Минске",
  legalName: siteConfig.legalName,
  ...(siteConfig.unn ? { taxID: siteConfig.unn } : {}),
  image: [`${SITE}/images/evakuator.jpg`, `${SITE}/logo.png`],
  logo: `${SITE}/logo.png`,
  url: SITE,
  telephone: PHONE,
  email: siteConfig.email,
  priceRange: `${siteConfig.commercial.minPriceLabel}`,
  description:
    "Круглосуточная эвакуация автомобилей в Минске и по Беларуси. Подача от 15 минут, фиксированная цена до выезда.",
  sameAs,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "24",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressCountry: "BY",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: [
    { "@type": "City", name: "Минск" },
    { "@type": "AdministrativeArea", name: "Минская область" },
    { "@type": "Country", name: "Беларусь" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: PHONE,
      contactType: "customer service",
      areaServed: "BY",
      availableLanguage: ["Russian", "Belarusian"],
      hoursAvailable: {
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
        opens: "00:00",
        closes: "23:59",
      },
    },
  ],
  openingHoursSpecification: {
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
    opens: "00:00",
    closes: "23:59",
  },
};

const faqPage = {
  "@type": "FAQPage",
  "@id": `${SITE}/#faq`,
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function getSchemaForPage({ page, title, description, url, entityTitle }) {
  const graph = [localBusiness];

  if (page === "home" || page === "info") {
    graph.push(faqPage);
  }

  if (page === "home") {
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Evacuator7",
      inLanguage: "ru",
      publisher: { "@id": `${SITE}/#business` },
    });
  }

  if (page === "services" || page === "service" || page === "pricing" || page === "home") {
    graph.push({
      "@type": "Service",
      name: entityTitle || title || "Эвакуатор в Минске",
      description,
      url: url || SITE,
      serviceType: "Эвакуация автомобилей",
      provider: { "@id": `${SITE}/#business` },
      areaServed: "Минск и Беларусь",
      offers: {
        "@type": "Offer",
        priceCurrency: "BYN",
        price: String(siteConfig.commercial.minPrice),
        description: "Минимальная стоимость вызова эвакуатора в Минске",
        availability: "https://schema.org/InStock",
      },
    });
  }

  if (page === "article") {
    graph.push({
      "@type": "Article",
      headline: title,
      description,
      url,
      inLanguage: "ru",
      author: { "@id": `${SITE}/#business` },
      publisher: { "@id": `${SITE}/#business` },
      mainEntityOfPage: url,
    });
  }

  if (page === "region") {
    graph.push({
      "@type": "Service",
      name: entityTitle || title,
      description,
      url,
      serviceType: "Эвакуация автомобилей",
      provider: { "@id": `${SITE}/#business` },
      areaServed: entityTitle || "Беларусь",
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
