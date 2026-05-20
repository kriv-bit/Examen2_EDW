import { http, type ApiResponse } from "./http";

export type Role = "ADMIN" | "TECNICO" | "USUARIO";

export interface User {
  id: number;
  username: string;
  email: string;
  nombre: string;
  apellido: string;
  role: Role;
}

export interface JwtResponse {
  token: string;
  type: string;
  id: number;
  username: string;
  email: string;
  nombre: string;
  apellido: string;
  role: Role;
}

export interface LoginDto {
  username: string;
  password: string;
}

export const authApi = {
  login: (dto: LoginDto) =>
    http<ApiResponse<JwtResponse>>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(dto),
    }),
};
