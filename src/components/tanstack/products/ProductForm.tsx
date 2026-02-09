import React, { useState } from "react";
import { useAddProduct } from "../../../queries/products.queries";
import type { Product } from "../../../api/products.api";

interface ProductFormProps {
  onSuccess?: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSuccess }) => {
  const addMutation = useAddProduct();

  const [formData, setFormData] = useState<Omit<Product, "id">>({
    title: "",
    description: "",
    price: 0,
    brand: "",
    category: "",
    thumbnail: "",
    images: [],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMutation.mutateAsync(formData);
      alert("Product added successfully!");
      setFormData({
        title: "",
        description: "",
        price: 0,
        brand: "",
        category: "",
        thumbnail: "",
        images: [],
      });
      if (onSuccess) onSuccess();
    } catch (error) {
      alert("Failed to add product.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded shadow mb-4">
      <div className="mb-2">
        <label className="block font-semibold">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      <div className="mb-2">
        <label className="block font-semibold">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      <div className="mb-2">
        <label className="block font-semibold">Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 w-full"
          required
          min={0}
        />
      </div>

      <div className="mb-2">
        <label className="block font-semibold">Brand</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      <div className="mb-2">
        <label className="block font-semibold">Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      <div className="mb-2">
        <label className="block font-semibold">Thumbnail URL</label>
        <input
          type="text"
          name="thumbnail"
          value={formData.thumbnail}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded mt-2"
        disabled={addMutation.isPending}
      >
        {addMutation.isPending ? "Adding..." : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
