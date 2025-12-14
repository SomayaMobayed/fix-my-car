import axios from 'axios';
import {
  STORE_FIX_REQUEST,
  STORE_FIX_REQUEST_SUCCESS,
  STORE_FIX_REQUEST_FAIL,
  GET_ALL_FIX_REQUESTS,
  GET_ALL_FIX_REQUESTS_SUCCESS,
  GET_ALL_FIX_REQUESTS_FAIL,
  DELETE_FIX_REQUEST,
  DELETE_FIX_REQUEST_SUCCESS,
  DELETE_FIX_REQUEST_FAIL
} from '../typs';

const API_URL = 'http://127.0.0.1:8000/api';

// ➕ إضافة طلب تصليح جديد
export const storeFixRequest = (carId, description, location) => async (dispatch) => {
  try {
    if (!carId) {
      dispatch({ type: STORE_FIX_REQUEST_FAIL, payload: "carId غير معرف" });
      return;
    }

    dispatch({ type: STORE_FIX_REQUEST });

    const token = localStorage.getItem('access_token');
    const response = await axios.post(`${API_URL}/storeFixRequest`, {
      car_id: carId,
      description,
      location,
      status: 'قيد الانتظار'
    }, {
      headers: { Authorization: token ? `Bearer ${token}` : '' }
    });

    dispatch({ type: STORE_FIX_REQUEST_SUCCESS, payload: response.data });

    // تحديث القائمة بعد الإضافة
    dispatch(getAllFixRequests(carId));
    return response.data;
  } catch (error) {
    dispatch({ type: STORE_FIX_REQUEST_FAIL, payload: error.response?.data?.message || 'حدث خطأ أثناء إرسال طلب التصليح' });
    throw error;
  }
};

// 📥 جلب جميع طلبات التصليح لسيارة معينة
export const getAllFixRequests = (carId) => async (dispatch) => {
  try {
    if (!carId) {
      dispatch({ type: GET_ALL_FIX_REQUESTS_FAIL, payload: "carId غير معرف" });
      return;
    }

    dispatch({ type: GET_ALL_FIX_REQUESTS });

    const token = localStorage.getItem('access_token');
    const response = await axios.get(`${API_URL}/getAllFixRequests?car_id=${carId}`, {
      headers: { Authorization: token ? `Bearer ${token}` : '' }
    });

    dispatch({ type: GET_ALL_FIX_REQUESTS_SUCCESS, payload: response.data.fixRequests || [] });
    return response.data.fixRequests || [];
  } catch (error) {
    dispatch({ type: GET_ALL_FIX_REQUESTS_FAIL, payload: error.response?.data?.message || 'حدث خطأ أثناء جلب طلبات التصليح' });
    throw error;
  }
};

// 🗑️ حذف طلب تصليح
export const deleteFixRequest = (requestId, carId) => async (dispatch) => {
  try {
    if (!requestId) {
      dispatch({ type: DELETE_FIX_REQUEST_FAIL, payload: "requestId غير معرف" });
      return;
    }

    dispatch({ type: DELETE_FIX_REQUEST });

    const token = localStorage.getItem('access_token');
    const response = await axios.delete(`${API_URL}/deleteFixRequest/${requestId}`, {
      headers: { Authorization: token ? `Bearer ${token}` : '' }
    });

    dispatch({ type: DELETE_FIX_REQUEST_SUCCESS, payload: requestId });

    // تحديث القائمة بعد الحذف
    if (carId) {
      dispatch(getAllFixRequests(carId));
    }
    return response.data;
  } catch (error) {
    dispatch({ type: DELETE_FIX_REQUEST_FAIL, payload: error.response?.data?.message || 'حدث خطأ أثناء حذف طلب التصليح' });
    throw error;
  }
};
