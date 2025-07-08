import PageHeader from "@/components/PageHeader";
import React from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "@/components/Breadcrumbs";

const infoItems = [
    {
        title: "Эвакуатор из браузера или приложения: что выбрать?",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/evacuator-app-vs-browser",
    },
    {
        title: "Топ 5 ситуаций, когда без эвакуатора не обойтись",
        subtitle: "4 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/top-5-situations",
    },
    {
        title: "Будущее эвакуации: технологии и автоматизация",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/future-of-evacuation",
    },
    {
        title: "Эвакуатор из браузера или приложения: что выбрать?",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/evacuator-app-vs-browser",
    },
    {
        title: "Топ 5 ситуаций, когда без эвакуатора не обойтись",
        subtitle: "4 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/top-5-situations",
    },
    {
        title: "Будущее эвакуации: технологии и автоматизация",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/future-of-evacuation",
    },
    {
        title: "Эвакуатор из браузера или приложения: что выбрать?",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "article",
    },
    {
        title: "Топ 5 ситуаций, когда без эвакуатора не обойтись",
        subtitle: "4 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/top-5-situations",
    },
    {
        title: "Будущее эвакуации: технологии и автоматизация",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/future-of-evacuation",
    },
    {
        title: "Эвакуатор из браузера или приложения: что выбрать?",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/evacuator-app-vs-browser",
    },
    {
        title: "Топ 5 ситуаций, когда без эвакуатора не обойтись",
        subtitle: "4 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/top-5-situations",
    },
    {
        title: "Будущее эвакуации: технологии и автоматизация",
        subtitle: "3 мин. чтения",
        author: "SpasMinsk",
        image: "/images/info.png",
        link: "/info/future-of-evacuation",
    },
];

export default function Info() {

  return (
      <div className="min-h-screen bg-white text-gray-900">
          <PageHeader
              title="Эвакуатор в Минске от 60 руб."
              subtitle="Прибудем за 15 минут. Работаем 24/7 по всей Беларуси."
          />
          <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
          <div className="max-w-7xl mx-auto px-4 py-12">
              <h2 className="text-3xl font-bold mb-8 text-center">Полезная информация</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {infoItems.map((item, i) => (
                      <motion.a
                          key={i}
                          href={item.link}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.1 }}
                          className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
                      >
                          <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-40 object-cover"
                          />
                          <div className="p-4 flex-1 flex flex-col justify-between">
                              <p className="font-semibold text-base mb-2">{item.title}</p>
                              <div className="text-sm text-gray-500 mt-auto">
                                  <span className="block">Автор: {item.author}</span>
                                  <span>{item.subtitle}</span>
                              </div>
                          </div>
                      </motion.a>
                  ))}
              </div>
          </div>
    </div>
  );
}
