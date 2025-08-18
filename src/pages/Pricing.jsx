import React from "react";
import PricingCalculator from "@/components/PricingCalculator";
import { Button } from "@/components/ui/button";
import {motion} from "framer-motion";
import {Phone} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Pricing() {
    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Эвакуатор цена – рассчитать стоимость онлайн"
                subtitle="Закажите эвакуатор в Минске по выгодной цене – быстро, надёжно и круглосуточно! Без скрытых платежей!"
            />
            <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="w-full py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">Как работает калькулятор</h2>
                        <p className="text-gray-700">
                            Просто выберите тип транспорта, введите расстояние и выберите тип эвакуатора. Система сразу покажет примерную стоимость.
                        </p>
                        <p className="text-gray-500 text-sm">
                            Итоговая цена может зависеть от условий погрузки, времени суток, погодных условий и удалённости региона.
                        </p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl shadow">
                        <p className="text-xl font-semibold mb-4 text-center">Калькулятор</p>
                        <PricingCalculator />
                    </div>
                </div>

                {/* Примерные тарифы */}
                <section className="py-12">
                    <h2 className="text-2xl font-bold mb-6 text-center">Типовые тарифы</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[{
                            title: "Эвакуация мототехники",
                            price: "от 60 руб."
                        }, {
                            title: "Легковое авто до 2т",
                            price: "от 70 руб."
                        }, {
                            title: "Легковое авто свыше 2т",
                            price: "от 80 руб."
                        }, {
                            title: "Микроавтобус до 3т",
                            price: "от 110 руб."
                        }, {
                            title: "Микроавтобус свыше 3т",
                            price: "от 150 руб."
                        }, {
                            title: "Эвакуация спецтехники",
                            price: "от 140 руб."
                        }, {
                            title: "Эвакуация джипа / минивена",
                            price: "от 80 руб."
                        }, {
                            title: "С манипулятором",
                            price: "от 250 руб."
                        }, {
                            title: "Надбавка при деформации",
                            price: "60 руб."
                        }, {
                            title: "Надбавка при подвеске (1 колесо)",
                            price: "40 руб."
                        }, {
                            title: "Холостой ход",
                            price: "60 руб."
                        }, {
                            title: "Простой эвакуатора 30 мин",
                            price: "60 руб."
                        }, {
                            title: "Прикуривание авто",
                            price: "50 руб."
                        }, {
                            title: "За пределами МКАД",
                            price: "1.50 руб./км (в обе стороны)"
                        }, {
                            title: "Вытягивание из кювета",
                            price: "договорная"
                        }].map((item, i) => (
                            <div key={i} className="bg-white rounded-lg shadow p-6 text-center">
                                <p className="text-lg font-bold mb-2">{item.title}</p>
                                <p className="text-orange-500 text-xl font-semibold">{item.price}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Преимущества и доверие */}
                <section className="bg-orange-100 rounded-lg shadow px-6 py-12 mt-12 text-center">
                    <p className="text-lg text-gray-800 max-w-3xl mx-auto">
                        Обратившись в <strong>SPASMINSK</strong>, вы можете быть уверены в профессиональной эвакуации. Мы — команда водителей и диспетчеров с современным автопарком, GPS и быстрой связью.
                    </p>
                </section>

                {/* Дополнительный блок с пояснениями */}
                <section className="py-12">
                    <div className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold">Как вызвать эвакуатор в Минске и Беларуси</h2>
                            <p>
                                Уточняйте цену при заказе: она зависит от сложности погрузки, расстояния, типа авто и вида эвакуатора. Чтобы избежать недоразумений, лучше рассчитать стоимость заранее или проконсультироваться.
                            </p>
                            <p>
                                Мы предлагаем оптимальное соотношение «цена – качество». Работая по всей Беларуси, мы обеспечиваем низкие цены благодаря локациям техники в разных районах.
                            </p>
                        </div>
                        <div className="flex justify-center items-start">
                            <img
                                src="https://spasminsk.by/wp-content/uploads/2025/01/jevakuator-v-minske-i-belarusi-e1737964973366.jpg"
                                alt="Эвакуатор в Минске и Беларуси"
                                className="rounded-lg shadow w-full max-w-sm"
                            />
                        </div>
                    </div>
                </section>

                {/* Завершающий CTA */}
                <section className="bg-yellow-100 py-12 px-6 text-center rounded-lg shadow mt-10">
                    <p className="text-2xl font-bold mb-2">Остались вопросы?</p>
                    <p className="mb-4">Позвоните нам или оставьте заявку через форму обратной связи</p>
                    <a href="tel:+375291184848">
                        <Button className="bg-orange-500 text-white px-6 py-3 text-lg rounded-full font-semibold">
                            Заказать эвакуатор
                        </Button>
                    </a>
                </section>
            </div>
        </div>
    );
}
