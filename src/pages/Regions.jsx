import PageHeader from "@/components/PageHeader";
import React from "react";
import ByMap from "@/components/ByMap";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Regions() {
    const navigate = useNavigate();

    const handleClick = (regionId) => {
        navigate(`/regiony/${regionId}`);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Эвакуатор по всей Беларуси 24/7"
                subtitle="Круглосуточная служба по всей Беларуси: Минск, Гомель, Брест, Витебск, Гродно, Могилёв и другие города. Фиксированные цены."
            />

            <div className="max-w-7xl mx-auto px-4">
                <Breadcrumbs />

                {/* GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start py-10">

                    {/* ТЕКСТ */}
                    <div className="prose prose-lg max-w-none order-2 lg:order-1">
                        <p>
                            Если ваш автомобиль забуксовал, сломался на трассе или попал в ДТП —
                            не теряйте время и нервы. Наша служба эвакуации работает по всей
                            территории Беларуси <strong>24/7</strong>.
                        </p>

                        <h2>Что делать при поломке автомобиля?</h2>
                        <p>
                            Наши операторы работают круглосуточно. Чтобы помощь приехала максимально
                            быстро, действуйте по простому плану:
                        </p>

                        <ol>
                            <li>
                                <strong>Обеспечьте безопасность.</strong><br />
                                Включите аварийную сигнализацию и выставьте знак остановки.
                            </li>
                            <li>
                                <strong>Позвоните нам.</strong><br />
                                Наберите номер{" "}
                                <a href="tel:+375291184848" className="text-orange-500">
                                    +375 (29) 118-48-48
                                </a>
                            </li>
                            <li>
                                <strong>Сообщите данные.</strong><br />
                                Адрес, марку авто и характер неисправности.
                            </li>
                            <li>
                                <strong>Ожидайте эвакуатор.</strong><br />
                                Мы сообщим точное время прибытия.
                            </li>
                        </ol>

                        <h2>Почему выбирают нашу службу эвакуации?</h2>
                        <ol>
                            <li>
                                <strong>Круглосуточно и без выходных</strong> — помощь в любое время.
                            </li>
                            <li>
                                <strong>Современные эвакуаторы</strong> с надежной фиксацией.
                            </li>
                            <li>
                                <strong>Работа по всей Беларуси</strong> — города, трассы, области.
                            </li>
                            <li>
                                <strong>Быстрое прибытие</strong> — от 30 минут.
                            </li>
                            <li>
                                <strong>Опытные водители</strong> — аккуратная перевозка.
                            </li>
                            <li>
                                <strong>Честные цены</strong> — без скрытых доплат.
                            </li>
                        </ol>

                        <p>
                            Мы не просто перевозим автомобили — мы возвращаем вам спокойствие
                            и уверенность на дороге.
                        </p>

                        <a
                            href="tel:+375291184848"
                            className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
                        >
                            Вызвать эвакуатор
                        </a>
                    </div>

                    {/* КАРТА */}
                    <div className="order-1 lg:order-2 lg:sticky lg:top-24">
                        <div className="rounded-xl overflow-hidden border bg-gray-50">
                            <ByMap
                                className="w-full h-auto [&>path]:cursor-pointer [&>path]:transition-colors"
                                onClick={(e) => {
                                    const id = e.target.id;
                                    if (id) handleClick(id);
                                }}
                                onMouseOver={(e) => {
                                    if (e.target.tagName === "path") {
                                        e.target.style.fill = "#f97316";
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (e.target.tagName === "path") {
                                        e.target.style.fill = "#6f9c76";
                                    }
                                }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
