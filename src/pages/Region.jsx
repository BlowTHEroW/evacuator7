import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import regions from "@/data/regions";

export default function Region() {
    const { slug } = useParams();
    const [region, setRegion] = useState(null);

    useEffect(() => {
        const found = regions.find(r => r.url.endsWith(slug));
        setRegion(found);
    }, [slug]);

    if (!region) return <div className="text-center py-12">Регион не найден</div>;

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <PageHeader
                title={region.title}
                subtitle="Работаем круглосуточно. Прибудем от 15 минут."
            />

            <div className="max-w-7xl mx-auto px-4">
                <Breadcrumbs />

                <div className="max-w-3xl mx-auto py-10">
                                        <div
                        className="prose prose-lg max-w-none"
                        dangerouslySetInnerHTML={{ __html: region.content }}
                    />
                </div>
            </div>
        </div>
    );
}
