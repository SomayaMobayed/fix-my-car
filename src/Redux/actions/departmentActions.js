import axios from "axios";
import {
  GET_DEPARTMENTS_REQUEST,
  GET_DEPARTMENTS_SUCCESS,
  GET_DEPARTMENTS_FAIL
} from "./../typs";

const API_URL = "http://127.0.0.1:8000/api";

export const getDepartments = () => async (dispatch) => {
  try {
    dispatch({ type: GET_DEPARTMENTS_REQUEST });

    const { data } = await axios.get(`${API_URL}/showAllDept`);

    dispatch({
      type: GET_DEPARTMENTS_SUCCESS,
      payload: data["0"] // لأن الأقسام موجودة داخل المفتاح "0"
    });
  } catch (error) {
    dispatch({
      type: GET_DEPARTMENTS_FAIL,
      payload: error.response?.data?.message || error.message
    });
  }
};
