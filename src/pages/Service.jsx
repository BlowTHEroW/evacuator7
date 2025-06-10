import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import serviceData from "@/data/services"; // Создашь файл с данными

export default function Service() {
    const { slug } = useParams();
    const [service, setService] = useState(null);

    useEffect(() => {
        const found = serviceData.find((s) => s.slug === slug);
        setService(found);
    }, [slug]);

    if (!service) return <div className="text-center py-12">Услуга не найдена</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-center mb-6">{service.title}</h1>
            <img src={service.image} alt={service.title} className="w-full rounded-xl mb-6" />
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: service.content }} />
        </div>
    );
}
