import { LOGIN_SUCCESS, LOGOUT, SET_LOADING, SET_ERROR, REGISTER_SUCCESS } from '../typs';
import baseUrl from './../../Api/Base_Url';

// Login User
export const loginUser = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: SET_LOADING, payload: true });

    const response = await baseUrl.post('/api/login', { email, password });

    const token = response.data.access_token; // ✅ المفتاح الصحيح
    const user = response.data.user;

    if (token && user) {
      localStorage.setItem('access_token', token); // ✅ تخزين باسم access_token
      localStorage.setItem('user', JSON.stringify(user));

      dispatch({
        type: LOGIN_SUCCESS,
        payload: { user, token }
      });

      return { success: true, token, user };
    }

    return { success: false, error: response.data.message || 'فشل تسجيل الدخول' };
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'حدث خطأ في تسجيل الدخول';
    dispatch({ type: SET_ERROR, payload: errorMessage });
    return { success: false, error: errorMessage };
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};

// Register User
export const registerUser = (userData) => async (dispatch) => {
  try {
    dispatch({ type: SET_LOADING, payload: true });

    const response = await baseUrl.post('/api/register', {
      first_name: userData.firstName,
      last_name: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      password: userData.password,
      password_confirmation: userData.passwordConfirmation
    });

    const token = response.data.access_token; // ✅ نفس المفتاح مثل login
    const user = response.data.user;

    if (user && token) {
      localStorage.setItem('access_token', token);
      localStorage.setItem('user', JSON.stringify(user));

      dispatch({
        type: REGISTER_SUCCESS,
        payload: { user, token }
      });

      return { success: true, token, user };
    }

    return { success: false, error: response.data.message || 'فشل إنشاء الحساب' };
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'حدث خطأ في التسجيل';
    dispatch({ type: SET_ERROR, payload: errorMessage });
    return { success: false, error: errorMessage };
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};

// Logout User
export const logoutUser = () => (dispatch) => {
  localStorage.removeItem('access_token'); // ✅ إزالة المفتاح الصحيح
  localStorage.removeItem('user');
  dispatch({ type: LOGOUT });
};

// Check Auth Status
export const checkAuthStatus = () => (dispatch) => {
  const token = localStorage.getItem('access_token'); // ✅ قراءة المفتاح الصحيح
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (token && user) {
    dispatch({
      type: LOGIN_SUCCESS,
      payload: { user, token }
    });
  } else {
    dispatch({ type: LOGOUT });
  }
};
