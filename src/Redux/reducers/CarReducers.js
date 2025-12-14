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
} from './../typs';

// Car Registration Reducer
export const carRegisterReducer = (state = {}, action) => {
  switch (action.type) {
    case CAR_REGISTER_REQUEST: return { loading: true, error: null };
    case CAR_REGISTER_SUCCESS: return { loading: false, success: true, car: action.payload };
    case CAR_REGISTER_FAIL: return { loading: false, error: action.payload };
    case CAR_REGISTER_RESET: return {};
    default: return state;
  }
};

// Car Details Reducer
export const carDetailsReducer = (state = { loading: false, car: {} }, action) => {
  switch (action.type) {
    case CAR_DETAILS_REQUEST: return { ...state, loading: true, error: null };
    case CAR_DETAILS_SUCCESS: return { loading: false, car: action.payload };
    case CAR_DETAILS_FAIL: return { loading: false, error: action.payload };
    case CAR_DETAILS_RESET: return { loading: false, car: {} };
    default: return state;
  }
};

// User Cars Reducer
export const userCarsReducer = (state = { loading: false, cars: [] }, action) => {
  switch (action.type) {
    case USER_CARS_REQUEST: return { ...state, loading: true, error: null };
    case USER_CARS_SUCCESS: return { loading: false, cars: action.payload, error: null };
    case USER_CARS_FAIL: return { loading: false, error: action.payload, cars: [] };
    case USER_CARS_RESET: return { loading: false, cars: [], error: null };
    default: return state;
  }
};

// Car Delete Reducer
export const carDeleteReducer = (state = {}, action) => {
  switch (action.type) {
    case CAR_DELETE_REQUEST: return { loading: true, error: null };
    case CAR_DELETE_SUCCESS: return { loading: false, success: true, deletedPlate: action.payload };
    case CAR_DELETE_FAIL: return { loading: false, error: action.payload };
    case CAR_DELETE_RESET: return {};
    default: return state;
  }
};
