import {motion} from "framer-motion";
import {Button} from "@/components/ui/button";
import {Phone} from "lucide-react";
import React from "react";
import PricingCalculator from "@/components/PricingCalculator";
import Footer from "@/components/Footer";

export default function Pricing() {
  return (
      <div className="min-h-screen bg-white text-gray-900">

          <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
          >
              <h1 className="text-3xl font-bold mb-2">Стоимость</h1>
              <p className="text-lg">Че нибудь напишем или удалим.</p>
              <Button className="mt-6 bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg">
                  <Phone /><Phone /><Phone /> Срочный вызов
              </Button>
          </motion.section>

          <div className="p-6 max-w-2xl mx-auto">
              <h1 className="text-2xl font-bold mb-4">Калькулятор стоимости эвакуации</h1>
              <PricingCalculator />
          </div>

          <Footer />
    </div>
  );
}
