import { useEffect, useState } from "react";
import { Plus, Trash2, Edit2, Upload } from "lucide-react";
import { adminApi, mediaUrl } from "@/lib/adminApi";
import HtmlEditor from "@/components/admin/HtmlEditor";

function ImageField({ field, value, onChange, getToken, onError }) {
  const [uploading, setUploading] = useState(false);
  const preview = mediaUrl(value);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    onError?.("");
    try {
      const data = await adminApi.upload(getToken(), file);
      if (!data?.url) throw new Error("Сервер не вернул URL файла");
      onChange(data.url);
    } catch (err) {
      onError?.(err.message || "Ошибка загрузки файла");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {preview ? (
        <img
          src={preview}
          alt="Превью"
          className="h-36 w-full max-w-md object-cover rounded-lg border bg-gray-50"
        />
      ) : (
        <div className="h-36 max-w-md rounded-lg border border-dashed bg-gray-50 flex items-center justify-center text-sm text-gray-400">
          Нет изображения
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg cursor-pointer hover:bg-gray-800">
          <Upload className="w-4 h-4" />
          {uploading ? "Загрузка..." : "Загрузить фото"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            className="hidden"
            disabled={uploading}
            onChange={onFile}
          />
        </label>
        <input
          type="text"
          className="flex-1 min-w-[220px] px-3 py-2 border rounded"
          placeholder="/images/... или /uploads/..."
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
        />
      </div>
      <p className="text-xs text-gray-500">JPG, PNG, WebP, GIF или SVG, до 5 МБ</p>
    </div>
  );
}

export default function ResourceCrud({
  title,
  fields,
  emptyForm,
  columns,
  list,
  create,
  update,
  remove,
  getToken,
}) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await list(getToken());
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Ошибка загрузки");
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
      const token = getToken();
      if (editing) await update(token, editing.id, formData);
      else await create(token, formData);
      setShowForm(false);
      setEditing(null);
      setFormData(emptyForm);
      await load();
    } catch (err) {
      setError(err.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Удалить запись?")) return;
    try {
      await remove(getToken(), id);
      await load();
    } catch (err) {
      setError(err.message || "Ошибка удаления");
    }
  };

  if (loading) return <div className="text-center py-10">Загрузка...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <button
          onClick={() => {
            setEditing(null);
            setFormData(emptyForm);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
        >
          <Plus className="w-4 h-4" />
          Добавить
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-4">
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={onSubmit} className="bg-white rounded-lg shadow-sm p-6 mb-6 space-y-4">
          <h3 className="text-xl font-semibold">
            {editing ? "Редактировать" : "Добавить"}
          </h3>
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium mb-1">{field.label}</label>
              {field.type === "image" ? (
                <ImageField
                  field={field}
                  value={formData[field.name]}
                  getToken={getToken}
                  onError={setError}
                  onChange={(next) =>
                    setFormData({ ...formData, [field.name]: next })
                  }
                />
              ) : field.type === "html" ? (
                <HtmlEditor
                  value={formData[field.name] || ""}
                  onChange={(html) =>
                    setFormData({ ...formData, [field.name]: html })
                  }
                  minHeight={field.minHeight || 260}
                />
              ) : field.type === "textarea" ? (
                <textarea
                  rows={field.rows || 4}
                  className={`w-full px-3 py-2 border rounded ${field.mono ? "font-mono text-sm" : ""}`}
                  value={formData[field.name] ?? ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.name]: e.target.value })
                  }
                  required={field.required}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  className="w-full px-3 py-2 border rounded"
                  value={formData[field.name] ?? ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [field.name]:
                        field.type === "number" ? Number(e.target.value) : e.target.value,
                    })
                  }
                  required={field.required}
                />
              )}
            </div>
          ))}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-orange-500 text-white rounded-lg disabled:opacity-60"
            >
              {saving ? "Сохранение..." : "Сохранить"}
            </button>
            <button
              type="button"
              className="px-6 py-2 border rounded-lg"
              onClick={() => {
                setShowForm(false);
                setEditing(null);
                setFormData(emptyForm);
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
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                >
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item.id}>
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 text-sm text-gray-900">
                    {col.render ? col.render(item) : item[col.key]}
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    className="text-blue-600 mr-3"
                    onClick={() => {
                      setEditing(item);
                      setFormData(item);
                      setShowForm(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="text-red-600" onClick={() => onDelete(item.id)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  Пока пусто
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
