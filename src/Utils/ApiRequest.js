// utils/apiRequest.js
import { toast } from "react-toastify";
import axiosInstance from "../Utils/axiosInstance";
import ApiEncryptDecrypt from "../Utils/Encryption";

const Key = import.meta.env.VITE_Encryption_Decryption_Key;

/**
 * A plain function to send an encrypted API request.
 * Can be used outside of React components (e.g., in loaders).
 */
const apiRequest = async (
  method,
  url,
  data = {},
  {
    onSuccess,
    onStatus3,
    showToast = false,
    navigate = null,
  } = {}
) => {
  try {
    const encryptedData = await ApiEncryptDecrypt.encryptString(
      Key,
      JSON.stringify({ ...data })
    );
    const jsonData = { Body: encryptedData };

    let res;
    if (method === "POST") {
      res = await axiosInstance.post(url, jsonData);
    } else if (method === "GET") {
      const params = new URLSearchParams(data).toString();
      res = await axiosInstance.get(`${url}?${params}`);
    } else {
      throw new Error("Unsupported HTTP method");
    }

    const decrypted = await ApiEncryptDecrypt.decryptString(Key, res.data.body);
    const result = JSON.parse(decrypted);

    if (result.Status === 0) {
      showToast && toast.success(result.Message);
      onSuccess?.(result.Response);
    } else if (result.Status === 1) {
      toast.error(result.Message, { toastId: "1" });
      throw new Error(result.Message);
    } else if (result.Status === 3) {
      onStatus3?.(result);
    }

    return result;
  } catch (err) {
    console.error("API error:", err);
    toast.error(err?.message || "Something went wrong.");
    throw err;
  }
};

export default apiRequest;
 