export const incrementAction = () => {
  return {
    type: "INCREMENT",
    // payload: null,
  };
};

export const decrementAction = () => {
  return {
    type: "DECREMENT",
    // payload: null,
  };
};

export const resetAction = () => {
  return {
    type: "RESET",
    // payload: null,
  };
};

export const saveUserNameAction = (username) => {
  return {
    type: "SAVE_USERNAME",
    payload: username,
  };
};
