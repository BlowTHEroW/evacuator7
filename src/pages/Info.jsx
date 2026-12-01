import PageHeader from "@/components/PageHeader";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "@/components/Breadcrumbs";
import infoItems from "@/data/infoitems";
import { adminApi, mediaUrl } from "@/lib/adminApi";

function toCard(item) {
  if (item.link) {
    return { ...item, image: mediaUrl(item.image || "/images/info.jpg") };
  }
  return {
    title: item.title,
    subtitle: item.subtitle || "",
    author: item.author || "Evacuator7",
    image: mediaUrl(item.image || "/images/info.jpg"),
    link: `/info/${item.slug}`,
  };
}

export default function Info() {
  const [items, setItems] = useState(() => infoItems.map(toCard));

  useEffect(() => {
    let alive = true;
    adminApi.articles
      .list()
      .then((data) => {
        if (!alive || !Array.isArray(data) || !data.length) return;
        const active = data
          .filter((item) => item.isActive !== false)
          .sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0))
          .map(toCard);
        if (active.length) setItems(active);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        title="Все об эвакуаторах: вызов, цены, советы"
        subtitle="Актуальная информация о вызове эвакуатора и стоимости услуг. Полезные рекомендации для автовладельцев."
      />
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Полезные статьи об эвакуации транспорта
        </h2>
        <div className="max-w-5xl mx-auto px-4 mb-6 text-center">
          <p className="text-lg text-gray-700 leading-relaxed">
            В нашем блоге — только проверенная информация: практические рекомендации и разбор сложных случаев.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.a
              key={item.link || i}
              href={item.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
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
