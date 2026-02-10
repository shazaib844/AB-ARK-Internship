import Button from "../tanstack/ui/Button";

type Props = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
};

const TablePagination = ({ page, limit, total, onPageChange }: Props) => {
  const totalPages = Math.ceil(total / limit);

  return (
    <div style={{ marginTop: 16 }}>
      <Button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        style={{ marginRight: 8 }}
      >
        Prev
      </Button>

      <span>
        Page {page} of {totalPages}
      </span>

      <Button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        style={{ marginLeft: 8 }}
      >
        Next
      </Button>
    </div>
  );
};

export default TablePagination;
