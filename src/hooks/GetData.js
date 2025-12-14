import baseUrl from "./../Api/Base_Url";

const GetData = async (url, params) => {
  try {
    const token = localStorage.getItem('access_token'); // ✅ المفتاح الصحيح
    
    const config = {
      ...params,
      headers: {
        ...(params?.headers || {}),
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    };

    console.log('Making request to:', url);
    const res = await baseUrl.get(url, config);
    return res.data;
  } catch (error) {
    console.error('Error in GetData:', error);
    throw error;
  }
};

export default GetData; // ✅ لازم يكون موجود
