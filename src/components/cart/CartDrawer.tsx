import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useUIStore } from "../../zustand/uiStore";
import CartItem from "./CartItem";
import { Button } from "@/components/ui/button";

export default function CartDrawer() {
  const { isCartOpen, closeCart } = useUIStore();
  const items = useSelector((state: RootState) => state.cart.items);

  if (!isCartOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg p-4">
      <Button variant="ghost" onClick={closeCart}>Close</Button>
      <h2 className="text-xl font-bold mb-4">Cart</h2>
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
