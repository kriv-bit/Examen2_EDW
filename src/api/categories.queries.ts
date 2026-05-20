import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "./categories";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => categoriesApi.list().then((res) => res.data),
  });
};
