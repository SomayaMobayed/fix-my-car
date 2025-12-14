import axios from "axios";

const baseUrl = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

baseUrl.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token'); // ✅ المفتاح الصحيح
    console.log("Axios Interceptor: Checking token...");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Axios Interceptor: Token found and set to Authorization header.");
    } else {
      console.log("Axios Interceptor: No token found in localStorage.");
    }

    console.log("Axios Interceptor: Request config headers:", config.headers);
    return config;
  },
  (error) => Promise.reject(error)
);

export default baseUrl;
