import { useDispatch } from "react-redux";
import { removeFromCart } from "../../store/cartSlice";
import { Button } from "@/components/ui/button";
import type { CartItem as CartItemType } from "../../store/cartSlice";

type Props = {
  item: CartItemType;
};

export default function CartItem({ item }: Props) {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-3 mb-3">
      <img src={item.thumbnail} className="h-12 w-12" />
      <div className="flex-1">
        <p>{item.title}</p>
        <p>${item.price} x {item.quantity}</p>
      </div>
      <Button size="sm" onClick={() => dispatch(removeFromCart(item.id))}>
        ✕
      </Button>
    </div>
  );
}
