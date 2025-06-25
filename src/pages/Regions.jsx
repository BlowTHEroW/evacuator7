import PageHeader from "@/components/PageHeader";
import React from "react";
import ByMap from '@/components/ByMap';  // импорт из jsx-компонента
import { useNavigate } from "react-router-dom";

export default function Regions() {
    const navigate = useNavigate();

    const handleClick = (regionId) => {
        navigate(`/regions/${regionId}`);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Регионы"
                subtitle="Мы предоставляем услуги эвакуатора в Минске и по всей Беларуси. Работает круглосуточно,
                    прибытие от 15 минут. Ознакомьтесь с полным списком ниже."
            />
            <div className="max-w-5xl mx-auto p-4">
                <h2 className="text-2xl font-bold text-center mb-4">Выберите регион</h2>
                <div className="w-full">
                    <ByMap
                        className="w-full h-auto [&>path]:cursor-pointer [&>path]:transition-colors"
                        onClick={(e) => {
                            const id = e.target.id;
                            if (id) handleClick(id);
                        }}
                        onMouseOver={(e) => {
                            e.target.style.fill = "#f97316";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.fill = "#ccc";
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
