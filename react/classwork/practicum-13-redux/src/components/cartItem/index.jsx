import { useDispatch } from "react-redux";
import { addToCart, updateQuantity, removeFromCart } from "../../redux/actions";

function CartItem({ item }) {
  const dispatch = useDispatch();

  if (!item) return null;

  return (
    <div>
      <span>{item.name}</span>
      <span>{item.price}</span>
      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) =>
          dispatch(updateQuantity(item.id, Number(e.target.value)))
        }
      />
      {/* Передаем весь объект item, редьюсер сам увеличит quantity на 1 */}
      <button onClick={() => dispatch(addToCart(item))}>Add to cart</button>
      {/* Передаем только item.id, как ожидает case "REMOVE_FROM_CART" */}
      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove from cart
      </button>
    </div>
  );
}

export default CartItem;
