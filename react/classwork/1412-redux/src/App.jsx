import { useSelector, useDispatch } from "react-redux";
import { incrementAction, decrementAction, resetAction } from "./redux/actions";
import { useState } from "react";
import { saveUserNameAction } from "./redux/actions";

function App() {
  const [name, setName] = useState("");

  const count = useSelector((state) => state.count);
  const username = useSelector((state) => state.username);

  const dispatch = useDispatch();
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(incrementAction())}>Increment</button>
      <button onClick={() => dispatch(decrementAction())}>Decrement</button>
      <button onClick={() => dispatch(resetAction())}>Reset</button>
      <br />
      <br />
      <br />
      <br />
      <div>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button onClick={() => dispatch(saveUserNameAction(name))}>save</button>
        <h4>Username: {username}</h4>
      </div>
    </div>
  );
}

export default App;
