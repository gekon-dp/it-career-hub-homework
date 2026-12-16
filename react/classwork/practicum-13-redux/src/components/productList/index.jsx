import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions";

function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart);
  console.log(cart);

  return (
    <div>
      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id}>
          <span>{product.name} - </span>
          <span>cost:{product.price}$ </span>
          <button onClick={() => dispatch(addToCart(product))}>
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
