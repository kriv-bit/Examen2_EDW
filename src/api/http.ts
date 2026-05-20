export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function http<T>(path: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem("token");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options?.headers as Record<string, string>) ?? {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });

    if (res.status === 401) {
      // Si recibimos 401 (No autorizado/Token inválido), cerramos sesión y redirigimos
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
      throw new Error("Sesión expirada. Por favor, inicia sesión de nuevo.");
    }

    if (!res.ok) {
      let errorMsg = `HTTP Error ${res.status}`;
      try {
        const errJson = await res.json();
        errorMsg = errJson.message || errJson.error || errorMsg;
      } catch {
        const textMsg = await res.text();
        if (textMsg) errorMsg = textMsg;
      }
      throw new Error(errorMsg);
    }

    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
  } catch (error: any) {
    console.error("Error en HTTP fetch:", error);
    throw error;
  }
}
