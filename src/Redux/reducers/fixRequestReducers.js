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

const initialState = {
  loading: false,
  error: null,
  fixRequests: [],
  success: false
};

export const fixRequestReducer = (state = initialState, action) => {
  switch (action.type) {
    // ➕ Store Fix Request
    case STORE_FIX_REQUEST:
      return { ...state, loading: true, error: null, success: false };
    case STORE_FIX_REQUEST_SUCCESS:
      return { ...state, loading: false, success: true, fixRequests: [...state.fixRequests, action.payload] };
    case STORE_FIX_REQUEST_FAIL:
      return { ...state, loading: false, error: action.payload, success: false };

    // 📥 Get All Fix Requests
    case GET_ALL_FIX_REQUESTS:
      return { ...state, loading: true, error: null };
    case GET_ALL_FIX_REQUESTS_SUCCESS:
      return { ...state, loading: false, fixRequests: action.payload, error: null };
    case GET_ALL_FIX_REQUESTS_FAIL:
      return { ...state, loading: false, error: action.payload, fixRequests: [] };

    // 🗑️ Delete Fix Request
    case DELETE_FIX_REQUEST:
      return { ...state, loading: true, error: null };
    case DELETE_FIX_REQUEST_SUCCESS:
      return {
        ...state,
        loading: false,
        fixRequests: state.fixRequests.filter(req => req.id !== action.payload),
        error: null
      };
    case DELETE_FIX_REQUEST_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
