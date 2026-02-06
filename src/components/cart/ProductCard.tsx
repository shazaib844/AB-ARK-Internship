import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { useUIStore } from "../../zustand/uiStore";
import { Button } from "@/components/ui/button";
import type { Product } from "../../types/productType";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const dispatch = useDispatch();
  const openCart = useUIStore(s => s.openCart);

  const handleAdd = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    openCart();
  };

  return (
    <div className="border rounded-xl p-4 space-y-3">
      <img src={product.thumbnail} className="h-40 w-full object-cover" />
      <h3 className="font-semibold">{product.title}</h3>
      <p>${product.price}</p>
      <Button onClick={handleAdd}>Add to Cart</Button>
    </div>
  );
}
