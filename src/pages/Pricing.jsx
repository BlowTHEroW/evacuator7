import {motion} from "framer-motion";
import {Button} from "@/components/ui/button";
import {Phone} from "lucide-react";
import React from "react";
import PricingCalculator from "@/components/PricingCalculator";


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

          <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Левая колонка: текст */}
              <div>
                  <h1 className="text-3xl font-bold mb-4">Рассчитайте стоимость эвакуации</h1>
                  <p className="text-gray-600 text-lg mb-4">
                      Используйте калькулятор, чтобы получить примерную стоимость услуг эвакуатора. Укажите тип транспорта,
                      расстояние и дополнительную информацию — и вы узнаете, сколько будет стоить эвакуация в вашем случае.
                  </p>
                  <p className="text-gray-500 text-sm">
                      Обратите внимание: итоговая сумма может отличаться в зависимости от условий погрузки, времени суток и наличия дополнительных услуг.
                  </p>
              </div>

              {/* Правая колонка: калькулятор */}
              <div>
                  <PricingCalculator />
              </div>
          </div>
    </div>
  );
}
