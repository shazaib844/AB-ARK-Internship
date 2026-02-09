import api from "./axios";

// --- Product Type ---
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

// --- API Functions ---

// 1️⃣ Get Products with pagination & search
export const getProducts = async ({
  limit = 10,
  skip = 0,
  search = "",
}: {
  limit?: number;
  skip?: number;
  search?: string;
}) => {
  const response = await api.get("/products", {
    params: { limit, skip, q: search },
  });
  return response.data; // dummyjson returns { products: Product[], total, skip, limit }
};

// 2️⃣ Add Product
export const addProduct = async (data: Omit<Product, "id">) => {
  const response = await api.post("/products/add", data);
  return response.data;
};

// 3️⃣ Update Product
export const updateProduct = async ({
  id,
  data,
}: {
  id: number;
  data: Partial<Omit<Product, "id">>;
}) => {
  const response = await api.put(`/products/${id}`, data);
  return response.data;
};

// 4️⃣ Delete Product
export const deleteProduct = async (id: number) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
