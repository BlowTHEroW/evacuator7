import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Instagram  } from "lucide-react";
import Request from "@/components/Request";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Contacts() {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Вступительный блок */}
            <PageHeader
                title="Срочный вызов эвакуатора – контакты службы 24/7"
                subtitle="Телефон, адрес и онлайн-заявка для вызова эвакуатора. Работаем 24/7 по Минску и Беларуси."
            />
            <div className="max-w-7xl mx-auto px-4">
                <Breadcrumbs />
                {/* Контент: 2 колонки */}
                <div className="w-full px-4 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    {/* Левая колонка — контакты */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">Контакты</h2>
                        <div className="border-l-4 border-orange-500 pl-4 space-y-2">
                            <p><strong>ИП Журавский С.В.</strong></p>
                            <p><strong>Адрес:</strong><br /> Республика Беларусь, г. Минск, улица Могилевская, д.4</p>
                            <p><strong>Телефон:</strong><br /> <a href="tel:+375291184848" className="text-orange-600 font-medium hover:underline">+375 (29) 118-48-48</a></p>
                            <p><strong>E-mail:</strong><br /> <a href="mailto:Evacuator7@yandex.by" className="text-orange-600 font-medium hover:underline">Evacuator7@yandex.by</a></p>
                            <p><strong>Instagram:</strong><br />
                                <a
                                    href="https://instagram.com/Evacuator7"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-orange-600 font-medium hover:underline flex items-center gap-1"
                                >
                                    <Instagram className="w-5 h-5 text-orange-600" />
                                    @Evacuator7
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* Правая колонка — форма */}
                    <div className="bg-gray-50 p-6 rounded-xl shadow">
                        <p className="text-xl font-semibold mb-4 text-center">Оставьте заявку</p>
                        <Request />
                    </div>
                </div>

                {/* Карта */}
                <div className="w-full px-4 md:px-12 pb-12">
                    <p className="text-2xl font-semibold mb-4">Мы на карте</p>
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
        </div>
    );
}
