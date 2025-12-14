import {
  CREATE_EMPLOYEE_REQUEST,
  CREATE_EMPLOYEE_SUCCESS,
  CREATE_EMPLOYEE_FAIL
} from "./../typs";

const initialState = {
  loading: false,
  employee: null,
  error: null
};

export const employeeReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_EMPLOYEE_REQUEST:
      return { ...state, loading: true, error: null };
    case CREATE_EMPLOYEE_SUCCESS:
      return { ...state, loading: false, employee: action.payload };
    case CREATE_EMPLOYEE_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
