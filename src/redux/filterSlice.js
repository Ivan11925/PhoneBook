const SET_FILTER = "filter/setFilter";

export const setFilter = (value) => ({
  type: SET_FILTER,
  payload: value,
});

const initialState = { value: "" };

export const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      return {
        ...state,
        value: action.payload,
      };
    default:
      return state;
  }
};

export const getFilter = (state) => state.filter.value;
