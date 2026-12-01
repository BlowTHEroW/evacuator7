import { useEffect, useState } from "react";
import { Save, ExternalLink } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import { defaultRusPage } from "@/data/defaultRusPage";
import HtmlEditor from "@/components/admin/HtmlEditor";

const SLUG = "rossiya-belarus";

export default function RusPageAdmin({ getToken }) {
  const [form, setForm] = useState(defaultRusPage);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedAt, setSavedAt] = useState("");

  const setField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.pages.get(SLUG);
      setForm({ ...defaultRusPage, ...data, slug: SLUG });
    } catch {
      setForm(defaultRusPage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await adminApi.pages.update(getToken(), SLUG, {
        ...form,
        slug: SLUG,
      });
      const data = res?.data || form;
      setForm({ ...defaultRusPage, ...data, slug: SLUG });
      setSavedAt(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Загрузка...</div>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold">Страница РФ–РБ</h2>
          <p className="text-sm text-gray-500 mt-1">
            Редактирование `/rossiya-belarus`
            {savedAt ? ` · сохранено в ${savedAt}` : ""}
          </p>
        </div>
        <a
          href="/rossiya-belarus"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50"
        >
          <ExternalLink className="w-4 h-4" />
          Открыть на сайте
        </a>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Заголовок (H1)</label>
          <input
            className="w-full px-3 py-2 border rounded"
            value={form.title || ""}
            onChange={(e) => setField("title", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Подзаголовок</label>
          <textarea
            rows={3}
            className="w-full px-3 py-2 border rounded"
            value={form.subtitle || ""}
            onChange={(e) => setField("subtitle", e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">SEO Title</label>
            <input
              className="w-full px-3 py-2 border rounded"
              value={form.metaTitle || ""}
              onChange={(e) => setField("metaTitle", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Текст кнопки</label>
            <input
              className="w-full px-3 py-2 border rounded"
              value={form.ctaLabel || ""}
              onChange={(e) => setField("ctaLabel", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">SEO Description</label>
          <textarea
            rows={2}
            className="w-full px-3 py-2 border rounded"
            value={form.metaDescription || ""}
            onChange={(e) => setField("metaDescription", e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Телефон (tel:)</label>
            <input
              className="w-full px-3 py-2 border rounded"
              value={form.phone || ""}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="+375291184848"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Телефон для отображения</label>
            <input
              className="w-full px-3 py-2 border rounded"
              value={form.phoneLabel || ""}
              onChange={(e) => setField("phoneLabel", e.target.value)}
              placeholder="+375 (29) 118-48-48"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Контент</label>
          <HtmlEditor
            value={form.content || ""}
            onChange={(html) => setField("content", html)}
            placeholder="Текст страницы РФ–РБ…"
            minHeight={360}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2 bg-orange-500 text-white rounded-lg disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Сохранение..." : "Сохранить страницу"}
        </button>
      </form>
    </div>
  );
}
