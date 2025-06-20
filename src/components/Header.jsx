import React, { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import {Menu, X, PhoneCall, ChevronDown, Truck, Clock, MapPin, Phone} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdown, setDropdown] = useState({ services: false, regions: false });
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 bg-white shadow z-10">
            <div className="p-4 flex justify-between items-center max-w-7xl mx-auto">
                <img src="/logo.png" alt="SpasMinsk Logo" className="h-10"/>

                <nav className="hidden md:flex items-center gap-4 relative">
                    <Link to="/" className="text-sm font-medium text-gray-700 hover:text-orange-500">Главная</Link>

                    <div className="relative group">
                        <button onClick={() => navigate("/services")}  className="flex items-center text-sm font-medium text-gray-700 hover:text-orange-500 py-2 px-1 ">
                            Услуги эвакуатора <ChevronDown className="ml-1 w-4 h-4" />
                        </button>
                        <div
                            className="absolute left-0 top-full pt-2
                                       invisible opacity-0 group-hover:visible group-hover:opacity-100
                                       transition-opacity duration-200
                                       bg-white border rounded shadow-md z-50 w-max">
                            <Link to="/services/evakuator-legkovoy"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Легковые автомобили</Link>
                            <Link to="/services/evacuation"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Микроавтобусы</Link>
                            <Link to="/services/evacuation"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Внедорожники</Link>
                            <Link to="/services/evacuation"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Спецтехника</Link>
                            <Link to="/services/evacuation"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Мотоциклы</Link>
                            <Link to="/services/repair"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Автобусы</Link>
                            <Link to="/services/transport"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Фуры</Link>
                            <Link to="/services/transport"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Грузовой</Link>
                            <Link to="/services/transport"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">С манипулятором</Link>
                        </div>
                    </div>

                    <Link to="/info"
                          className="text-sm font-medium text-gray-700 hover:text-orange-500">Информация</Link>

                    <div className="relative group">
                        <button onClick={() => navigate("/regions")} className="flex items-center text-sm font-medium text-gray-700 hover:text-orange-500 py-2 px-1">
                            Регионы <ChevronDown className="ml-1 w-4 h-4" />
                        </button>
                        <div
                            className="absolute left-0 top-full pt-2
                                       invisible opacity-0 group-hover:visible group-hover:opacity-100
                                       transition-opacity duration-200
                                       bg-white border rounded shadow-md z-50 w-max">
                            <Link to="/regions/minsk"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Минский район</Link>
                            <Link to="/regions/brest"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Брест и область</Link>
                            <Link to="/regions/gomel"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Гомель и область</Link>
                            <Link to="/regions/gomel"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Витебск и область</Link>
                            <Link to="/regions/gomel"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Гродно и область</Link>
                            <Link to="/regions/gomel"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Могилев и область</Link>
                            <Link to="/regions/gomel"
                                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">Минская область</Link>
                        </div>
                    </div>

                    <Link to="/pricing"
                          className="text-sm font-medium text-gray-700 hover:text-orange-500">Стоимость</Link>
                    <Link to="/contacts"
                          className="text-sm font-medium text-gray-700 hover:text-orange-500">Контакты</Link>
                </nav>

                <div className="hidden md:block">
                    <Button className="bg-orange-500 text-white px-4 py-2 rounded-full"
                            onClick={() => window.location.href = "tel:+375291184848"}>
                        <PhoneCall className="mr-2 w-4 h-4"/> Вызвать эвакуатор
                    </Button>
                </div>

                <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
                </button>
            </div>

            {menuOpen && (
                <div className="md:hidden px-4 pb-4 space-y-2">
                    <Link to="/" className="block">Главная</Link>

                    <button onClick={() => setDropdown(d => ({...d, services: !d.services}))}
                            className="block w-full text-left">
                        Услуги <ChevronDown className="inline w-4 h-4"/>
                    </button>
                    {dropdown.services && (
                        <div className="ml-4 space-y-1">
                            <Link to="/services/evacuation" className="block whitespace-nowrap">Легковые
                                автомобили</Link>
                            <Link to="/services/evacuation" className="block whitespace-nowrap">Микроавтобусы</Link>
                            <Link to="/services/evacuation" className="block whitespace-nowrap">Внедорожники</Link>
                            <Link to="/services/evacuation" className="block whitespace-nowrap">Спецтехника</Link>
                            <Link to="/services/evacuation" className="block whitespace-nowrap">Мотоциклы</Link>
                            <Link to="/services/repair" className="block whitespace-nowrap">Автобусы</Link>
                            <Link to="/services/transport" className="block whitespace-nowrap">Фуры</Link>
                            <Link to="/services/transport" className="block whitespace-nowrap">Грузовой</Link>
                            <Link to="/services/transport" className="block whitespace-nowrap">С манипулятором</Link>
                        </div>
                    )}

                    <Link to="/info" className="block">Информация</Link>

                    <button onClick={() => setDropdown(d => ({...d, regions: !d.regions}))}
                            className="block w-full text-left">
                        Регионы <ChevronDown className="inline w-4 h-4"/>
                    </button>
                    {dropdown.regions && (
                        <div className="ml-4 space-y-1">
                            <Link to="/regions/minsk" className="block whitespace-nowrap">Минский район</Link>
                            <Link to="/regions/brest" className="block whitespace-nowrap">Брест и область</Link>
                            <Link to="/regions/gomel" className="block whitespace-nowrap">Гомель и область</Link>
                            <Link to="/regions/gomel" className="block whitespace-nowrap">Витебск и область</Link>
                            <Link to="/regions/gomel" className="block whitespace-nowrap">Гродно и область</Link>
                            <Link to="/regions/gomel" className="block whitespace-nowrap">Могилев и область</Link>
                            <Link to="/regions/gomel" className="block whitespace-nowrap">Минская область</Link>
                        </div>
                    )}

                    <Link to="/pricing" className="block">Стоимость</Link>
                    <Link to="/contacts" className="block">Контакты</Link>

                    <Button
                        className="mt-4 w-full bg-orange-500 text-white py-2 rounded-full flex justify-center items-center"
                        onClick={() => window.location.href = "tel:+375291184848"}>
                        <PhoneCall className="mr-2 w-4 h-4"/> Вызвать эвакуатор
                    </Button>
                </div>
            )}
        </header>
    );
}
