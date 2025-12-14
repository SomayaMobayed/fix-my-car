import axios from "axios";
import {
  CREATE_EMPLOYEE_REQUEST,
  CREATE_EMPLOYEE_SUCCESS,
  CREATE_EMPLOYEE_FAIL
} from "./../typs";

const API_URL = "http://127.0.0.1:8000/api";

export const createEmployee = (employeeData) => async (dispatch, getState) => {
  try {
    dispatch({ type: CREATE_EMPLOYEE_REQUEST });

    // الحصول على التوكن من state أو localStorage
    const { auth: { token } } = getState();
    // أو const token = localStorage.getItem('access_token');

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await axios.post(`${API_URL}/createEmployee`, employeeData, config);

    dispatch({
      type: CREATE_EMPLOYEE_SUCCESS,
      payload: data.data,
    });
  } catch (error) {
    dispatch({
      type: CREATE_EMPLOYEE_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};
