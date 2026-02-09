import React, { useState } from "react";
import { useProducts } from "../queries/products.queries";
import ProductList from "../components/tanstack/products/ProductList";
import Loader from "../components/tanstack/ui/Loader";
import ErrorBox from "../components/tanstack/ui/ErrorBox";
import EditProductModal from "../components/tanstack/products/EditProductModal";
import type { Product } from "../api/products.api";
import PageWrapper from "../components/tanstack/layout/PageWrapper";

const ProductsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const limit = 10; // items per page

  const { data, isLoading, isError, error } = useProducts({
    page,
    limit,
  });

  // Pagination handlers
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () => {
    if (data && data.total) {
      const totalPages = Math.ceil(data.total / limit);
      setPage((prev) => Math.min(prev + 1, totalPages));
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
  };

  const closeEditModal = () => {
    setEditingProduct(null);
  };

  return (
    <PageWrapper>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Products</h1>

        {isLoading && <Loader />}
        {isError && (
          <ErrorBox message={error?.message || "Something went wrong"} />
        )}

        {data && <ProductList products={data.products} onEdit={handleEdit} />}

        {data && data.total > limit && (
          <div className="flex justify-between mt-4">
            <button
              onClick={handlePrevPage}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page {page} of {Math.ceil(data.total / limit)}
            </span>
            <button
              onClick={handleNextPage}
              disabled={page === Math.ceil(data.total / limit)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}

        {editingProduct && (
          <EditProductModal product={editingProduct} onClose={closeEditModal} />
        )}
      </div>
    </PageWrapper>
  );
};
export default ProductsPage;
