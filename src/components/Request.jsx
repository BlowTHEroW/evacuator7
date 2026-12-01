import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const API_BASE = import.meta.env.VITE_ADMIN_API || "http://localhost:3001";

export default function Request() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    const telegramBotToken = import.meta.env.VITE_TG_BOT_TOKEN;
    const telegramChatId = import.meta.env.VITE_TG_CHAT_ID;
    const text = `Заявка с сайта:\nИмя: ${form.name}\nТелефон: ${form.phone}\nКомментарий: ${form.message}`;

    try {
      // Сохраняем в админку (если API доступен)
      try {
        await fetch(`${API_BASE}/api/requests`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "site" }),
        });
      } catch {
        // API может быть выключен локально — не блокируем отправку
      }

      if (telegramBotToken && telegramChatId) {
        const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
        await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text,
          }),
        });
      }

      alert("Заявка отправлена!");
      setForm({ name: "", phone: "", message: "" });
    } catch {
      alert("Ошибка при отправке. Попробуйте позже.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto grid gap-4 text-left">
        <input
          type="text"
          placeholder="Ваше имя"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border border-gray-300 p-3 rounded-lg w-full"
          required
        />
        <input
          type="tel"
          placeholder="Телефон для связи"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border border-gray-300 p-3 rounded-lg w-full"
          required
        />
        <textarea
          placeholder="Описание проблемы (необязательно)"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="border border-gray-300 p-3 rounded-lg w-full"
          rows={3}
        />
        <Button type="submit" disabled={sending} className="bg-orange-500 text-white w-full">
          {sending ? "Отправка..." : "Отправить заявку"}
        </Button>
      </form>
    </div>
  );
}
