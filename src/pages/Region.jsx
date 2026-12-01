import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import staticRegions from "@/data/regions";
import { adminApi } from "@/lib/adminApi";
import { matchBySlug, activeSorted } from "@/lib/matchBySlug";
import { minskDistricts, minskMicrodistricts, siteConfig } from "@/data/siteConfig";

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
        showStats
        title={region.title}
        subtitle={`Работаем круглосуточно. Подача ${siteConfig.commercial.etaShort}, цена ${siteConfig.commercial.minPriceLabel}.`}
      />

      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />

        <div className="max-w-3xl mx-auto py-10">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: region.content }}
          />

          {(region.slug === "minsk" || slug === "minsk") && (
            <section id="rayony" className="mt-12 not-prose">
              <h2 className="text-2xl font-bold mb-3">Районы и микрорайоны Минска</h2>
              <p className="text-gray-700 mb-6">
                Эвакуатор выезжает по всему городу: от центра до удалённых микрорайонов. Назовите
                ориентир диспетчеру — направим ближайшую машину.
              </p>
              <p className="text-sm font-semibold text-gray-500 mb-2">Административные районы</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {minskDistricts.map((name) => (
                  <span
                    key={name}
                    className="text-sm px-3 py-1.5 rounded-full bg-orange-50 text-orange-800"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="text-sm font-semibold text-gray-500 mb-2">Микрорайоны</p>
              <div className="flex flex-wrap gap-2">
                {minskMicrodistricts.map((name) => (
                  <span
                    key={name}
                    className="text-sm px-3 py-1.5 rounded-full bg-gray-100 text-gray-700"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
