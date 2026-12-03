
// ========================================
// DevSphere - API Configuration
// ========================================

// Backend API URL
const rawUrl = (
  import.meta.env.VITE_API_URL ||
  "https://devsphere-backend-cajf.onrender.com"
)
  .trim()
  .replace(/\/+$/, "");

// Normalize BASE_URL
const BASE_URL =
  !rawUrl || rawUrl === "/api"
    ? "/api"
    : rawUrl.endsWith("/api")
      ? rawUrl
      : `${rawUrl}/api`;


// ========================================
// Custom API Error Class
// ========================================

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}


// ========================================
// Common API Request Function
// ========================================

async function request(
  path,
  {
    method = "GET",
    body,
    headers = {},
    signal,
  } = {}
) {
  // Get JWT Token
  const token = localStorage.getItem("devsphere_token");

  // Normalize API Path
  const normalizedPath = path.startsWith("/")
    ? path
    : `/${path}`;

  // Remove duplicate /api prefix
  const cleanPath = normalizedPath.startsWith("/api/")
    ? normalizedPath.slice(4)
    : normalizedPath;

  // Final API URL
  const url = `${BASE_URL}${cleanPath}`;

  // Fetch API
  const res = await fetch(url, {
    method,
    signal,

    headers: {
      ...(body !== undefined
        ? { "Content-Type": "application/json" }
        : {}),

      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),

      ...headers,
    },

    body:
      body === undefined
        ? undefined
        : JSON.stringify(body),
  });

  // Handle API Response
  const contentType = res.headers.get("content-type");

  let data = null;

  if (res.status !== 204) {
    if (contentType?.includes("application/json")) {
      data = await res.json().catch(() => null);
    } else {
      data = await res.text().catch(() => null);
    }
  }

  // Handle Errors
  if (!res.ok) {
    throw new ApiError(
      typeof data === "object" && data !== null
        ? data.message || data.error || res.statusText
        : data || res.statusText,
      res.status,
      data
    );
  }

  return data;
}


// ========================================
// API Methods
// ========================================

export const api = {

  // GET Request
  get: (path, opts) =>
    request(path, opts),

  // POST Request
  post: (path, body, opts) =>
    request(path, {
      ...opts,
      method: "POST",
      body,
    }),

  // PUT Request
  put: (path, body, opts) =>
    request(path, {
      ...opts,
      method: "PUT",
      body,
    }),

  // PATCH Request
  patch: (path, body, opts) =>
    request(path, {
      ...opts,
      method: "PATCH",
      body,
    }),

  // DELETE Request
  delete: (path, opts) =>
    request(path, {
      ...opts,
      method: "DELETE",
    }),
};
