import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import staticServices from "@/data/services";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { adminApi } from "@/lib/adminApi";
import { matchBySlug, activeSorted } from "@/lib/matchBySlug";

export default function Service() {
  const { slug } = useParams();
  const [service, setService] = useState(() => matchBySlug(staticServices, slug));
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setService(matchBySlug(staticServices, slug));
    setChecked(false);

    let alive = true;
    adminApi.services
      .list()
      .then((data) => {
        if (!alive || !Array.isArray(data) || !data.length) return;
        const found = matchBySlug(activeSorted(data), slug);
        if (found) setService(found);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setChecked(true);
      });

    return () => {
      alive = false;
    };
  }, [slug]);

  if (!service && checked) {
    return <div className="text-center py-12">Услуга не найдена</div>;
  }

  if (!service) {
    return <div className="text-center py-12 text-gray-500">Загрузка…</div>;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        title={service.title}
        subtitle="Прибудем за 15 минут. Работаем 24/7 по всей Беларуси."
      />
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />
      </div>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: service.content }}
        />
      </div>
    </div>
  );
}
