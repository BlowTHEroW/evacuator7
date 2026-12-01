import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, MapPin } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import HtmlEditor from "@/components/admin/HtmlEditor";

export default function RegionsPage({ getToken }) {
  const [regions, setRegions] = useState([]);
  const [editingRegion, setEditingRegion] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchRegions = async () => {
    try {
      setError("");
      const data = await adminApi.regions.list(getToken());
      setRegions(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const token = getToken();
      if (editingRegion) {
        await adminApi.regions.update(token, editingRegion.id, formData);
      } else {
        await adminApi.regions.create(token, formData);
      }
      setShowAddForm(false);
      setEditingRegion(null);
      setFormData({});
      await fetchRegions();
    } catch (err) {
      setError(err.message || "Ошибка при сохранении");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Удалить этот регион?")) return;
    try {
      await adminApi.regions.remove(getToken(), id);
      await fetchRegions();
    } catch (err) {
      setError(err.message || "Ошибка удаления");
    }
  };

  if (loading) return <div className="text-center py-10">Загрузка...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Регионы</h2>
        <button
          onClick={() => {
            setEditingRegion(null);
            setFormData({ slug: "", title: "", url: "/regiony/", metaTitle: "", metaDescription: "", content: "" });
            setShowAddForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
        >
          <Plus className="w-4 h-4" />
          Добавить регион
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-red-700">{error}</div>}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 mb-6 space-y-4">
          <h3 className="text-xl font-semibold">{editingRegion ? "Редактировать" : "Добавить"} регион</h3>
          <input
            className="w-full px-3 py-2 border rounded"
            placeholder="Slug"
            value={formData.slug || ""}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            required
          />
          <input
            className="w-full px-3 py-2 border rounded"
            placeholder="URL"
            value={formData.url || ""}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
          />
          <input
            className="w-full px-3 py-2 border rounded"
            placeholder="Заголовок"
            value={formData.title || ""}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <input
            className="w-full px-3 py-2 border rounded"
            placeholder="SEO Title"
            value={formData.metaTitle || ""}
            onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
          />
          <textarea
            className="w-full px-3 py-2 border rounded"
            placeholder="SEO Description"
            rows="2"
            value={formData.metaDescription || ""}
            onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium mb-1">Контент</label>
            <HtmlEditor
              value={formData.content || ""}
              onChange={(html) => setFormData({ ...formData, content: html })}
              minHeight={260}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="px-6 py-2 bg-orange-500 text-white rounded-lg disabled:opacity-60">
              {saving ? "Сохранение..." : "Сохранить"}
            </button>
            <button
              type="button"
              className="px-6 py-2 border rounded-lg"
              onClick={() => {
                setShowAddForm(false);
                setEditingRegion(null);
                setFormData({});
              }}
            >
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Заголовок</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">URL</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {regions.map((region) => (
              <tr key={region.id}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div className="text-sm font-medium text-gray-900">{region.title}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{region.url || `/regiony/${region.slug}`}</code>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => {
                      setEditingRegion(region);
                      setFormData(region);
                      setShowAddForm(true);
                    }}
                    className="text-blue-600 mr-3"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(region.id)} className="text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
