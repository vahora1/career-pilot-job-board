
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"
).replace(/\/+$/, "");

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const response = await fetch(
    `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`,
    {
      ...options,
      credentials: "include",
      headers: {
        ...options.headers,
      },
    }
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      `API Error ${response.status}: ${message}`
    );
  }

  return response;
}

export { API_BASE_URL };
