import { Link } from "react-router-dom";
import { siteConfig } from "@/data/siteConfig";

const links = [
  { to: "/uslugi", label: "Услуги эвакуатора" },
  { to: "/uslugi/evakuaciya-avto", label: "Легковые авто" },
  { to: "/uslugi/evakuaciya-gruzovoy", label: "Грузовые" },
  { to: "/ceny", label: "Стоимость" },
  { to: "/regiony/minsk", label: "Минск и район" },
  { to: "/regiony", label: "Регионы" },
  { to: "/rossiya-belarus", label: "Россия — Беларусь" },
  { to: "/info", label: "Статьи" },
  { to: "/contacts", label: "Контакты" },
];

export default function Footer() {
  const { brand, legalName, unn, phone, phoneLabel, email, address, messengers, social } =
    siteConfig;

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid gap-8 md:grid-cols-3 text-sm">
        <div className="space-y-2">
          <p className="text-lg font-semibold">{brand}</p>
          <p className="text-gray-300">Эвакуатор в Минске и по Беларуси 24/7</p>
          <p className="text-gray-400 pt-2">{legalName}</p>
          {unn ? <p className="text-gray-400">УНП {unn}</p> : null}
          <p className="text-gray-400">{address.full}</p>
        </div>

        <div>
          <p className="font-semibold mb-3">Разделы</p>
          <nav className="flex flex-col gap-2 text-gray-300">
            {links.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-orange-400 w-fit">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-2">
          <p className="font-semibold mb-3">Связь</p>
          <p>
            <a href={`tel:${phone}`} className="text-orange-400 font-semibold text-base hover:underline">
              {phoneLabel}
            </a>
          </p>
          <p>
            <a href={`mailto:${email}`} className="text-gray-300 hover:text-orange-400">
              {email}
            </a>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={messengers.telegram} className="hover:text-orange-400" target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a href={messengers.viber} className="hover:text-orange-400">
              Viber
            </a>
            <a href={messengers.whatsapp} className="hover:text-orange-400" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a
              href={social.instagram}
              className="hover:text-orange-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <p className="text-gray-500 pt-4">
            © {new Date().getFullYear()} {brand}. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
