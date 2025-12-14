import { combineReducers } from 'redux';

// Auth & Users
import AuthReducers from './AuthReducers';
import UsersReducers from './UsersReducers';

// Cars
import { carRegisterReducer, carDetailsReducer, userCarsReducer, carDeleteReducer } from './CarReducers';

// Fix Requests
import { fixRequestReducer } from './fixRequestReducers';

// Employees
import { employeeReducer } from './employeeReducer';

// Departments
import { departmentReducer } from './departmentReducer';

// Pieces
import { pieceReducer } from './pieceReducer';

export default combineReducers({
  auth: AuthReducers,
  AllUsers: UsersReducers,
  carRegister: carRegisterReducer,
  carDetails: carDetailsReducer,
  userCars: userCarsReducer,
  carDelete: carDeleteReducer,
  fixRequests: fixRequestReducer,
  employee: employeeReducer,
  departments: departmentReducer,
  piece: pieceReducer,
});
