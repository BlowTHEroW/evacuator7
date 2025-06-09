import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

const articles = {
    "evacuator-app-vs-browser": {
        title: "Эвакуатор из браузера или приложения: что выбрать?",
        image: "/new/images/info.png",
        readTime: "3 мин. чтения",
        author: "SpasMinsk",
        content: (
            <>
                <p>
                    Современные пользователи все чаще задаются вопросом: что удобнее — вызвать эвакуатор через мобильное приложение или воспользоваться браузерной версией сайта? Оба варианта имеют свои плюсы, и выбор зависит от ваших предпочтений и ситуации.
                </p>

                <h2>Приложение: скорость и автономность</h2>
                <p>
                    Мобильные приложения позволяют в несколько кликов вызвать эвакуатор, отслеживать статус машины и даже сохранять адреса. Однако для этого необходимо установить программу заранее.
                </p>

                <h2>Браузер: не требует установки</h2>
                <p>
                    Браузерный вызов подходит для редких ситуаций. Это удобно, если вы не пользуетесь эвакуацией регулярно. Вы просто заходите на сайт и оставляете заявку, не загружая память телефона.
                </p>

                <h2>Вывод</h2>
                <p>
                    Если вы часто пользуетесь услугами эвакуации — приложение даст больше удобства. В остальных случаях — сайт справится не хуже.
                </p>
            </>
        ),
    },
    // другие статьи можно добавить сюда по такому же шаблону
};

export default function ArticlePage() {
    const { slug } = useParams();
    const article = articles[slug];

    if (!article) {
        return <div className="text-center py-20 text-xl">Статья не найдена</div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold mb-6"
            >
                {article.title}
            </motion.h1>

            <motion.img
                src={article.image}
                alt={article.title}
                className="rounded-lg mb-6 w-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="prose prose-lg max-w-none"
            >
                {article.content}
                <p className="mt-6 text-gray-500 text-sm">
                    Автор: {article.author} · {article.readTime}
                </p>
            </motion.div>
        </div>
    );
}
