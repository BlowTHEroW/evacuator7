import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  PhoneCall,
  Clock,
  MapPin,
  Truck,
  MessageCircle,
  Coins,
  FileCheck,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import Request from "@/components/Request";
import PageHeader from "@/components/PageHeader";
import { faqItems } from "@/data/faq";
import {
  siteConfig,
  minskDistricts,
  minskMicrodistricts,
  roadsideHelp,
} from "@/data/siteConfig";
import { defaultPricing } from "@/data/defaultPricing";

const previewTariffs = defaultPricing.slice(0, 6);

export default function Home() {
  const { phone, phoneLabel, commercial, messengers } = siteConfig;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        showStats
        title="Эвакуатор в Минске круглосуточно"
        subtitle={`Вызов эвакуатора 24/7: подача ${commercial.etaCity}, цена ${commercial.minPriceLabel} — фиксируем до выезда. Минск, область и вся Беларусь.`}
      />

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-3 -mt-5 relative z-10 mb-8">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 bg-white shadow-md border px-4 py-2 rounded-full text-sm font-semibold hover:border-orange-400"
          >
            <PhoneCall className="w-4 h-4 text-orange-500" />
            {phoneLabel}
          </a>
          <a
            href={messengers.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white shadow-md border px-4 py-2 rounded-full text-sm font-semibold hover:border-orange-400"
          >
            Telegram
          </a>
          <a
            href={messengers.viber}
            className="inline-flex items-center gap-2 bg-white shadow-md border px-4 py-2 rounded-full text-sm font-semibold hover:border-orange-400"
          >
            Viber
          </a>
          <a
            href={messengers.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white shadow-md border px-4 py-2 rounded-full text-sm font-semibold hover:border-orange-400"
          >
            WhatsApp
          </a>
        </div>

        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-lg text-gray-700 leading-relaxed">
            Нужен эвакуатор в Минске после ДТП, поломки или для доставки на СТО — Evacuator7 выезжает
            круглосуточно. Называем точную стоимость до подачи, работаем по городу, за МКАД и по всей Беларуси.
          </p>
        </div>

        <section className="py-10 grid gap-6 sm:grid-cols-2">
          {[
            {
              icon: <Coins className="w-6 h-6 text-orange-500 mb-2" />,
              title: `Цена ${commercial.minPriceLabel}`,
              desc: "Сумма известна до выезда. Без скрытых доплат при неизменных вводных.",
            },
            {
              icon: <Clock className="w-6 h-6 text-orange-500 mb-2" />,
              title: `Подача ${commercial.etaShort}`,
              desc: "Дежурные машины по Минску и области. Среднее время 15–30 минут.",
            },
            {
              icon: <Shield className="w-6 h-6 text-orange-500 mb-2" />,
              title: "Чек для страховой",
              desc: "Оформляем документы для страхового случая и прозрачную оплату.",
            },
            {
              icon: <Truck className="w-6 h-6 text-orange-500 mb-2" />,
              title: "Парк под любую задачу",
              desc: "Платформа, лебёдка, манипулятор — легковые, джипы, микроавтобусы, спецтехника.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card>
                <CardContent className="p-6 flex flex-col items-start">
                  {item.icon}
                  <p className="text-xl font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        <section className="py-10">
          <h2 className="text-2xl font-bold text-center mb-3">Цены на эвакуатор в Минске</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            Базовые тарифы для ориентира. Итог зависит от типа ТС, километража и сложности погрузки —
            диспетчер фиксирует цену до выезда.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {previewTariffs.map((item) => (
              <div key={item.title} className="border rounded-lg p-4 text-center bg-white shadow-sm">
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-orange-500 text-lg font-bold">{item.price}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            За МКАД: {commercial.mkadKm}
          </p>
          <div className="text-center mt-6">
            <Button asChild className="bg-orange-500 text-white px-6 py-2 rounded-full">
              <Link to="/ceny">Полный прайс и калькулятор</Link>
            </Button>
          </div>
        </section>

        <section className="py-12 bg-white">
          <h2 className="text-2xl font-bold text-center mb-8">Популярные услуги</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Эвакуация легкового авто", link: "/uslugi/evakuaciya-avto" },
              { title: "Эвакуация грузового авто", link: "/uslugi/evakuaciya-gruzovoy" },
              { title: "Эвакуация мотоцикла", link: "/uslugi/evakuaciya-motocikla" },
              { title: "Эвакуатор с манипулятором", link: "/uslugi/evakuaciya-s-manipulyatorom" },
            ].map((item, i) => (
              <motion.div
                key={item.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center h-full">
                    <Truck className="w-8 h-8 text-orange-500 mb-2" />
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <Link to={item.link} className="mt-auto text-orange-500 font-medium hover:underline">
                      Подробнее →
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-12 bg-gray-50 rounded-2xl px-4">
          <h2 className="text-2xl font-bold text-center mb-3">Автопомощь на дороге</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            Не всегда нужен полный эвакуатор — часто хватает помощи на месте. Уточните у диспетчера,
            что быстрее и выгоднее в вашей ситуации.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {roadsideHelp.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 shadow-sm border">
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-orange-500 font-bold mb-2">{item.price}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <a href={`tel:${phone}`} className="text-orange-600 font-semibold hover:underline">
              Уточнить по телефону {phoneLabel}
            </a>
          </div>
        </section>

        <section id="rayony-minska" className="py-12">
          <h2 className="text-2xl font-bold text-center mb-3">Эвакуатор по районам Минска</h2>
          <p className="text-center text-gray-600 mb-6 max-w-3xl mx-auto">
            Выезжаем во все районы и крупные микрорайоны города. Подробнее о работе в Минске и районе — на{" "}
            <Link to="/regiony/minsk" className="text-orange-600 hover:underline">
              странице Минска
            </Link>
            .
          </p>
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold text-gray-500 mb-2">Районы</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {minskDistricts.map((name) => (
                <Link
                  key={name}
                  to="/regiony/minsk"
                  className="text-sm px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 hover:bg-orange-100"
                >
                  {name}
                </Link>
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
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold text-center mb-8">Наша техника в работе</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {Array.from({ length: 10 }, (_, i) => {
              const n = String(i + 1).padStart(2, "0");
              return (
                <motion.img
                  key={n}
                  src={`/images/fleet/fleet-${n}.jpg`}
                  alt={`Эвакуатор Evacuator7 в Минске — фото работы ${i + 1}`}
                  className="w-full h-36 md:h-44 object-cover rounded-lg"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                />
              );
            })}
          </div>
        </section>

        <section className="py-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="border rounded-xl p-6 bg-white shadow-sm">
            <FileCheck className="w-6 h-6 text-orange-500 mb-3" />
            <h2 className="text-xl font-semibold mb-2">Документы и страховая</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Для эвакуации обычно нужны техпаспорт, удостоверение личности и права. После ДТП желательна
              справка/протокол. Выдаём документы для страховой.
            </p>
            <Link
              to="/info/kakie-dokumenty-nuzhny-dlya-ehvakuacii-avto-v-2026-godu"
              className="text-orange-600 font-medium hover:underline text-sm"
            >
              Подробнее о документах →
            </Link>
          </div>
          <div className="border rounded-xl p-6 bg-white shadow-sm">
            <MapPin className="w-6 h-6 text-orange-500 mb-3" />
            <h2 className="text-xl font-semibold mb-2">Работаем не только по Минску</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Минская область, областные центры и трассы РБ. Междугородние рейсы и направление Россия–Беларусь.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link to="/regiony" className="text-orange-600 font-medium hover:underline">
                Регионы →
              </Link>
              <Link to="/rossiya-belarus" className="text-orange-600 font-medium hover:underline">
                РФ–РБ →
              </Link>
            </div>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="py-10 bg-white text-center"
        >
          <p className="text-2xl font-semibold mb-4">Оставьте заявку</p>
          <Request />
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="py-10 bg-gray-50"
        >
          <h2 className="text-2xl font-semibold text-center mb-6">Отзывы клиентов</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                text: "Очень быстро приехали, забрали машину и отвезли в сервис. Цену назвали сразу — совпала.",
                author: "Ирина К., Минск",
              },
              {
                text: "Профессиональный подход, честная цена. Рекомендую!",
                author: "Алексей П., Борисов",
              },
            ].map((review, i) => (
              <motion.div
                key={review.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <MessageCircle className="w-5 h-5 text-orange-500 mb-2" />
                    <p className="text-sm text-gray-700">{review.text}</p>
                    <p className="text-xs text-gray-500 mt-2">— {review.author}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <section className="py-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-6">Частые вопросы об эвакуаторе</h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="rounded-lg border border-gray-200 p-4 text-left">
                <summary className="font-medium cursor-pointer">{item.question}</summary>
                <p className="mt-2 text-gray-700">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
