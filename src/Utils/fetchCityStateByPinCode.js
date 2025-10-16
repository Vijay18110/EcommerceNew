// utils/pincodeService.js

import axios from "axios";



const Key = import.meta.env.VITE_Encryption_Decryption_Key;

export const fetchCityStateByPincode = async (pincode) => {
    const res = await axios.get(`https://api.tantrash.com/API/Pincode/TTPLPincode?pincode=${pincode}`);
    // console.log(res)
    if (res.data.pincodeList)
        return { data: res.data.pincodeList[0], StatusCode: res.status };
    else return { data: [], StatusCode: 400 };
};
