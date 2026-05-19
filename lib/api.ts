import {
  AuthTokensDto,
  CreateConnectionDto,
  CreateUserDto,
  CreateMonitoringDto,
  DashboardResponseDto,
  LoginDto,
  RefreshTokenDto,
  UserResponseDto,
  ConnectionResponseDto,
  MonitoringResponseDto,
} from "./types";
import { getAccessToken } from "./auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const buildUrl = (path: string, params?: Record<string, string | number | boolean | undefined>) => {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
};

const apiFetch = async <T>(path: string, init: RequestInit = {}) => {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    credentials: "include",
    ...init,
    headers,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `${response.status} ${response.statusText}`);
  }

  if (response.status === 204) {
    return null as unknown as T;
  }

  return response.json() as Promise<T>;
};

export const login = (credentials: LoginDto) => apiFetch<AuthTokensDto>("/auth/login", {
  method: "POST",
  body: JSON.stringify(credentials),
});

export const refreshToken = (body: RefreshTokenDto) => apiFetch<AuthTokensDto>("/auth/refresh", {
  method: "POST",
  body: JSON.stringify(body),
});

export const logout = (body: RefreshTokenDto) => apiFetch<void>("/auth/logout", {
  method: "POST",
  body: JSON.stringify(body),
});

export const getUsers = () => apiFetch<UserResponseDto[]>("/users");
export const createUser = (data: CreateUserDto) => apiFetch<UserResponseDto>("/users", {
  method: "POST",
  body: JSON.stringify(data),
});
export const deleteUser = (id: string) => apiFetch<void>(`/users/${id}`, { method: "DELETE" });

export const getConnections = () => apiFetch<ConnectionResponseDto[]>("/connections");
export const createConnection = (data: CreateConnectionDto) => apiFetch<ConnectionResponseDto>("/connections", {
  method: "POST",
  body: JSON.stringify(data),
});
export const deleteConnection = (id: string) => apiFetch<void>(`/connections/${id}`, { method: "DELETE" });

export const getMonitorings = () => apiFetch<MonitoringResponseDto[]>("/monitorings");
export const getDashboard = (params?: Record<string, string>) => apiFetch<DashboardResponseDto>(buildUrl("/dashboard", params).replace(BASE_URL, ""));
