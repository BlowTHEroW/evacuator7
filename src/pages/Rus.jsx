import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { motion } from "framer-motion";
import { adminApi } from "@/lib/adminApi";
import { defaultRusPage } from "@/data/defaultRusPage";

const SLUG = "rossiya-belarus";

export default function Rus() {
  const [page, setPage] = useState(defaultRusPage);

  useEffect(() => {
    let alive = true;
    adminApi.pages
      .get(SLUG)
      .then((data) => {
        if (!alive || !data) return;
        setPage({ ...defaultRusPage, ...data });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const phone = page.phone || defaultRusPage.phone;
  const phoneLabel = page.phoneLabel || defaultRusPage.phoneLabel;
  const ctaLabel = page.ctaLabel || defaultRusPage.ctaLabel;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader title={page.title} subtitle={page.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <Breadcrumbs />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="prose prose-lg max-w-none mt-8"
        >
          <div dangerouslySetInnerHTML={{ __html: page.content || "" }} />

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 not-prose">
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-200 shadow-md"
            >
              <Phone className="w-5 h-5 mr-2" />
              {ctaLabel}
            </a>

            <p className="text-gray-600 text-sm">
              Или позвоните напрямую:{" "}
              <a href={`tel:${phone}`} className="text-orange-600 font-semibold hover:underline">
                {phoneLabel}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
