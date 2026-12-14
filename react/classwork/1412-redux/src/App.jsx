import { useSelector, useDispatch } from "react-redux";
import { incrementAction, decrementAction, resetAction } from "./redux/actions";

function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(incrementAction())}>Increment</button>
      <button onClick={() => dispatch(decrementAction())}>Decrement</button>
      <button onClick={() => dispatch(resetAction())}>Reset</button>
    </div>
  );
}

export default App;
