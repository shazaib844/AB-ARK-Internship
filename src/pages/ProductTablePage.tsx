import { useState } from "react";
import { useProducts } from "../queries/products.queries";
import Loader from "../components/tanstack/ui/Loader";
import ErrorBox from "../components/tanstack/ui/ErrorBox";
import ProductTable from "../components/tanstack table/ProductTable";
import TableSearch from "../components/tanstack table/TableSearch";
import TablePagination from "../components/tanstack table/TablePagination";
import PageWrapper from "../components/tanstack/layout/PageWrapper";

const ProductTablePage = () => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);
  const [search, setSearch] = useState("");

  // Fetch 15 items from API
  const { data, isLoading, isError } = useProducts({
    page: 1,
    limit: 15,
    search: "",
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox message="Failed to load products" />;

  // Client-side pagination
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = data.products.slice(startIndex, endIndex);

  return (
    <PageWrapper>
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-center">Products</h1>

        <TableSearch value={search} onChange={setSearch} />

        <ProductTable data={paginatedData} search={search} />

        <TablePagination
          page={page}
          limit={pageSize}
          total={data.products.length}
          onPageChange={setPage}
        />
      </div>
    </PageWrapper>
  );
};

export default ProductTablePage;
