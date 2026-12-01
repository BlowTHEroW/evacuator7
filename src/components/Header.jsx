import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, PhoneCall, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import staticServices from "@/data/services";
import staticRegions from "@/data/regions";
import { adminApi } from "@/lib/adminApi";
import { activeSorted } from "@/lib/matchBySlug";

function regionNavLabel(region) {
  if (region.menu_title) return region.menu_title;
  return String(region.title || "").replace(/^Эвакуатор\s+/i, "") || region.slug;
}

function toNavServices(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({
    slug: item.slug,
    url: item.url,
    menu_title: item.menu_title || item.title,
  }));
}

function toNavRegions(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({
    slug: item.slug,
    url: item.url,
    label: regionNavLabel(item),
  }));
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState({ services: false, regions: false });
  const [services, setServices] = useState(() => toNavServices(staticServices));
  const [regions, setRegions] = useState(() => toNavRegions(staticRegions));
  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;

    Promise.all([
      adminApi.services.list().catch(() => null),
      adminApi.regions.list().catch(() => null),
    ]).then(([servicesData, regionsData]) => {
      if (!alive) return;
      if (Array.isArray(servicesData) && servicesData.length) {
        setServices(toNavServices(activeSorted(servicesData)));
      }
      if (Array.isArray(regionsData) && regionsData.length) {
        setRegions(toNavRegions(activeSorted(regionsData)));
      }
    });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <header className="sticky top-0 bg-white shadow z-10">
      <div className="p-4 flex justify-between items-center max-w-7xl mx-auto">
        <a href={"/"}>
          <img src="/logo.png" alt="Эвакуатор в Минске — Evacuator7" className="h-10" />
        </a>

        <nav className="hidden md:flex items-center gap-4 relative">
          <Link to="/" className="text-sm font-medium text-gray-700 hover:text-orange-500">
            Главная
          </Link>

          <div className="relative group">
            <button
              onClick={() => navigate("/uslugi")}
              className="flex items-center text-sm font-medium text-gray-700 hover:text-orange-500 py-2 px-1 "
            >
              Услуги эвакуатора <ChevronDown className="ml-1 w-4 h-4" />
            </button>
            <div
              className="absolute left-0 top-full pt-2
                                       invisible opacity-0 group-hover:visible group-hover:opacity-100
                                       transition-opacity duration-200
                                       bg-white border rounded shadow-md z-50 w-max"
            >
              {services.map((item) => (
                <Link
                  key={item.slug}
                  to={`${item.url}`}
                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap"
                >
                  {item.menu_title}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/info" className="text-sm font-medium text-gray-700 hover:text-orange-500">
            Информация
          </Link>

          <div className="relative group">
            <button
              onClick={() => navigate("/regiony")}
              className="flex items-center text-sm font-medium text-gray-700 hover:text-orange-500 py-2 px-1"
            >
              Регионы <ChevronDown className="ml-1 w-4 h-4" />
            </button>
            <div
              className="absolute left-0 top-full pt-2
                                       invisible opacity-0 group-hover:visible group-hover:opacity-100
                                       transition-opacity duration-200
                                       bg-white border rounded shadow-md z-50 w-max"
            >
              {regions.map((item) => (
                <Link
                  key={item.slug}
                  to={item.url}
                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/rossiya-belarus"
            className="text-sm font-medium text-gray-700 hover:text-orange-500"
          >
            Эвакуатор РФ-РБ
          </Link>
          <Link to="/ceny" className="text-sm font-medium text-gray-700 hover:text-orange-500">
            Стоимость
          </Link>
          <Link to="/contacts" className="text-sm font-medium text-gray-700 hover:text-orange-500">
            Контакты
          </Link>
        </nav>

        <div className="hidden md:block">
          <Button
            className="bg-orange-500 text-white px-4 py-2 rounded-full"
            onClick={() => (window.location.href = "tel:+375291184848")}
          >
            <PhoneCall className="mr-2 w-4 h-4" /> Вызвать эвакуатор
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <Link to="/" className="block">
            Главная
          </Link>

          <button
            onClick={() => setDropdown((d) => ({ ...d, services: !d.services }))}
            className="block w-full text-left"
          >
            Услуги <ChevronDown className="inline w-4 h-4" />
          </button>
          {dropdown.services && (
            <div className="ml-4 space-y-1">
              {services.map((item) => (
                <Link key={item.slug} to={`${item.url}`} className="block whitespace-nowrap">
                  {item.menu_title}
                </Link>
              ))}
            </div>
          )}

          <Link to="/info" className="block">
            Информация
          </Link>

          <button
            onClick={() => setDropdown((d) => ({ ...d, regions: !d.regions }))}
            className="block w-full text-left"
          >
            Регионы <ChevronDown className="inline w-4 h-4" />
          </button>
          {dropdown.regions && (
            <div className="ml-4 space-y-1">
              {regions.map((item) => (
                <Link key={item.slug} to={item.url} className="block whitespace-nowrap">
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <Link to="/rossiya-belarus" className="block">
            Эвакуатор РФ-РБ
          </Link>
          <Link to="/ceny" className="block">
            Стоимость
          </Link>
          <Link to="/contacts" className="block">
            Контакты
          </Link>

          <Button
            className="mt-4 w-full bg-orange-500 text-white py-2 rounded-full flex justify-center items-center"
            onClick={() => (window.location.href = "tel:+375291184848")}
          >
            <PhoneCall className="mr-2 w-4 h-4" /> Вызвать эвакуатор
          </Button>
        </div>
      )}
    </header>
  );
}
