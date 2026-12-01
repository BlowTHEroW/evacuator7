import { seoConfig } from "@/data/seoConfig";
import services from "@/data/services";
import regions from "@/data/regions";

const SITE = "https://evakuator7.by";

const articleSeo = {
    "evacuator-app-vs-browser": {
        title: "Вызвать эвакуатор с сайта или из приложения",
        description:
            "Как быстрее вызвать эвакуатор в Минске: через сайт или приложение. Сравнение для срочной заявки и редких поездок.",
    },
    "chto-delat-srazu-posle-polomki-na-trasse": {
        title: "Что делать сразу после поломки на трассе",
        description:
            "Порядок действий, если автомобиль встал на трассе: аварийка, знак, жилет и вызов эвакуатора. Советы службы Evacuator7.",
    },
    "osobennosti-ehvakuacii-elektromobilej-i-gibridov": {
        title: "Эвакуация электромобилей и гибридов в Минске",
        description:
            "Почему электромобиль и гибрид нельзя буксировать на тросе и как их безопасно перевозит эвакуатор с платформой.",
    },
    "kakie-dokumenty-nuzhny-dlya-ehvakuacii-avto-v-2026-godu": {
        title: "Какие документы нужны для эвакуации авто в 2026 году",
        description:
            "Какие документы подготовить при вызове эвакуатора в Беларуси: для владельца, после ДТП и при перевозке в другой город.",
    },
    "ehvakuaciya-zimoj-kak-podgotovitsya-i-ne-zamerznut": {
        title: "Эвакуация зимой: как подготовиться на дороге",
        description:
            "Что взять с собой и как дождаться эвакуатор зимой в Минске и на трассе. Практические советы при поломке в мороз.",
    },
    "iz-chego-skladyvaetsya-stoimost-uslug-ehvakuatora": {
        title: "Из чего складывается стоимость эвакуатора",
        description:
            "Как считается цена эвакуации: километраж, тип авто, сложность погрузки и работа за городом. Прозрачные тарифы Evacuator7.",
    },
    "ehvakuaciya-iz-podzemnykh-parkingov-v-chem-slozhnost": {
        title: "Эвакуация из подземного паркинга в Минске",
        description:
            "Почему машину из подземного паркинга часто забирает эвакуатор с манипулятором и как заказать такую подачу.",
    },
    "bezopasnost-avto-kak-proverit-nadezhnost-perevozchika": {
        title: "Как проверить надёжность службы эвакуации",
        description:
            "На что смотреть перед вызовом эвакуатора: цена до выезда, тип платформы, договор и отзывы. Чек-лист для Минска.",
    },
    "vidy-ehvakuatorov-kakoj-nuzhen-imenno-vam": {
        title: "Виды эвакуаторов: какой заказать",
        description:
            "Платформа, частичная погрузка и манипулятор: какой эвакуатор нужен для легкового авто, мотоцикла, фуры и спецтехники.",
    },
};

export function normalizePath(pathname = "/") {
    const path = pathname.split("?")[0].split("#")[0];
    if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
    return path || "/";
}

function pageSeo(config, page) {
    return {
        ...config,
        page,
        robots: "index, follow, max-image-preview:large, max-snippet:-1",
    };
}

export function resolveSeo(pathname) {
    const path = normalizePath(pathname);

    if (path === "/admin" || path.startsWith("/admin/")) {
        return {
            title: "Админ-панель Evacuator7",
            description: "Служебный раздел сайта.",
            keywords: [],
            page: "admin",
            robots: "noindex, nofollow",
        };
    }

    if (path === "/") return pageSeo(seoConfig.home, "home");
    if (path === "/uslugi") return pageSeo(seoConfig.services, "services");
    if (path === "/ceny") return pageSeo(seoConfig.pricing, "pricing");
    if (path === "/regiony") return pageSeo(seoConfig.regions, "regions");
    if (path === "/contacts") return pageSeo(seoConfig.contacts, "contacts");
    if (path === "/info") return pageSeo(seoConfig.info, "info");
    if (path === "/rossiya-belarus") return pageSeo(seoConfig.rus, "rus");

    if (path.startsWith("/uslugi/")) {
        const slug = path.slice("/uslugi/".length);
        const service = services.find(
            (item) => item.slug === slug || normalizePath(item.url || "") === path
        );
        if (service) {
            return {
                title: service.metaTitle || service.title,
                description: service.metaDescription || service.preview,
                keywords: [service.menu_title, "эвакуатор Минск", "Evacuator7"],
                page: "service",
                entityTitle: service.title,
                robots: "index, follow, max-image-preview:large, max-snippet:-1",
            };
        }
    }

    if (path.startsWith("/regiony/")) {
        const slug = path.slice("/regiony/".length);
        const region = regions.find(
            (item) => item.slug === slug || normalizePath(item.url || "").endsWith(slug)
        );
        if (region) {
            return {
                title: region.metaTitle || region.title,
                description: region.metaDescription || region.preview,
                keywords: [region.title, "эвакуатор", "24/7"],
                page: "region",
                entityTitle: region.title,
                robots: "index, follow, max-image-preview:large, max-snippet:-1",
            };
        }
    }

    if (path.startsWith("/info/")) {
        const slug = path.slice("/info/".length);
        const article = articleSeo[slug];
        if (article) {
            return {
                ...article,
                keywords: ["эвакуатор Минск", "эвакуация автомобиля"],
                page: "article",
                robots: "index, follow, max-image-preview:large, max-snippet:-1",
            };
        }
    }

    return {
        title: "Страница не найдена | Evacuator7",
        description: "Запрошенная страница не найдена. Вызвать эвакуатор в Минске можно по телефону +375 (29) 118-48-48.",
        keywords: [],
        page: "notfound",
        robots: "noindex, follow",
    };
}

export function canonicalUrl(pathname) {
    const path = normalizePath(pathname);
    return path === "/" ? `${SITE}/` : `${SITE}${path}`;
}
