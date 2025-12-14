import {
  GET_DEPARTMENTS_REQUEST,
  GET_DEPARTMENTS_SUCCESS,
  GET_DEPARTMENTS_FAIL
} from "./../typs";

const initialState = {
  loading: false,
  departments: [],
  error: null
};

export const departmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_DEPARTMENTS_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_DEPARTMENTS_SUCCESS:
      return { ...state, loading: false, departments: action.payload };
    case GET_DEPARTMENTS_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
