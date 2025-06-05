import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, PhoneCall } from "lucide-react";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Info from "./pages/Info";
import Regions from "./pages/Regions";
import Pricing from "./pages/Pricing";
import Contacts from "./pages/Contacts";

export default function App() {
   const [menuOpen, setMenuOpen] = useState(false);
   
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 bg-white shadow z-10">
      <div className="p-4 flex justify-between items-center max-w-7xl mx-auto">
        <img src="/logo.png" alt="SpasMinsk Logo" className="h-10" />

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-4">
          <Link to="/" className="text-sm font-medium text-gray-700 hover:text-orange-500">Главная</Link>
          <Link to="/services" className="text-sm font-medium text-gray-700 hover:text-orange-500">Услуги</Link>
          <Link to="/info" className="text-sm font-medium text-gray-700 hover:text-orange-500">Информация</Link>
          <Link to="/regions" className="text-sm font-medium text-gray-700 hover:text-orange-500">Регионы</Link>
          <Link to="/pricing" className="text-sm font-medium text-gray-700 hover:text-orange-500">Стоимость</Link>
          <Link to="/contacts" className="text-sm font-medium text-gray-700 hover:text-orange-500">Контакты</Link>
        </nav>

        {/* Desktop button */}
        <div className="hidden md:block">
          <Button className="bg-orange-500 text-white px-4 py-2 rounded-full">
            <PhoneCall className="mr-2 w-4 h-4" /> Вызвать эвакуатор
          </Button>
        </div>

        {/* Mobile burger icon */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <nav className="flex flex-col gap-2">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-orange-500">Главная</Link>
            <Link to="/services" className="text-sm font-medium text-gray-700 hover:text-orange-500">Услуги</Link>
            <Link to="/info" className="text-sm font-medium text-gray-700 hover:text-orange-500">Информация</Link>
            <Link to="/regions" className="text-sm font-medium text-gray-700 hover:text-orange-500">Регионы</Link>
            <Link to="/pricing" className="text-sm font-medium text-gray-700 hover:text-orange-500">Стоимость</Link>
            <Link to="/contacts" className="text-sm font-medium text-gray-700 hover:text-orange-500">Контакты</Link>
          </nav>
          <Button className="bg-orange-500 text-white w-full py-2 rounded-full flex justify-center items-center">
            <PhoneCall className="mr-2 w-4 h-4" /> Вызвать эвакуатор
          </Button>
        </div>
      )}
    </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/info" element={<Info />} />
          <Route path="/regions" element={<Regions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </main>
    </div>
  );
}
