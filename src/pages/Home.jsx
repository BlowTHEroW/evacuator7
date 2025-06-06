import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PhoneCall, Clock, MapPin, Truck, MessageCircle, Coins, Phone } from "lucide-react";

export default function Home() {

  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const telegramBotToken = "8178442250:AAGLq7Dx86rLA27N5cMLivn7JdfMm2WNXF4";
    const telegramChatId = "476550203";
    const text = `Заявка с сайта:%0AИмя: ${form.name}%0AТелефон: ${form.phone}%0AКомментарий: ${form.message}`;
    const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage?chat_id=${telegramChatId}&text=${text}`;

    try {
      await fetch(url);
      alert("Заявка отправлена!");
      setForm({ name: "", phone: "", message: "" });
    } catch (error) {
      alert("Ошибка при отправке. Попробуйте позже.");
    }
  };

  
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

      <section className="py-10 px-6 grid gap-6 sm:grid-cols-2">
        {[{
          icon: <Truck className="w-6 h-6 text-orange-500 mb-2" />,
          title: "Более 10 машин в парке",
          desc: "Эвакуаторы, манипуляторы, краны и спецтехника для любых ситуаций."
        }, {
          icon: <Clock className="w-6 h-6 text-orange-500 mb-2" />,
          title: "Круглосуточная помощь",
          desc: "Работаем 24/7 без выходных. Выезд от 15 минут по Минску и области."
        }, {
          icon: <MapPin className="w-6 h-6 text-orange-500 mb-2" />,
          title: "Работаем по всей Беларуси",
          desc: "Гарантируем выгодную стоимость и оперативность в любом регионе."
        },{
          icon: <Coins className="w-6 h-6 text-orange-500 mb-2" />,
          title: "Фиксированная цена",
          desc: "Цена известна заранее и не меняется после выезда. Никаких скрытых платежей."
        }].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.2 }}>
            <Card>
              <CardContent className="p-6 flex flex-col items-start">
                {item.icon}
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>
      
            <section className="py-12 px-6 bg-white">
        <h2 className="text-2xl font-bold text-center mb-8">Популярные услуги</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Эвакуация легкового авто",
              link: "/uslugi/legkovoy",
              icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
            },
            {
              title: "Эвакуация грузового авто",
              link: "/uslugi/gruzovoy",
              icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
            },
            {
              title: "Эвакуация мотоцикла",
              link: "/uslugi/moto",
              icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
            },
            {
              title: "Эвакуатор с манипулятором",
              link: "/uslugi/manipulyator",
              icon: <Truck className="w-8 h-8 text-orange-500 mb-2" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.2 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  {item.icon}
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <a
                    href={item.link}
                    className="mt-auto text-orange-500 font-medium hover:underline"
                  >
                    Подробнее →
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>


      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="bg-gray-100 py-10 px-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Стоимость эвакуации</h2>
        <p className="text-gray-700 mb-2">Цена зависит от расстояния, типа авто и условий. От 60 руб.</p>
        <Button className="bg-orange-500 text-white px-6 py-2 rounded-full">Узнать больше</Button>
      </motion.section>

      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="py-10 px-6 bg-white text-center">
        <h2 className="text-2xl font-semibold mb-4">Оставьте заявку</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto grid gap-4 text-left">
          <input type="text" placeholder="Ваше имя" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" required />
          <input type="tel" placeholder="Телефон для связи" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" required />
          <textarea placeholder="Описание проблемы (необязательно)" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" rows={3} />
          <Button type="submit" className="bg-orange-500 text-white w-full">Отправить заявку</Button>
        </form>
      </motion.section>

      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="py-10 px-6 bg-gray-50">
        <h2 className="text-2xl font-semibold text-center mb-6">Отзывы клиентов</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[{
            text: "Очень быстро приехали, забрали машину и отвезли в сервис. Спасибо!",
            author: "Ирина К., Минск"
          }, {
            text: "Профессиональный подход, честная цена. Рекомендую!",
            author: "Алексей П., Борисов"
          }].map((review, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}>
              <Card>
                <CardContent className="p-4">
                  <MessageCircle className="w-5 h-5 text-orange-500 mb-2" />
                  <p className="text-sm text-gray-700">{review.text}</p>
                  <p className="text-xs text-gray-500 mt-2">— {review.author}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>© {new Date().getFullYear()} SpasMinsk. Все права защищены.</p>
      </footer>
    </div>
  );
}