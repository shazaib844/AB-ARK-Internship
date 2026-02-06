import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const fetchProducts = async () => {
  const res = await api.get("/products");
  return res.data.products;
};
