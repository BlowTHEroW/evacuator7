import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Car,
    Bus,
    Truck,
    Wrench,
    Bike,
    PackageSearch,
    MoveRight,
    MoveUpRight,
    Loader2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import services from "@/data/services";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Services() {
    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Услуги эвакуатора"
                subtitle="Мы предоставляем услуги эвакуатора в Минске и по всей Беларуси. Работает круглосуточно,
                    прибытие от 15 минут. Ознакомьтесь с полным списком ниже."
            />
            <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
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
                            <div className="flex items-center gap-4 mb-4">
                                {item.icon && <item.icon className="w-6 h-6 text-orange-500" />}
                                <p className="text-lg font-semibold">{item.menu_title}</p>
                            </div>
                            <Link key={item.slug} to={`/services/${item.slug}`} className="text-orange-500 hover:underline">
                                Подробнее →
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* SEO текст под карточками */}
                <div className="mt-12 text-gray-700 space-y-4 text-sm leading-relaxed">
                    <p>
                        Наша служба эвакуации предоставляет услуги по всей Беларуси: от легковых автомобилей до спецтехники.
                        Мы работаем круглосуточно, обеспечивая быстрое реагирование и профессиональный подход.
                    </p>
                    <p>
                        Каждый эвакуатор оборудован по последнему слову техники, а наши водители — это специалисты с опытом более 10 лет.
                        Закажите эвакуатор в Минске и области по выгодной цене и с гарантией качества.
                    </p>
                    <p>
                        SpasMinsk — ваш надежный партнёр в любых дорожных ситуациях.
                        Звоните по номеру <a href="tel:+375291184848" className="text-orange-500 hover:underline">+375 (29) 118-48-48</a> и получайте помощь уже через 15 минут.
                    </p>
                </div>
            </div>
        </div>
    );
}
