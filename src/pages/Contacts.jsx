import React from "react";
import { Button } from "@/components/ui/button";
import { Phone, Instagram, Mail, MapPin } from "lucide-react";
import Request from "@/components/Request";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/data/siteConfig";

export default function Contacts() {
  const { legalName, unn, address, phone, phoneLabel, email, social, messengers } = siteConfig;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHeader
        showStats
        title="Срочный вызов эвакуатора — контакты 24/7"
        subtitle="Телефон, мессенджеры и онлайн-заявка. Работаем круглосуточно по Минску и Беларуси."
      />
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs />
        <div className="w-full px-4 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Контакты Evacuator7</h2>
            <div className="border-l-4 border-orange-500 pl-4 space-y-3">
              <p>
                <strong>{legalName}</strong>
                {unn ? (
                  <>
                    <br />
                    <span className="text-gray-600">УНП {unn}</span>
                  </>
                ) : null}
              </p>
              <p className="flex gap-2">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Адрес:</strong>
                  <br />
                  {address.full}
                </span>
              </p>
              <p className="flex gap-2">
                <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Телефон:</strong>
                  <br />
                  <a href={`tel:${phone}`} className="text-orange-600 font-medium hover:underline">
                    {phoneLabel}
                  </a>
                </span>
              </p>
              <p className="flex gap-2">
                <Mail className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>E-mail:</strong>
                  <br />
                  <a href={`mailto:${email}`} className="text-orange-600 font-medium hover:underline">
                    {email}
                  </a>
                </span>
              </p>
              <div>
                <strong>Мессенджеры:</strong>
                <div className="flex flex-wrap gap-3 mt-2">
                  <a
                    href={messengers.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 font-medium hover:underline"
                  >
                    Telegram
                  </a>
                  <a href={messengers.viber} className="text-orange-600 font-medium hover:underline">
                    Viber
                  </a>
                  <a
                    href={messengers.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 font-medium hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
              <p>
                <strong>Instagram:</strong>
                <br />
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 font-medium hover:underline inline-flex items-center gap-1"
                >
                  <Instagram className="w-5 h-5" />
                  @Evacuator7
                </a>
              </p>
            </div>
            <Button
              className="bg-orange-500 text-white rounded-full"
              onClick={() => (window.location.href = `tel:${phone}`)}
            >
              <Phone className="w-4 h-4 mr-2" />
              Позвонить сейчас
            </Button>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl shadow">
            <p className="text-xl font-semibold mb-4 text-center">Оставьте заявку</p>
            <Request />
          </div>
        </div>

        <div className="w-full px-4 md:px-12 pb-12">
          <p className="text-2xl font-semibold mb-4">Мы на карте</p>
          <div className="overflow-hidden rounded-xl shadow-lg w-full h-[400px]">
            <iframe
              src="https://yandex.ru/map-widget/v1/?lang=ru_RU&amp;scroll=true&amp;source=constructor-api&amp;um=constructor%3A054339ba6fcbac47687f5f3919d388ba3d1e34e83d152862beadcd10ab8ab8f2"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              title="Эвакуатор Evacuator7 на карте Минска"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
