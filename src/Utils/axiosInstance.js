// src/axiosInstance.js
import axios from "axios";
import store from "../Redux/Store";
// Create an Axios instance with default configuration
// const { appType } = store.getState().uiReducers;

// let baseURL = "https://propertydevapi.tantrash.in/api/RavBusiness"; // default
// if (appType === "Business") {
//   baseURL = "https://propertydevapi.tantrash.in/api/RavBusiness";
// } else if (appType === "Ecommerce") {
//   baseURL = "https://organicdevapi.tantrash.in/api/RavOrganics";
// }
const axiosInstance = axios.create({
  // baseURL: "https://localhost:44359/api/RavOrganicApi", // for Production
  // baseURL: "https://api.ravorganics.com/api/RAVDownloadAPI", // for Production
  // baseURL: "https://uatorg.tantrash.com/api/RavOrganicApi", // for testing purpose
  // baseURL: "https://uatorg.tantrash.com/api/RAVDownloadAPI", // for testing purpose  RAVDownloadAPI
  // baseURL: "https://apibusiness.ravbiz.in/api/RavBusiness", // Production base Url for local
  // baseURL: baseURL, // for Property base Url for local
  // baseURL: "https://organicdevapi.tantrash.in/api/RavOrganics", // for Eccommerce base Url for local
  // organicdevapi.tantrash.in
  // propertydevapi.tantrash.in
  // baseURL:
  //   "https://cors-anywhere.herokuapp.com/https://api.ravorganics.com/api/RavOrganicApi", // base Url For Testing Purpose
  headers: {
    "Content-Type": "application/json",
    // Add other default headers if needed, like Authorization for auth tokens
    // 'Authorization': `Bearer ${yourToken}`,
  },
});
// Optional: Add request interceptors to handle things like adding tokens
axiosInstance.interceptors.request.use(
  (config) => {
    const { appType } = store.getState().uiReducers;
    if (appType === "Business") {
      config.baseURL = "https://propertydevapi.tantrash.in/api/RavBusiness";
    } else if (appType === "Ecommerce") {
      config.baseURL = "https://organicdevapi.tantrash.in/api/RavOrganics";
    } else {
      config.baseURL = "https://propertydevapi.tantrash.in/api/RavBusiness"; // default
    }
    return config;
  },
  (error) => {
    console.log(error);
    return Promise.reject(error);
  }
);
// Optional: Add response interceptors to handle errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors globally (like showing a notification or redirecting)
    console.log(error);
    return Promise.reject(error);
  }
);
export default axiosInstance;
