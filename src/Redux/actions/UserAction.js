import { Get_All_Users, Get_Error } from "./../typs";
import GetData from "./../../hooks/GetData";
export const GetAllUsers = () => async (dispatch) => {
  try {
    const response = await GetData('/api/getUser');

    dispatch({
      type: Get_All_Users,
      payload: Array.isArray(response) ? response : Object.values(response)
    });
  } catch (e) {
    dispatch({
      type: Get_Error,
      payload: e.message || "حدث خطأ في تحميل البيانات",
    });
  }
};
