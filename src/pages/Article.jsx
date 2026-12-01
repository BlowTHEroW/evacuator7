import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import infoItems from "@/data/infoitems";
import articleContents from "@/data/articleContents";
import { adminApi, mediaUrl } from "@/lib/adminApi";

const EXTRA_META = {
  "evacuator-app-vs-browser": {
    title: "Эвакуатор из браузера или приложения: что выбрать?",
    subtitle: "3 мин. чтения",
    author: "Evacuator7",
    image: "/images/info.jpg",
  },
};

function buildFallback(slug) {
  const html = articleContents[slug];
  if (!html) return null;

  const card = infoItems.find((item) => item.link === `/info/${slug}`);
  const extra = EXTRA_META[slug];
  return {
    title: card?.title || extra?.title || slug,
    image: mediaUrl(card?.image || extra?.image || "/images/info.jpg"),
    author: card?.author || extra?.author || "Evacuator7",
    readTime: card?.subtitle || extra?.subtitle || "",
    contentHtml: html,
  };
}

function fromApiItem(item) {
  const contentHtml = item.content || articleContents[item.slug] || "";
  if (!contentHtml && !item.title) return null;
  return {
    title: item.title,
    image: mediaUrl(item.image || "/images/info.jpg"),
    author: item.author || "Evacuator7",
    readTime: item.subtitle || "",
    contentHtml,
  };
}

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(() => buildFallback(slug));
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setArticle(buildFallback(slug));
    setChecked(false);

    let alive = true;
    adminApi.articles
      .list()
      .then((data) => {
        if (!alive || !Array.isArray(data) || !data.length) return;
        const found = data.find(
          (item) => item.slug === slug && item.isActive !== false
        );
        if (!found) return;
        const mapped = fromApiItem(found);
        if (mapped?.contentHtml) setArticle(mapped);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setChecked(true);
      });

    return () => {
      alive = false;
    };
  }, [slug]);

  if (!article && checked) {
    return (
      <div className="text-center py-20 text-xl font-bold">Статья не найдена</div>
    );
  }

  if (!article) {
    return <div className="text-center py-20 text-gray-500">Загрузка…</div>;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        title={article.title}
        subtitle="Прибудем за 15 минут. Работаем 24/7 по всей Беларуси."
      />
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />
      </div>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <motion.img
          src={article.image}
          alt={article.title}
          className="rounded-lg mb-6 w-full object-cover shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prose prose-lg max-w-none text-gray-800"
        >
          <div dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
          <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-between text-gray-500 text-sm">
            <span>
              Автор: <strong>{article.author}</strong>
            </span>
            <span>{article.readTime}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
