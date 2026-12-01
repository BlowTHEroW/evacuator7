import { Link } from "react-router-dom";

const links = [
    { to: "/uslugi", label: "Услуги эвакуатора" },
    { to: "/uslugi/evakuaciya-avto", label: "Легковые авто" },
    { to: "/uslugi/evakuaciya-gruzovoy", label: "Грузовые" },
    { to: "/ceny", label: "Стоимость" },
    { to: "/regiony/minsk", label: "Минский район" },
    { to: "/regiony", label: "Регионы" },
    { to: "/rossiya-belarus", label: "Россия — Беларусь" },
    { to: "/info", label: "Статьи" },
    { to: "/contacts", label: "Контакты" },
];

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-4 text-sm">
                    {links.map((item) => (
                        <Link key={item.to} to={item.to} className="hover:text-orange-400">
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <p className="text-sm text-gray-300 mb-2">
                    Эвакуатор в Минске 24/7 ·{" "}
                    <a href="tel:+375291184848" className="hover:text-orange-400">
                        +375 (29) 118-48-48
                    </a>
                </p>
                <p>© {new Date().getFullYear()} Evacuator7. Все права защищены.</p>
            </div>
        </footer>
    );
}
