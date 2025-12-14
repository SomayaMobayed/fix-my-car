import baseUrl from '../Api/Base_Url';

const PostData = async (url, data = {}, config = {}) => {
  try {
    // ✅ تأكد من المفتاح الصحيح للتوكن
    const token = localStorage.getItem('access_token'); 
    
    const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
    
    const finalConfig = {
      ...config,
      headers: {
        ...(config.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };

    // ✅ دع Axios يحدد Content-Type تلقائيًا إذا كان FormData
    if (!isFormData && !finalConfig.headers['Content-Type']) {
      finalConfig.headers['Content-Type'] = 'application/json';
    }

    const res = await baseUrl.post(url, data, finalConfig);
    return res.data;
  } catch (error) {
    console.error('Error in PostData:', error);
    throw error;
  }
};

export default PostData;
