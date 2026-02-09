import React, { useState } from "react";
import { useDeleteProduct } from "../../../queries/products.queries";

interface DeleteButtonProps {
  productId: number;
}

const DeleteButton: React.FC<DeleteButtonProps> = ({ productId }) => {
  const [loading, setLoading] = useState(false);
  const deleteMutation = useDeleteProduct();

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      setLoading(true);
      await deleteMutation.mutateAsync(productId);
      setLoading(false);
      alert("Product deleted successfully!");
    } catch (error) {
      setLoading(false);
      alert("Failed to delete product.");
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading || deleteMutation.isPending}
      className="px-2 py-1 bg-red-500 text-white rounded disabled:opacity-50"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
};

export default DeleteButton;
