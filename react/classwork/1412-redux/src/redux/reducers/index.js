const initialState = {
  count: 0,
  username: "John Doe",
};

export const counterReducer = (state = initialState, action) => {
  if (action.type === "SAVE_USERNAME") {
    return {
      ...state,
      username: action.payload,
    };
  }

  if (action.type === "INCREMENT") {
    return {
      ...state,
      count: state.count + 1,
    };
  }

  if (action.type === "DECREMENT") {
    return {
      ...state,
      count: state.count - 1,
    };
  }

  if (action.type === "RESET") {
    return {
      ...state,
      count: 0,
    };
  }

  return state;
};

export default counterReducer;
