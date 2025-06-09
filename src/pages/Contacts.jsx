import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Instagram  } from "lucide-react";
import Request from "@/components/Request";

export default function Contacts() {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Вступительный блок */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
            >
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Эвакуатор в Минске от 60 руб.</h1>
                <p className="text-lg md:text-xl">Прибудем за 15 минут. Работаем 24/7 по всей Беларуси.</p>
                <Button className="mt-6 bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg shadow">
                    <Phone className="mr-2" /> Срочный вызов
                </Button>
            </motion.section>

            {/* Контент: 2 колонки */}
            <div className="w-full px-4 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                {/* Левая колонка — контакты */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">Контакты</h2>
                    <div className="border-l-4 border-orange-500 pl-4 space-y-2">
                        <p><strong>ИП Журавский С.В.</strong></p>
                        <p><strong>Адрес:</strong><br /> Республика Беларусь, г. Минск, улица Могилевская, д.4</p>
                        <p><strong>Телефон:</strong><br /> <a href="tel:+375291184848" className="text-orange-600 font-medium hover:underline">+375 (29) 118-48-48</a></p>
                        <p><strong>E-mail:</strong><br /> <a href="mailto:spasminsk@yandex.by" className="text-orange-600 font-medium hover:underline">spasminsk@yandex.by</a></p>
                        <p><strong>Instagram:</strong><br />
                            <a
                                href="https://instagram.com/spasminsk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-600 font-medium hover:underline flex items-center gap-1"
                            >
                                <Instagram className="w-5 h-5 text-orange-600" />
                                @spasminsk
                            </a>
                        </p>
                    </div>
                </div>

                {/* Правая колонка — форма */}
                <div className="bg-gray-50 p-6 rounded-xl shadow">
                    <h3 className="text-xl font-semibold mb-4 text-center">Оставьте заявку</h3>
                    <Request />
                </div>
            </div>

            {/* Карта */}
            <div className="w-full px-4 md:px-12 pb-12">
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
