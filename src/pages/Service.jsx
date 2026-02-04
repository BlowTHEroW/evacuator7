import { useParams, useLocation  } from "react-router-dom";
import React, { useEffect, useState } from "react";
import serviceData from "@/data/services"; // Создашь файл с данными
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Service() {
    const { slug } = useParams();
    const [service, setService] = useState(null);

    useEffect(() => {
        const found = serviceData.find(
            (s) => s.slug === slug || s.url?.endsWith(`/${slug}/`)
        );
        setService(found);
    }, [slug]);

    if (!service) return <div className="text-center py-12">Услуга не найдена</div>;

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <PageHeader
                title={service.title}
                subtitle="Прибудем за 15 минут. Работаем 24/7 по всей Беларуси."
            />
            <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
            <div className="max-w-3xl mx-auto px-4 py-12">
                {/*<img src={service.image} alt={service.title} className="w-full rounded-xl mb-6" />*/}
                <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: service.content }} />
            </div>
        </div>
    );
}
