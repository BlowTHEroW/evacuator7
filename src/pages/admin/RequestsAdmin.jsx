import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";

const statusLabel = {
  new: "Новая",
  in_progress: "В работе",
  done: "Закрыта",
  cancelled: "Отменена",
};

export default function RequestsAdmin({ getToken }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await adminApi.requests.list(getToken());
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Ошибка загрузки заявок");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onStatus = async (id, status) => {
    try {
      await adminApi.requests.update(getToken(), id, { status });
      await load();
    } catch (err) {
      setError(err.message || "Не удалось обновить статус");
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Удалить заявку?")) return;
    try {
      await adminApi.requests.remove(getToken(), id);
      await load();
    } catch (err) {
      setError(err.message || "Не удалось удалить");
    }
  };

  if (loading) return <div className="text-center py-10">Загрузка...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Заявки</h2>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Клиент</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Сообщение</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Дата</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 text-sm">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-gray-500">{item.phone}</div>
                  <div className="text-xs text-gray-400">{item.source || "site"}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 max-w-md">
                  {item.message || "—"}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                  {item.createdAt ? new Date(item.createdAt).toLocaleString("ru-RU") : "—"}
                </td>
                <td className="px-6 py-4">
                  <select
                    className="border rounded-lg px-3 py-2 text-sm"
                    value={item.status || "new"}
                    onChange={(e) => onStatus(item.id, e.target.value)}
                  >
                    {Object.entries(statusLabel).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Заявок пока нет
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
