import React from "react";
import type { Product } from "../../../api/products.api";
import DeleteButton from "./DeleteButton";

interface ProductRowProps {
  product: Product;
  onEdit: (product: Product) => void;
}

const ProductRow: React.FC<ProductRowProps> = ({ product, onEdit }) => {
  return (
    <tr className="border-b">
      <td className="p-2">{product.id}</td>
      <td className="p-2">{product.title}</td>
      <td className="p-2">{product.brand}</td>
      <td className="p-2">{product.category}</td>
      <td className="p-2">${product.price}</td>
      <td className="p-2 flex gap-2">
        <button
          onClick={() => onEdit(product)}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>
        <DeleteButton productId={product.id} />
      </td>
    </tr>
  );
};

export default ProductRow;
