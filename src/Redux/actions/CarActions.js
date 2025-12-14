import axios from 'axios';
import { toast } from 'react-toastify';
import {
  CAR_REGISTER_REQUEST,
  CAR_REGISTER_SUCCESS,
  CAR_REGISTER_FAIL,
  CAR_REGISTER_RESET,
  CAR_DETAILS_REQUEST,
  CAR_DETAILS_SUCCESS,
  CAR_DETAILS_FAIL,
  CAR_DETAILS_RESET,
  USER_CARS_REQUEST,
  USER_CARS_SUCCESS,
  USER_CARS_FAIL,
  USER_CARS_RESET,
  CAR_DELETE_REQUEST,
  CAR_DELETE_SUCCESS,
  CAR_DELETE_FAIL,
  CAR_DELETE_RESET,
} from '../typs';

const API_URL = 'http://127.0.0.1:8000/api';

// Register Car
export const registerCar = (carData) => async (dispatch) => {
  try {
    dispatch({ type: CAR_REGISTER_REQUEST });
    const token = localStorage.getItem('access_token');
    const config = { headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' } };
    const { data } = await axios.post(`${API_URL}/storeCar`, carData, config);
    dispatch({ type: CAR_REGISTER_SUCCESS, payload: data });
    toast.success('تم تسجيل السيارة بنجاح');
  } catch (error) {
    dispatch({ type: CAR_REGISTER_FAIL, payload: error.response?.data?.message || error.message });
    toast.error(error.response?.data?.message || 'حدث خطأ أثناء تسجيل السيارة');
  }
};
export const resetCarRegistration = () => (dispatch) => dispatch({ type: CAR_REGISTER_RESET });

// Get Car by Plate
export const getCarByPlate = (plateNumber) => async (dispatch) => {
  try {
    dispatch({ type: CAR_DETAILS_REQUEST });
    const token = localStorage.getItem('access_token');
    const config = { headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' } };
    const { data } = await axios.get(`${API_URL}/getCarByPlate/${plateNumber}`, config);
    dispatch({ type: CAR_DETAILS_SUCCESS, payload: data.car });
  } catch (error) {
    dispatch({ type: CAR_DETAILS_FAIL, payload: error.response?.data?.message || error.message });
    toast.error(error.response?.data?.message || 'حدث خطأ أثناء جلب معلومات السيارة');
  }
};
export const resetCarDetails = () => (dispatch) => dispatch({ type: CAR_DETAILS_RESET });

// Get User Cars
export const getUserCars = () => async (dispatch) => {
  try {
    dispatch({ type: USER_CARS_REQUEST });
    const token = localStorage.getItem('access_token');
    const config = { headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' } };
    const { data } = await axios.get(`${API_URL}/getUserCars`, config);
    dispatch({ type: USER_CARS_SUCCESS, payload: data.cars });
  } catch (error) {
    dispatch({ type: USER_CARS_FAIL, payload: error.response?.data?.message || error.message });
    toast.error(error.response?.data?.message || 'حدث خطأ أثناء جلب سيارات المستخدم');
  }
};
export const resetUserCars = () => (dispatch) => dispatch({ type: USER_CARS_RESET });

// Delete Car by Plate
export const deleteCarByPlate = (plateNumber) => async (dispatch) => {
  try {
    dispatch({ type: CAR_DELETE_REQUEST });
    const token = localStorage.getItem('access_token');
    const config = { headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' } };
    await axios.delete(`${API_URL}/deleteCarByPlate/${plateNumber}`, config);
    dispatch({ type: CAR_DELETE_SUCCESS, payload: plateNumber });
    toast.success('تم حذف السيارة بنجاح');
  } catch (error) {
    dispatch({ type: CAR_DELETE_FAIL, payload: error.response?.data?.message || error.message });
    toast.error(error.response?.data?.message || 'حدث خطأ أثناء حذف السيارة');
  }
};
export const resetDeleteCar = () => (dispatch) => dispatch({ type: CAR_DELETE_RESET });
