import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PricingCalculator from "@/components/PricingCalculator";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { defaultPricing } from "@/data/defaultPricing";
import { adminApi } from "@/lib/adminApi";
import { siteConfig, roadsideHelp } from "@/data/siteConfig";

export default function Pricing() {
  const [tariffs, setTariffs] = useState(defaultPricing);
  const { phone, phoneLabel, commercial } = siteConfig;

  useEffect(() => {
    let alive = true;
    adminApi.pricing
      .list()
      .then((data) => {
        if (!alive || !Array.isArray(data) || !data.length) return;
        const sorted = [...data].sort(
          (a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0)
        );
        setTariffs(sorted);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 w-full">
      <PageHeader
        showStats
        title="Цена эвакуатора в Минске — прозрачный расчёт"
        subtitle={`${commercial.minPriceLabel}, сумма до выезда. За МКАД — ${commercial.mkadKm}. Без скрытых платежей.`}
      />
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto py-8 text-center text-gray-700">
          <p>
            Назовите диспетчеру тип авто, адрес и куда везти — зафиксируем стоимость до подачи.
            Если вводные не меняются, цена на месте не «добирается».
          </p>
        </div>

        <div className="w-full py-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Калькулятор стоимости эвакуатора</h2>
            <p className="text-gray-700">
              Ориентировочный расчёт онлайн. Для точной суммы лучше позвонить — учтём сложность
              погрузки и реальное расстояние.
            </p>
            <ul className="mt-2 mb-2 list-disc px-5 text-gray-700">
              <li>Тип транспорта</li>
              <li>Расстояние</li>
              <li>Тип эвакуатора</li>
            </ul>
            <p className="text-sm text-gray-500">
              В тариф обычно входят подача, погрузка и перевозка по согласованному маршруту.
              Доплаты — только за заранее озвученные сложности (блокировка колёс, кювет и т.п.).
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow">
            <p className="text-xl font-semibold mb-4 text-center">Калькулятор</p>
            <PricingCalculator />
          </div>
        </div>

        <section className="py-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Типовые тарифы</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tariffs.map((item, i) => (
              <div key={item.id || i} className="bg-white rounded-lg shadow p-6 text-center border">
                <p className="text-lg font-bold mb-2">{item.title}</p>
                <p className="text-orange-500 text-xl font-semibold">{item.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 bg-gray-50 rounded-2xl px-4 mb-8">
          <h2 className="text-2xl font-bold text-center mb-6">Автопомощь — если эвакуатор не обязателен</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {roadsideHelp.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 shadow-sm border">
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-orange-500 font-bold mb-2">{item.price}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-8 max-w-3xl mx-auto text-gray-700 space-y-3">
          <h2 className="text-xl font-semibold">Что влияет на цену</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Тип и вес транспорта</li>
            <li>Километраж по городу / за МКАД</li>
            <li>Сложность погрузки (ДТП, заблокированные колёса, кювет, паркинг)</li>
          </ul>
          <p>
            Нужен чек для страховой или документы по эвакуации —{" "}
            <Link
              to="/info/kakie-dokumenty-nuzhny-dlya-ehvakuacii-avto-v-2026-godu"
              className="text-orange-600 hover:underline"
            >
              читайте инструкцию
            </Link>
            .
          </p>
        </section>

        <section className="py-12 px-6 text-center">
          <a href={`tel:${phone}`}>
            <Button className="bg-orange-500 text-white px-6 py-3 text-lg rounded-full font-semibold">
              <Phone className="w-4 h-4 mr-2" />
              Узнать точную цену — {phoneLabel}
            </Button>
          </a>
        </section>
      </div>
    </div>
  );
}
