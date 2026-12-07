import axios from "axios";
import { resolveApiUrl } from "@/pf/lib/backend-url";

const API_URL = resolveApiUrl();

/** Public endpoints, called straight from the browser. */
export const api = axios.create({
  baseURL: API_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

/**
 * Admin endpoints, called through this app's /api/admin proxy. The session
 * lives in an httpOnly cookie the proxy turns into a Bearer token, so no
 * credential is ever handled here.
 */
export const adminApi = axios.create({
  baseURL: "/api/admin",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

adminApi.interceptors.response.use(
  (res) => res,
  (err) => {
    if (axios.isAxiosError(err) && err.response?.status === 401 && typeof window !== "undefined") {
      if (window.location.pathname.startsWith("/admin") && window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(err);
  }
);

export async function loginAdmin(name: string, password: string) {
  const res = await axios.post("/api/admin/login", { name, password });
  return res.data as { admin: { name: string } };
}

export async function logoutAdmin() {
  await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
  window.location.href = "/admin/login";
}

export function errorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    if (err.code === "ECONNABORTED") {
      return "Request timed out. The backend may be waking up on the free tier, please try again.";
    }
    if (!err.response) {
      return "Network error: could not reach the backend. Check your connection and that the API is running.";
    }
    const dataError = err.response.data as
      | { error?: unknown }
      | undefined;
    if (typeof dataError?.error === "string" && dataError.error.trim()) {
      return dataError.error;
    }
    return `Backend error (${err.response.status}).`;
  }
  return fallback;
}

export async function fetchProjects() {
  const res = await api.get("/projects");
  return res.data;
}

export async function fetchProject(id: string) {
  const res = await api.get(`/projects/${id}`);
  return res.data;
}

export async function createProject(data: Record<string, unknown>) {
  const res = await adminApi.post("/projects", data);
  return res.data;
}

export async function updateProject(id: string, data: Record<string, unknown>) {
  const res = await adminApi.put(`/projects/${id}`, data);
  return res.data;
}

export async function deleteProject(id: string) {
  const res = await adminApi.delete(`/projects/${id}`);
  return res.data;
}

export async function fetchBlogPosts(admin = false) {
  const res = admin ? await adminApi.get("/blog/all") : await api.get("/blog");
  return res.data;
}

export async function fetchBlogPost(id: string) {
  const res = await api.get(`/blog/${id}`);
  return res.data;
}

export async function createBlogPost(data: Record<string, unknown>) {
  const res = await adminApi.post("/blog", data);
  return res.data;
}

export async function updateBlogPost(id: string, data: Record<string, unknown>) {
  const res = await adminApi.put(`/blog/${id}`, data);
  return res.data;
}

export async function deleteBlogPost(id: string) {
  const res = await adminApi.delete(`/blog/${id}`);
  return res.data;
}

export async function fetchServices() {
  const res = await api.get("/services");
  return res.data;
}

export async function fetchService(slug: string) {
  const res = await api.get(`/services/${slug}`);
  return res.data;
}

export async function updateService(slug: string, data: Record<string, unknown>) {
  const res = await adminApi.put(`/services/${slug}`, data);
  return res.data;
}

export async function fetchMessages(read?: boolean) {
  const params = read !== undefined ? `?read=${read}` : "";
  const res = await adminApi.get(`/messages${params}`);
  return res.data;
}

export async function sendMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const res = await api.post("/messages", data);
  return res.data;
}

export async function markMessageRead(id: string) {
  const res = await adminApi.put(`/messages/${id}/read`);
  return res.data;
}

export async function deleteMessage(id: string) {
  const res = await adminApi.delete(`/messages/${id}`);
  return res.data;
}

export async function fetchSkills() {
  const res = await api.get("/skills");
  return res.data;
}

export async function createSkill(data: Record<string, unknown>) {
  const res = await adminApi.post("/skills", data);
  return res.data;
}

export async function updateSkill(id: string, data: Record<string, unknown>) {
  const res = await adminApi.put(`/skills/${id}`, data);
  return res.data;
}

export async function deleteSkill(id: string) {
  const res = await adminApi.delete(`/skills/${id}`);
  return res.data;
}

export async function fetchExperience() {
  const res = await api.get("/experience");
  return res.data;
}

export async function createExperience(data: Record<string, unknown>) {
  const res = await adminApi.post("/experience", data);
  return res.data;
}

export async function updateExperience(
  id: string,
  data: Record<string, unknown>
) {
  const res = await adminApi.put(`/experience/${id}`, data);
  return res.data;
}

export async function deleteExperience(id: string) {
  const res = await adminApi.delete(`/experience/${id}`);
  return res.data;
}
