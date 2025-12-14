import {
  CREATE_PIECE_REQUEST,
  CREATE_PIECE_SUCCESS,
  CREATE_PIECE_FAIL
} from "./../typs";

const initialState = {
  loading: false,
  piece: null,
  error: null
};

export const pieceReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_PIECE_REQUEST:
      return { ...state, loading: true, error: null };
    case CREATE_PIECE_SUCCESS:
      return { ...state, loading: false, piece: action.payload };
    case CREATE_PIECE_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
