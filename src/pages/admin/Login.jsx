import { useState } from "react";
import { KeyRound } from "lucide-react";
import { adminApi } from "@/lib/adminApi";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@evacuator7.by");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await adminApi.login(email, password);
      onLogin(data.token, data.user);
    } catch (err) {
      setError(err.message || "Не удалось войти");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Вход в админку</h2>
          {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-60"
            >
              <KeyRound className="w-4 h-4 inline mr-2" />
              {loading ? "Вход..." : "Войти"}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Логин: <span className="font-mono">admin@evacuator7.by</span>
              <br />
              Пароль: <span className="font-mono">Admin@123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
