import { faqItems } from "@/data/faq";

const SITE = "https://evakuator7.by";
const PHONE = "+375291184848";

const localBusiness = {
    "@type": "AutomotiveBusiness",
    "@id": `${SITE}/#business`,
    name: "Evacuator7 — эвакуатор в Минске",
    legalName: "ИП Журавский С.В.",
    image: [`${SITE}/images/evakuator.jpg`, `${SITE}/logo.png`],
    logo: `${SITE}/logo.png`,
    url: SITE,
    telephone: PHONE,
    email: "Evacuator7@yandex.by",
    priceRange: "70-500 BYN",
    description:
        "Круглосуточная эвакуация автомобилей в Минске и по Беларуси. Подача от 15 минут, фиксированная цена до выезда.",
    sameAs: ["https://instagram.com/Evacuator7"],
    aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "24",
    },
    address: {
        "@type": "PostalAddress",
        streetAddress: "улица Могилевская, д. 4",
        addressLocality: "Минск",
        addressCountry: "BY",
    },
    geo: {
        "@type": "GeoCoordinates",
        latitude: 53.9045,
        longitude: 27.5615,
    },
    areaServed: [
        { "@type": "City", name: "Минск" },
        { "@type": "AdministrativeArea", name: "Минская область" },
        { "@type": "Country", name: "Беларусь" },
    ],
    openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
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

    if (page === "services" || page === "service" || page === "pricing") {
        graph.push({
            "@type": "Service",
            name: entityTitle || title,
            description,
            url,
            serviceType: "Эвакуация автомобилей",
            provider: { "@id": `${SITE}/#business` },
            areaServed: "Минск и Беларусь",
            offers: {
                "@type": "Offer",
                priceCurrency: "BYN",
                price: "60",
                description: "Минимальная стоимость вызова эвакуатора",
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
