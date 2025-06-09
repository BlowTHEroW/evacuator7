import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import Request from "@/components/Request";

export default function Contacts() {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Вступительный блок */}
            <motion.section
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6}}
                className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
            >
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Эвакуатор в Минске от 60 руб.</h1>
                <p className="text-lg md:text-xl">Прибудем за 15 минут. Работаем 24/7 по всей Беларуси.</p>
                <Button className="mt-6 bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg shadow">
                    <Phone className="mr-2"/> Срочный вызов
                </Button>
            </motion.section>

            {/* Контент: 2 колонки */}
            <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                {/* Левая колонка — контакты */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">Контакты</h2>
                    <div className="border-l-4 border-orange-500 pl-4 space-y-2">
                        <p><strong>ИП Журавский С.В.</strong></p>
                        <p><strong>Адрес:</strong><br/> Республика Беларусь, г. Минск, улица Могилевская, д.4</p>
                        <p><strong>Телефон:</strong><br/> <a href="tel:+375291184848"
                                                             className="text-orange-600 font-medium hover:underline">+375
                            (29) 118-48-48</a></p>
                        <p><strong>E-mail:</strong><br/> <a href="mailto:spasminsk@yandex.by"
                                                            className="text-orange-600 font-medium hover:underline">spasminsk@yandex.by</a>
                        </p>
                        <p>
                            <strong>Instagram:</strong><br />
                            <a
                                href="https://instagram.com/spasminsk" // ← замени на реальную ссылку
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-600 font-medium hover:underline flex items-center gap-1"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.24 2.428.402a4.92 4.92 0 011.675 1.09 4.92 4.92 0 011.09 1.675c.162.458.346 1.258.402 2.428.058 1.266.07 1.645.07 4.849s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.402 2.428a4.918 4.918 0 01-1.09 1.675 4.918 4.918 0 01-1.675 1.09c-.458.162-1.258.346-2.428.402-1.266.058-1.645.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.428-.402a4.92 4.92 0 01-1.675-1.09 4.92 4.92 0 01-1.09-1.675c-.162-.458-.346-1.258-.402-2.428C2.175 15.748 2.163 15.368 2.163 12s.012-3.584.07-4.85c.056-1.17.24-1.97.402-2.428a4.92 4.92 0 011.09-1.675 4.92 4.92 0 011.675-1.09c.458-.162 1.258-.346 2.428-.402C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.012 7.052.07 5.78.128 4.73.322 3.837.641a7.078 7.078 0 00-2.61 1.678A7.078 7.078 0 00.641 4.93C.322 5.823.128 6.873.07 8.145.012 9.426 0 9.835 0 12c0 2.165.012 2.574.07 3.855.058 1.272.252 2.322.571 3.215a7.08 7.08 0 001.678 2.61 7.08 7.08 0 002.61 1.678c.893.319 1.943.513 3.215.571C8.332 23.988 8.741 24 12 24c3.259 0 3.668-.012 4.948-.07 1.272-.058 2.322-.252 3.215-.571a7.08 7.08 0 002.61-1.678 7.08 7.08 0 001.678-2.61c.319-.893.513-1.943.571-3.215.058-1.281.07-1.69.07-3.855 0-2.165-.012-2.574-.07-3.855-.058-1.272-.252-2.322-.571-3.215a7.078 7.078 0 00-1.678-2.61 7.078 7.078 0 00-2.61-1.678c-.893-.319-1.943-.513-3.215-.571C15.668.012 15.259 0 12 0z"
                                    />
                                    <path
                                        d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8z"
                                    />
                                    <circle cx="18.406" cy="5.594" r="1.44" />
                                </svg>
                                @spasminsk
                            </a>
                        </p>
                    </div>
                </div>

                {/* Правая колонка — форма */}
                <div className="bg-gray-50 p-6 rounded-xl shadow">
                    <h3 className="text-xl font-semibold mb-4 text-center">Оставьте заявку</h3>
                    <Request/>
                </div>
            </div>
            <div className="max-w-6xl mx-auto px-6 pb-12">
                <h3 className="text-2xl font-semibold mb-4">Мы на карте</h3>
                <div className="overflow-hidden rounded-xl shadow-lg w-full h-[400px]">
                    <iframe
                        src="https://yandex.ru/map-widget/v1/?lang=ru_RU&amp;scroll=true&amp;source=constructor-api&amp;um=constructor%3A054339ba6fcbac47687f5f3919d388ba3d1e34e83d152862beadcd10ab8ab8f2"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        allowFullScreen
                        title="Карта"
                    ></iframe>
                </div>
            </div>

        </div>
    );
}
