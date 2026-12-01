import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  FileText,
  MapPin,
  Coins,
  Newspaper,
  Inbox,
  LogOut,
  Truck,
} from "lucide-react";
import { motion } from "framer-motion";

const nav = [
  { to: "/admin/dashboard", label: "Дашборд", icon: Home },
  { to: "/admin/services", label: "Услуги", icon: FileText },
  { to: "/admin/regions", label: "Регионы", icon: MapPin },
  { to: "/admin/pricing", label: "Цены", icon: Coins },
  { to: "/admin/articles", label: "Статьи", icon: Newspaper },
  { to: "/admin/rus", label: "РФ–РБ", icon: Truck },
  { to: "/admin/requests", label: "Заявки", icon: Inbox },
];

export default function AdminLayout({ children, user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    onLogout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Админ-панель Evacuator7</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Выход
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <aside className="w-64 flex-shrink-0">
            <nav className="bg-white rounded-lg shadow-sm p-4">
              <ul className="space-y-2">
                {nav.map((item) => {
                  const active = location.pathname === item.to;
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <button
                        onClick={() => navigate(item.to)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                          active ? "bg-orange-50 text-orange-700" : "hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <div className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
