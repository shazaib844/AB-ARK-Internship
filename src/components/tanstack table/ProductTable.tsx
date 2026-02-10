import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  getFilteredRowModel,
} from "@tanstack/react-table";

import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { useState } from "react";

import { MdPermIdentity } from "react-icons/md";
import { MdOutlineTitle } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import { RiNumbersLine } from "react-icons/ri";
import { GiBookPile } from "react-icons/gi";
import { LuArrowUpDown } from "react-icons/lu";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  stock: number;
};

const ProductTable = ({
  data,
  search,
}: {
  data: Product[];
  search: string;
}) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: "id",
      header: () => (
        <span>
          {" "}
          <MdPermIdentity /> ID <LuArrowUpDown />
        </span>
      ),
    },
    {
      accessorKey: "title",
      header: () => (
        <span>
          {" "}
          <MdOutlineTitle /> Title <LuArrowUpDown />
        </span>
      ),
    },
    {
      accessorKey: "price",
      header: () => (
        <span>
          {" "}
          <FaDollarSign /> Price <LuArrowUpDown />
        </span>
      ),
    },
    {
      accessorKey: "category",
      header: () => (
        <span>
          {" "}
          <BiCategory /> Category <LuArrowUpDown />
        </span>
      ),
    },
    {
      accessorKey: "rating",
      header: () => (
        <span>
          {" "}
          <RiNumbersLine /> Rating <LuArrowUpDown />
        </span>
      ),
    },
    {
      accessorKey: "stock",
      header: () => (
        <span>
          {" "}
          <GiBookPile /> Stock <LuArrowUpDown />
        </span>
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter: search,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <table border={1} cellPadding={8} cellSpacing={0}>
      <thead>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((header) => (
              <th
                key={header.id}
                onClick={header.column.getToggleSortingHandler()}
                style={{ cursor: "pointer" }}
              >
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
                {{
                  asc: "",
                  desc: "",
                }[header.column.getIsSorted() as string] ?? null}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;
