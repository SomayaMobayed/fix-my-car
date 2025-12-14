import baseUrl from '../Api/Base_Url';

const DeleteData = async (url, config = {}) => {
  try {
    // ✅ استخدم المفتاح الصحيح للتوكن
    const token = localStorage.getItem('access_token'); 
    
    const finalConfig = {
      ...config,
      headers: {
        ...(config.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };

    const res = await baseUrl.delete(url, finalConfig);
    return res.data;
  } catch (error) {
    console.error('Error in DeleteData:', error);
    throw error;
  }
};

export default DeleteData;
