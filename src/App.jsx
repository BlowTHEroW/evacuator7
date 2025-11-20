import { Routes, Route, useLocation } from "react-router-dom";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Info from "./pages/Info";
import Regions from "./pages/Regions";
import Rus from "./pages/Rus";
import Pricing from "./pages/Pricing";
import Contacts from "./pages/Contacts";
import Article from "@/pages/Article";
import Seo from "@/components/Seo";
import Service from "@/pages/Service";
import { seoConfig } from "@/data/seoConfig";
import services from "@/data/services";
import Region from "@/pages/Region";
import regions from "@/data/regions";


export default function App() {
    const location = useLocation();
    const path = location.pathname;

    // SEO по умолчанию
    let seo = { title: "Evacuator7", description: "Эвакуатор в Минске и Беларуси" };

    // Определяем SEO для статичных страниц
    if (path === "/") seo = seoConfig.home;
    else if (path.startsWith("/services")) seo = seoConfig.services;
    else if (path.startsWith("/pricing")) seo = seoConfig.pricing;
    else if (path.startsWith("/regions")) seo = seoConfig.regions;
    else if (path.startsWith("/contacts")) seo = seoConfig.contacts;
    else if (path.startsWith("/info")) seo = seoConfig.info;
    else if (path.startsWith("/rossiya-belarus")) seo = seoConfig.rus;

    // Для конкретных услуг
    if (path.startsWith("/services/")) {
        const slug = path.replace("/services/", "");
        const service = services.find((s) => s.slug === slug);
        if (service) {
            seo = {
                title: service.metaTitle || service.title,
                description: service.metaDescription || service.preview,
            };
        }
    }

    if (path.startsWith("/regions/")) {
        const slug = path.replace("/regions/", "");
        const service = regions.find((s) => s.slug === slug);
        if (service) {
            seo = {
                title: service.metaTitle || service.title,
                description: service.metaDescription || service.preview,
            };
        }
    }

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <Seo title={seo.title} description={seo.description} />
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/services/:slug" element={<Service/>} />
                    <Route path="/info" element={<Info />} />
                    <Route path="/regions" element={<Regions />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/rossiya-belarus" element={<Rus />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="/info/:slug" element={<Article />} />
                    <Route path="/regions/:slug" element={<Region />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}
