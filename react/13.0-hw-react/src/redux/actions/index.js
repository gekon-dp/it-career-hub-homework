export const SET_FILTER = "SET_FILTER";

export const setFilter = (filterText) => ({
  type: SET_FILTER,
  payload: filterText,
});
