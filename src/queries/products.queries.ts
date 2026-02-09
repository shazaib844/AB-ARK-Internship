import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/products.api";

import type { Product } from "../api/products.api";

// Type for API response
export interface GetProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// --- Fetch Products Hook ---
export const useProducts = ({
  page = 1,
  limit = 10,
  search = "",
}: {
  page?: number;
  limit?: number;
  search?: string;
}) => {
  const skip = (page - 1) * limit;

  return useQuery<GetProductsResponse, Error>({
    queryKey: ["products", { page, limit, search }],
    queryFn: () => getProducts({ limit, skip, search }),
    placeholderData: keepPreviousData, // smooth pagination UX
  });
};

// --- Add Product Hook ---
export const useAddProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Product, "id">) => addProduct(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
};

// --- Update Product Hook ---
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<Omit<Product, "id">>;
    }) => updateProduct({ id, data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
};

// --- Delete Product Hook ---
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
};
