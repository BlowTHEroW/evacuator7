import React from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";

export default function PageHeader({ title, subtitle, showStats = false }) {
  const { phone, phoneLabel, commercial } = siteConfig;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
    >
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{title}</h1>
      <p className="text-lg max-w-3xl mx-auto">{subtitle}</p>

      {showStats && (
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            {commercial.minPriceLabel}
          </span>
          <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            Подача {commercial.etaShort}
          </span>
          <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            {commercial.workHours}
          </span>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button
          className="bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg hover:bg-orange-50"
          onClick={() => (window.location.href = `tel:${phone}`)}
        >
          <Phone className="w-5 h-5 mr-2" />
          Срочный вызов
        </Button>
        <a
          href={`tel:${phone}`}
          className="text-white/95 font-semibold hover:underline text-lg"
        >
          {phoneLabel}
        </a>
      </div>
    </motion.section>
  );
}
