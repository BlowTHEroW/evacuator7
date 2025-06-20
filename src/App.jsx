import { Routes, Route, Link } from "react-router-dom";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Info from "./pages/Info";
import Regions from "./pages/Regions";
import Pricing from "./pages/Pricing";
import Contacts from "./pages/Contacts";
import Article from "@/pages/Article";
import Service from "@/pages/Service";

export default function App() {
  return (
      <div className="min-h-screen bg-white text-gray-900">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/info" element={<Info />} />
            <Route path="/regions" element={<Regions />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/info/:slug" element={<Article />} />
            <Route path="/services/:slug" element={<Service />} />
            <Route path="/services" element={<Services />} />

          </Routes>
        </main>
          <Footer />
      </div>
  );
}
