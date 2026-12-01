import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Info from "./pages/Info";
import Regions from "./pages/Regions";
import Rus from "./pages/Rus";
import Pricing from "./pages/Pricing";
import Contacts from "./pages/Contacts";
import Article from "@/pages/Article";
import Seo from "@/components/Seo";
import Service from "@/pages/Service";
import Region from "@/pages/Region";
import Admin from "./pages/admin/Admin";
import { resolveSeo } from "@/data/resolveSeo";

export default function App() {
  const location = useLocation();
  const seo = resolveSeo(location.pathname);
  const isAdmin = location.pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Seo {...seo} />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/uslugi" element={<Services />} />
          <Route path="/uslugi/evakuaciya-gruzovika" element={<Navigate to="/uslugi/evakuaciya-gruzovoy" replace />} />
          <Route path="/uslugi/evakuaciya-fur" element={<Navigate to="/uslugi/evakuaciya-fury" replace />} />
          <Route path="/uslugi/evakuaciya-avtobusa" element={<Navigate to="/uslugi/evakuaciya-avtobus" replace />} />
          <Route path="/uslugi/:slug" element={<Service />} />
          <Route path="/info" element={<Info />} />
          <Route path="/regiony" element={<Regions />} />
          <Route path="/regiony/minskij-rajon" element={<Navigate to="/regiony/minsk" replace />} />
          <Route path="/main/regiony/minsk" element={<Navigate to="/regiony/minsk" replace />} />
          <Route path="/ceny" element={<Pricing />} />
          <Route path="/rossiya-belarus" element={<Rus />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/info/:slug" element={<Article />} />
          <Route path="/regiony/:slug" element={<Region />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
