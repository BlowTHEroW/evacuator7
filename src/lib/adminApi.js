const API_BASE = import.meta.env.VITE_ADMIN_API || "http://localhost:3001";

/** Resolve public asset or admin upload path for <img src>. */
export function mediaUrl(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  if (src.startsWith("/uploads/")) return `${API_BASE}${src}`;
  return src;
}

function authHeaders(token, extra = {}) {
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

async function request(path, { method = "GET", token, body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: authHeaders(token),
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { error: text || "Invalid response" };
  }

  if (!res.ok) {
    throw new Error(data?.error || `Request failed: ${res.status}`);
  }
  return data;
}

async function uploadFile(token, file) {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`${API_BASE}/api/uploads`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body,
  });
  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { error: text || "Invalid response" };
  }
  if (!res.ok) {
    throw new Error(data?.error || `Upload failed: ${res.status}`);
  }
  return data;
}

const crud = (basePath) => ({
  list: (token) => request(basePath, { token }),
  create: (token, body) => request(basePath, { method: "POST", token, body }),
  update: (token, id, body) => request(`${basePath}/${id}`, { method: "PUT", token, body }),
  remove: (token, id) => request(`${basePath}/${id}`, { method: "DELETE", token }),
});

export const adminApi = {
  base: API_BASE,
  mediaUrl,
  upload: uploadFile,
  login: (email, password) =>
    request("/api/auth/login", { method: "POST", body: { email, password } }),
  check: (token) => request("/api/auth/check", { token }),
  stats: (token) => request("/api/dashboard/stats", { token }),
  todayRequests: (token) => request("/api/dashboard/today-requests", { token }),
  recentRequests: (token) => request("/api/dashboard/recent-requests", { token }),
  updateRequestStatus: (token, id, status) =>
    request(`/api/dashboard/${id}/status`, { method: "PUT", token, body: { status } }),
  services: crud("/api/services"),
  regions: crud("/api/regions"),
  pricing: crud("/api/pricing"),
  articles: crud("/api/articles"),
  pages: {
    list: (token) => request("/api/pages", { token }),
    get: (slug) => request(`/api/pages/${slug}`),
    update: (token, slug, body) =>
      request(`/api/pages/${slug}`, { method: "PUT", token, body }),
  },
  requests: {
    list: (token) => request("/api/requests", { token }),
    create: (body) => request("/api/requests", { method: "POST", body }),
    update: (token, id, body) => request(`/api/requests/${id}`, { method: "PUT", token, body }),
    remove: (token, id) => request(`/api/requests/${id}`, { method: "DELETE", token }),
  },
};

export default adminApi;
