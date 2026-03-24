import React from "react";

export const initialState = {
  basket: [],
  user: null,
};

const AppReducer = (state, action) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.user,
      };

    default:
      return state;
  }
};

export default AppReducer;
