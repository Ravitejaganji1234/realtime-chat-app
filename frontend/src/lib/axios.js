// import axios from "axios";

// export const axiosInstance = axios.create({
//   baseURL: import.meta.env.MODE === "development" ? "http://192.168.31.66:5001/api" : "/api",
//   withCredentials: true,
// });


// import axios from "axios";

// export const axiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_URL
//     ? import.meta.env.VITE_API_URL + "/api"
//     : "http://192.168.31.66:5001/api",
//   withCredentials: true, // enable cookies
// });
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://backend:5001";

export const axiosInstance = axios.create({
  baseURL: `${BASE_URL}/api`, // internal API path
  withCredentials: true, // include cookies if needed
});
