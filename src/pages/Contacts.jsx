import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PhoneCall, Clock, MapPin, Truck, MessageCircle, Coins, Phone } from "lucide-react";
import Request from "@/components/Request";

export default function Contacts() {
  return (
      <div className="min-h-screen bg-white text-gray-900">
          <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
          >
              <h1 className="text-3xl font-bold mb-2">Эвакуатор в Минске от 60 руб.</h1>
              <p className="text-lg">Прибудем за 15 минут. Работаем 24/7 по всей Беларуси.</p>
              <Button className="mt-6 bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg">
                  <Phone /><Phone /><Phone /> Срочный вызов
              </Button>
          </motion.section>
        <Request />
    </div>
  );
}
