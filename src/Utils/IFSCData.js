import axios from "axios";
import { toast } from "react-toastify";

export const getDataOnChangeIFSC = async (IFSC) => {
    try {
        const res = await axios.get(`https://ifsc.razorpay.com/${IFSC}`);
        if (res.data) {
            const data = await res.data;
            return res.data.BANK;
        }

    } catch (err) {
        toast.warn("Invalid IFSC Code !", {
            toastId: "IFSC"
        })
        console.error("IFSC fetch error", err);
        return null
    }
};