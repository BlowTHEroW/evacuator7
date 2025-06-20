import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Truck, Car, Bike, Wrench } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const services = [
    {
        icon: <Car className="w-8 h-8 text-orange-500" />,
        title: "Легковые автомобили",
        slug: "evakuator-legkovoy",
    },
    {
        icon: <Truck className="w-8 h-8 text-orange-500" />,
        title: "Грузовые автомобили",
        slug: "gruzovoy",
    },
    {
        icon: <Bike className="w-8 h-8 text-orange-500" />,
        title: "Мотоциклы",
        slug: "moto",
    },
    {
        icon: <Wrench className="w-8 h-8 text-orange-500" />,
        title: "С манипулятором",
        slug: "manipulyator",
    },
];

export default function Services() {
    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Услуги эвакуатора"
                subtitle="Мы предоставляем услуги эвакуатора в Минске и по всей Беларуси. Работает круглосуточно,
                    прибытие от 15 минут. Ознакомьтесь с полным списком ниже."
            />
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 bg-white shadow rounded-lg hover:shadow-md transition"
                            >
                                <div className="flex items-center gap-4 mb-4">{item.icon}<h3 className="text-lg font-semibold">{item.title}</h3></div>
                                <Link to={`/services/${item.slug}`} className="text-orange-500 hover:underline">
                                    Подробнее →
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
        </div>
    );
}
