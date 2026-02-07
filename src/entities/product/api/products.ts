import { apiClient } from "@/shared/api";
import type { ProductsResponse } from "../model/types";

export const productsApi = {
  getProducts: async (limit = 12, skip = 0): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `/products?limit=${limit}&skip=${skip}`
    );
    return data;
  },
};
