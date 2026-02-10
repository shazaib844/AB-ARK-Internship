type Props = {
  value: string;
  onChange: (val: string) => void;
};

const TableSearch = ({ value, onChange }: Props) => {
  return (
    <div style={{ marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: 8 }}
      />
    </div>
  );
};

export default TableSearch;
