import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import staticRegions from "@/data/regions";
import { adminApi } from "@/lib/adminApi";
import { matchBySlug, activeSorted } from "@/lib/matchBySlug";

export default function Region() {
  const { slug } = useParams();
  const [region, setRegion] = useState(() => matchBySlug(staticRegions, slug));
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setRegion(matchBySlug(staticRegions, slug));
    setChecked(false);

    let alive = true;
    adminApi.regions
      .list()
      .then((data) => {
        if (!alive || !Array.isArray(data) || !data.length) return;
        const found = matchBySlug(activeSorted(data), slug);
        if (found) setRegion(found);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setChecked(true);
      });

    return () => {
      alive = false;
    };
  }, [slug]);

  if (!region && checked) {
    return <div className="text-center py-12">Регион не найден</div>;
  }

  if (!region) {
    return <div className="text-center py-12 text-gray-500">Загрузка…</div>;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        title={region.title}
        subtitle="Работаем круглосуточно. Прибудем от 15 минут."
      />

      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />

        <div className="max-w-3xl mx-auto py-10">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: region.content }}
          />
        </div>
      </div>
    </div>
  );
}
