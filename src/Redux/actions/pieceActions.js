import axios from "axios";
import {
  CREATE_PIECE_REQUEST,
  CREATE_PIECE_SUCCESS,
  CREATE_PIECE_FAIL
} from "./../typs";

const API_URL = "http://127.0.0.1:8000/api";

export const createPiece = (pieceData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_PIECE_REQUEST });

    const { data } = await axios.post(`${API_URL}/createPieces`, pieceData);

    dispatch({
      type: CREATE_PIECE_SUCCESS,
      payload: data.data
    });
  } catch (error) {
    dispatch({
      type: CREATE_PIECE_FAIL,
      payload: error.response?.data?.message || error.message
    });
  }
};
