import { http, type ApiResponse } from "./http";

export interface CategoryResponse {
  id: number;
  nombre: string;
  descripcion: string;
}

export const categoriesApi = {
  list: () => http<ApiResponse<CategoryResponse[]>>("/api/categorias"),
};
