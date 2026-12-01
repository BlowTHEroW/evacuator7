import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl } from "@/data/resolveSeo";
import { getSchemaForPage } from "@/data/schema";

const SITE_NAME = "Evacuator7";
const DEFAULT_IMAGE = "https://evakuator7.by/images/evakuator.jpg";

function upsertMeta(attribute, key, content) {
    if (content == null) return;
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }
    element.setAttribute("content", content);
}

function upsertLink(rel, href) {
    let element = document.head.querySelector(`link[rel="${rel}"]`);
    if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", rel);
        document.head.appendChild(element);
    }
    element.setAttribute("href", href);
}

export default function Seo({
    page = "home",
    title,
    description,
    keywords = [],
    robots = "index, follow, max-image-preview:large, max-snippet:-1",
    entityTitle,
}) {
    const location = useLocation();

    useEffect(() => {
        const url = canonicalUrl(location.pathname);
        document.title = title;

        upsertMeta("name", "description", description);
        upsertMeta("name", "keywords", keywords.length ? keywords.join(", ") : "");
        upsertMeta("name", "robots", robots);
        upsertMeta("property", "og:type", page === "article" ? "article" : "website");
        upsertMeta("property", "og:site_name", SITE_NAME);
        upsertMeta("property", "og:locale", "ru_BY");
        upsertMeta("property", "og:title", title);
        upsertMeta("property", "og:description", description);
        upsertMeta("property", "og:url", url);
        upsertMeta("property", "og:image", DEFAULT_IMAGE);
        upsertMeta("name", "twitter:card", "summary_large_image");
        upsertMeta("name", "twitter:title", title);
        upsertMeta("name", "twitter:description", description);
        upsertMeta("name", "twitter:image", DEFAULT_IMAGE);
        upsertLink("canonical", url);

        const schema = getSchemaForPage({
            page,
            title,
            description,
            url,
            entityTitle,
        });
        let script = document.getElementById("seo-jsonld");
        if (!script) {
            script = document.createElement("script");
            script.id = "seo-jsonld";
            script.type = "application/ld+json";
            document.head.appendChild(script);
        }
        script.text = JSON.stringify(schema);
    }, [title, description, keywords, robots, page, entityTitle, location.pathname]);

    return null;
}
