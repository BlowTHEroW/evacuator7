import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PhoneCall, Clock, MapPin, Truck, MessageCircle, Coins, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Request from "@/components/Request";
import PageHeader from "@/components/PageHeader";
import { faqItems } from "@/data/faq";

export default function Home() {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            <PageHeader
                title="Эвакуатор в Минске круглосуточно"
                subtitle="Вызов эвакуатора в Минске — быстро, недорого, 24/7! Прибудем за 15 минут, любые автомобили, фиксированные цены — звоните прямо сейчас!"
            />

            <div className="max-w-7xl mx-auto px-4">
                <div className="max-w-5xl mx-auto px-4 mt-6 text-center">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Когда вам срочно нужен эвакуатор в Минске, важно выбрать надёжного исполнителя с прозрачными условиями.
                        Evacuator7 выезжает 24/7 по Минску и Минской области: ДТП, поломка, доставка на СТО.
                        Мы предлагаем не просто буксировку, а полный комплекс услуг с гарантией безопасности вашего автомобиля.
                    </p>
                </div>
                <section className="py-10 grid gap-6 sm:grid-cols-2">
                    {[{
                        icon: <Truck className="w-6 h-6 text-orange-500 mb-2" />,
                        title: "Более 10 машин в парке",
                        desc: "Эвакуаторы, манипуляторы, краны и спецтехника для любых ситуаций."
                    }, {
                        icon: <Clock className="w-6 h-6 text-orange-500 mb-2" />,
                        title: "Круглосуточная помощь",
                        desc: "Работаем 24/7 без выходных. Выезд от 15 минут по Минску и области."
                    }, {
                        icon: <MapPin className="w-6 h-6 text-orange-500 mb-2" />,
                        title: "Работаем по всей Беларуси",
                        desc: "Гарантируем выгодную стоимость и оперативность в любом регионе."
                    },{
                        icon: <Coins className="w-6 h-6 text-orange-500 mb-2" />,
                        title: "Фиксированная цена",
                        desc: "Цена известна заранее и не меняется после выезда. Никаких скрытых платежей."
                    }].map((item, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.2 }}>
                            <Card>
                                <CardContent className="p-6 flex flex-col items-start">
                                    {item.icon}
                                    <p className="text-xl font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </section>
                <div className="max-w-5xl mx-auto px-4 mt-6 text-center">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        С нами ваш автомобиль в надёжных руках! Мы ценим время клиентов и делаем всё, чтобы эвакуация прошла максимально быстро и без лишних хлопот. Наши опытные водители аккуратно и безопасно доставят ваш автомобиль в нужное место, а современная спецтехника позволяет работать даже в сложных дорожных условиях.
                    </p>
                </div>

                <section className="py-12 bg-white">
                    <h2 className="text-2xl font-bold text-center mb-8">Популярные услуги</h2>

                    <div className="max-w-5xl mx-auto px-4 mt-6 mb-8 text-center">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            В любой ситуации на дороге мы готовы помочь! Наш эвакуатор в Минске оказывает полный
                            комплекс услуг по транспортировке автомобилей 24 часа в сутки. Мы работаем с любыми видами
                            транспортных средств и оперативно решаем даже самые сложные задачи.
                            </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[{
                            title: "Эвакуация легкового авто",
                            link: "/uslugi/evakuaciya-avto",
                            icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
                        }, {
                            title: "Эвакуация грузового авто",
                            link: "/uslugi/evakuaciya-gruzovoy",
                            icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
                        }, {
                            title: "Эвакуация мотоцикла",
                            link: "/uslugi/evakuaciya-motocikla",
                            icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
                        }, {
                            title: "Эвакуатор с манипулятором",
                            link: "/uslugi/evakuaciya-s-manipulyatorom",
                            icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
                        }].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.2 }}
                            >
                                <Card className="hover:shadow-lg transition-shadow">
                                    <CardContent className="p-6 flex flex-col items-center text-center">
                                        {item.icon}
                                        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                        <Link to={item.link} className="mt-auto text-orange-500 font-medium hover:underline">
                                            Подробнее →
                                        </Link>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="py-12">
                    <h2 className="text-2xl font-bold text-center mb-8">Наша техника в работе</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {Array.from({ length: 10 }, (_, i) => {
                            const n = String(i + 1).padStart(2, "0");
                            return (
                                <motion.img
                                    key={n}
                                    src={`/images/fleet/fleet-${n}.jpg`}
                                    alt={`Эвакуатор Evacuator7 — фото ${i + 1}`}
                                    className="w-full h-36 md:h-44 object-cover rounded-lg"
                                    loading="lazy"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.35, delay: i * 0.04 }}
                                />
                            );
                        })}
                    </div>
                </section>

                <div className="max-w-5xl mx-auto px-4 mb-8 text-center">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Не нашли нужную услугу? Звоните – наш диспетчер подберёт оптимальное решение для вашего случая! Мы располагаем современным парком спецтехники и готовы помочь в любой ситуации на дорогах. Наша команда работает круглосуточно, гарантируя оперативность и надёжность.
                    </p>
                </div>

                <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="bg-gray-100 py-10 text-center">
                    <h2 className="text-2xl font-semibold mb-4">Стоимость эвакуации</h2>
                    <p className="text-gray-700 mb-2">Цена зависит от расстояния, типа авто и сложности погрузки. Минимальная стоимость – от 100 руб. Уточнить детали можно нажав на кнопку ниже ↓</p>
                    <Button asChild className="bg-orange-500 text-white px-6 py-2 rounded-full">
                        <Link to="/ceny">Узнать больше</Link>
                    </Button>
                </motion.section>

                <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="py-10 bg-white text-center">
                    <p className="text-2xl font-semibold mb-4">Оставьте заявку</p>
                    <Request />
                </motion.section>

                <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="py-10 bg-gray-50">
                    <h2 className="text-2xl font-semibold text-center mb-6">Отзывы клиентов</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[{
                            text: "Очень быстро приехали, забрали машину и отвезли в сервис. Спасибо!",
                            author: "Ирина К., Минск"
                        }, {
                            text: "Профессиональный подход, честная цена. Рекомендую!",
                            author: "Алексей П., Борисов"
                        }].map((review, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}>
                                <Card>
                                    <CardContent className="p-4">
                                        <MessageCircle className="w-5 h-5 text-orange-500 mb-2" />
                                        <p className="text-sm text-gray-700">{review.text}</p>
                                        <p className="text-xs text-gray-500 mt-2">— {review.author}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                <section className="py-12 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-semibold text-center mb-6">Частые вопросы об эвакуаторе</h2>
                    <div className="space-y-4">
                        {faqItems.map((item) => (
                            <details key={item.question} className="rounded-lg border border-gray-200 p-4 text-left">
                                <summary className="font-medium cursor-pointer">{item.question}</summary>
                                <p className="mt-2 text-gray-700">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
