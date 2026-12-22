import { SET_FILTER } from "../actions";

const initialState = {
  users: [
    { id: 1, name: "Алексей Смирнов" },
    { id: 2, name: "Мария Иванова" },
    { id: 3, name: "Дмитрий Кузнецов" },
    { id: 4, name: "Елена Попова" },
    { id: 5, name: "Андрей Соколов" },
    { id: 6, name: "Ольга Новикова" },
  ],
  filter: "",
};

export const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };
    default:
      return state;
  }
};
