import PageHeader from "@/components/PageHeader";
import React from "react";
import ByMap from '@/components/ByMap';  // SVG как компонент
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Regions() {
    const navigate = useNavigate();

    const handleClick = (regionId) => {
        navigate(`/regions/${regionId}`);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Регионы"
                subtitle="Мы предоставляем услуги эвакуатора в Минске и по всей Беларуси. Работает круглосуточно, прибытие от 15 минут. Ознакомьтесь с полным списком ниже."
            />
            <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="relative w-full max-w-6xl mx-auto">
                    {/*<h2 className="text-2xl font-bold text-center mb-6">Выберите регион</h2>*/}
                    <ByMap
                        className="w-full h-auto [&>path]:cursor-pointer [&>path]:transition-colors"
                        onClick={(e) => {
                            const id = e.target.id;
                            if (id) handleClick(id);
                        }}
                        onMouseOver={(e) => {
                            if (e.target.tagName === "path") e.target.style.fill = "#f97316";
                        }}
                        onMouseOut={(e) => {
                            if (e.target.tagName === "path") e.target.style.fill = "#6f9c76";
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
