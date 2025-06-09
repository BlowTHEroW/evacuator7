import React, { useState } from "react";
import {Button} from "@/components/ui/button";
import {motion} from "framer-motion";

export default function Request(){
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
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="py-10 px-6 bg-white text-center">
            <h2 className="text-2xl font-semibold mb-4">Оставьте заявку</h2>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto grid gap-4 text-left">
                <input type="text" placeholder="Ваше имя" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" required />
                <input type="tel" placeholder="Телефон для связи" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" required />
                <textarea placeholder="Описание проблемы (необязательно)" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="border border-gray-300 p-3 rounded-lg w-full" rows={3} />
                <Button type="submit" className="bg-orange-500 text-white w-full">Отправить заявку</Button>
            </form>
        </motion.section>
    );
}