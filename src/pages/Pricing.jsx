import React from "react";
import PricingCalculator from "@/components/PricingCalculator";

export default function Pricing() {
    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <section className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Рассчитайте стоимость эвакуации</h1>
                <p className="text-lg md:text-xl">Укажите параметры — и узнайте цену за 10 секунд.</p>
            </section>

            <div className="w-full px-4 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                {/* Левая колонка — описание */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">Как работает калькулятор</h2>
                    <p className="text-gray-700">
                        Просто выберите тип транспорта, введите расстояние и выберите тип эвакуатора. Система сразу покажет примерную стоимость.
                    </p>
                    <p className="text-gray-500 text-sm">
                        Итоговая цена может зависеть от условий погрузки, времени суток, погодных условий и удалённости региона.
                    </p>
                </div>

                {/* Правая колонка — калькулятор */}
                <div className="bg-gray-50 p-6 rounded-xl shadow">
                    <h3 className="text-xl font-semibold mb-4 text-center">Калькулятор</h3>
                    <PricingCalculator />
                </div>
            </div>
        </div>
    );
}
