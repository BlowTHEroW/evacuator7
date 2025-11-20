import React from "react";
import { Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { motion } from "framer-motion";

export default function Rus() {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Заголовок страницы */}
            <PageHeader
                title="Эвакуатор Россия–Беларусь | Круглосуточная эвакуация авто 24/7"
                subtitle="Профессиональная перевозка автомобилей между Беларусью и Россией. Срочный выезд, фиксированные цены без скрытых платежей. Гарантируем безопасность, страховку и прозрачные условия!"
            />

            <div className="max-w-6xl mx-auto px-4 py-12">
                <Breadcrumbs />

                {/* Основной контент */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="prose prose-lg max-w-none mt-8"
                >
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                        Когда нужна перевозка авто между Беларусью и Россией?
                    </h2>
                    <p>
                        Международная эвакуация необходима, когда нужно безопасно доставить
                        автомобиль между Беларусью и Россией. Мы перевозим любой транспорт —
                        от легковых авто и микроавтобусов до спецтехники.
                    </p>

                    <h3 className="text-xl font-semibold mt-6 text-gray-800">
                        Основные причины обращения
                    </h3>
                    <ul className="list-disc pl-6 space-y-1">
                        <li>Покупка автомобиля в другой стране;</li>
                        <li>Перевозка авто после поломки или ДТП;</li>
                        <li>Переезд и транспортировка личного транспорта;</li>
                        <li>Доставка заказанных или ретро-авто;</li>
                        <li>Транспортировка коммерческой техники.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-3">
                        Преимущества перевозки с <span className="text-orange-500">Evacuator7</span>
                    </h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Официальная работа в РБ и РФ.</strong> Все маршруты согласованы
                            и безопасны.
                        </li>
                        <li>
                            <strong>Опытные водители-международники.</strong> Знаем специфику дорог
                            и таможенных процедур.
                        </li>
                        <li>
                            <strong>Помощь с документами.</strong> Подскажем, какие бумаги нужны
                            для пересечения границы.
                        </li>
                        <li>
                            <strong>Современные эвакуаторы и оборудование.</strong> Используем
                            сертифицированные крепления и платформы.
                        </li>
                        <li>
                            <strong>Честные цены.</strong> Стоимость рассчитывается индивидуально —
                            без скрытых платежей.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-3">
                        Как заказать перевозку авто между РБ и РФ
                    </h2>
                    <ol className="list-decimal pl-6 space-y-2">
                        <li>Позвоните нам или оставьте заявку на сайте.</li>
                        <li>
                            Сообщите адреса погрузки и выгрузки, тип автомобиля и желаемое время перевозки.
                        </li>
                        <li>Получите точный расчёт стоимости и подтверждение времени прибытия.</li>
                        <li>Наш водитель приедет вовремя, аккуратно погрузит и доставит ваш автомобиль.</li>
                    </ol>

                    <p className="mt-6">
                        Мы обеспечим <strong>пунктуальность, безопасность</strong> и
                        <strong> прозрачные условия</strong>. Работаем <strong>24/7</strong> —
                        всегда готовы помочь!
                    </p>

                    {/* Кнопка вызова */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                        <a
                            href="tel:+375291184848"
                            className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-200 shadow-md"
                        >
                            <Phone className="w-5 h-5 mr-2" />
                            Заказать перевозку сейчас
                        </a>

                        <p className="text-gray-600 text-sm">
                            Или позвоните напрямую:{" "}
                            <a
                                href="tel:+375291184848"
                                className="text-orange-600 font-semibold hover:underline"
                            >
                                +375 (29) 118-48-48
                            </a>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
