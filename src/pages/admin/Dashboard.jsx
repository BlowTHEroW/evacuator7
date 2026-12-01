import { useState, useEffect } from "react";
import { FileText, MapPin, Newspaper, Inbox } from "lucide-react";
import { adminApi } from "@/lib/adminApi";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    servicesCount: 0,
    regionsCount: 0,
    articlesCount: 0,
    requestsCount: 0,
    todayRequests: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setError("");
      const token = localStorage.getItem("admin_token");
      const [statsRes, todayRes] = await Promise.all([
        adminApi.stats(token),
        adminApi.todayRequests(token),
      ]);

      setStats({
        servicesCount: statsRes.servicesCount || 0,
        regionsCount: statsRes.regionsCount || 0,
        articlesCount: statsRes.articlesCount || 0,
        requestsCount: statsRes.requestsCount || 0,
        todayRequests: Array.isArray(todayRes) ? todayRes : [],
      });
    } catch (err) {
      setError(err.message || "Ошибка загрузки дашборда");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("admin_token");
      await adminApi.updateRequestStatus(token, id, newStatus);
      await fetchDashboard();
    } catch (err) {
      console.error("Status update error", err);
    }
  };

  if (loading) return <div className="text-center py-10">Загрузка...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Дашборд</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {[
          { label: "Услуг", value: stats.servicesCount, icon: FileText },
          { label: "Регионов", value: stats.regionsCount, icon: MapPin },
          { label: "Статей", value: stats.articlesCount, icon: Newspaper },
          { label: "Заявок", value: stats.requestsCount, icon: Inbox },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.label}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <card.icon className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Заявки за сегодня</h3>
        {!stats.todayRequests.length ? (
          <p className="text-gray-500">Новых заявок пока нет</p>
        ) : (
          <div className="space-y-3">
            {stats.todayRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border rounded-lg p-4"
              >
                <div>
                  <p className="font-medium">{request.name}</p>
                  <p className="text-sm text-gray-600">{request.phone || "Телефон не указан"}</p>
                  {request.message && (
                    <p className="text-sm text-gray-500 mt-1">{request.message}</p>
                  )}
                </div>
                <select
                  value={request.status || "new"}
                  onChange={(e) => handleStatusChange(request.id, e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="new">Новая</option>
                  <option value="in_progress">В работе</option>
                  <option value="done">Закрыта</option>
                  <option value="cancelled">Отменена</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
