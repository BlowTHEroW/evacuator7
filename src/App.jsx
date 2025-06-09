import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, PhoneCall } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Info from "./pages/Info";
import Regions from "./pages/Regions";
import Pricing from "./pages/Pricing";
import Contacts from "./pages/Contacts";
import Article from "@/pages/Article";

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
            <Route path="/article" element={<Article />} />
          </Routes>
        </main>
          <Footer />
      </div>
  );
}
