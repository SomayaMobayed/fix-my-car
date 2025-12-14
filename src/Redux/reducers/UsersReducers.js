import { Get_All_Users, Get_Error } from "../typs";

const initialState = {
  Users: [],
  loading: true,
  error: null
};

const UsersReducers = (state = initialState, action) => {
  switch (action.type) {
    case Get_All_Users:
      return {
        ...state,
        Users: action.payload,
        loading: false,
      };
    case Get_Error:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default UsersReducers;
