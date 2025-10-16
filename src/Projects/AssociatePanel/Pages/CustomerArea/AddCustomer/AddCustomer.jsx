// import React, { useState } from "react";
// import InputBox from "../../../../../Shared/InputBox";
// import SelectBox from "../../../../../Shared/SelectBox";
// import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
// import { validateBussinessCustomerRegistration } from "../../../../../Validation/validateBussinessCustomerRegistration ";
// import useApiRequest from "../../../../../Hooks/apiReq";
// import { useNavigate } from "react-router-dom";
// import { handleOnlyInputNumber } from "../../../../../Utils/handleOnlyInputNumber";
// import { toast } from "react-toastify";
// import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
// import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
// import BackButton from "../../../../../Shared/BackButton";
// const BusinessAddCustomer = () => {
//   const navigate = useNavigate();
//   //for solutation dropdown data
//   const {
//     dropData: ddlSolutation,
//     loading: loadingDdlSolutation,
//     error: errorDdlSolutation,
//   } = useGetDropDownData("ddlSolutation");

//   const options = ddlSolutation.map((it, idx) => {
//     return { Name: it?.Name, Id: idx + 1 };
//   });

//   //for add customer details
//   const { error, loading, recallRequest, response, sendApiRequest, status } =
//     useApiRequest();
//   const [customerdata, setCustomerData] = useState({
//     solutation: "",
//     name: "",
//     email: "",
//     mobile: "",
//     panNumber: "",
//     aadharNumber: "",
//     password: "",
//     confirmPassword: "",
//     pinCode: "",
//     city: "",
//     state: "",
//     country: "India",
//     address: "",
//   });

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setCustomerData((prev) => ({ ...prev, [id]: value }));
//   };
//   const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

//   const handleCreateCustomer = () => {
//     if (validateBussinessCustomerRegistration(customerdata)) {
//       sendApiRequest(
//         "POST",
//         "/AddCustomerByAssociate",
//         {
//           Solutation: customerdata?.solutation,
//           FirstName: customerdata?.name,
//           Password: customerdata?.password,
//           MobileNo: customerdata?.mobile,
//           Email: customerdata?.mobile,
//           PanNo: customerdata?.panNumber,
//           Pincode: customerdata?.pinCode,
//           City: customerdata?.city,
//           AssoCode: "",
//           State: customerdata?.state,
//           Address: customerdata?.address,
//           AdharNo: customerdata?.aadharNumber,
//           Profile: "",
//           cPassword: customerdata?.confirmPassword,
//           IsForeignAddress: "",
//           AppVersion: loggedInUser?.AppVersion,
//           DeviceType: "Web",
//           LoginToken: loggedInUser.LoginToken,
//           AutoId: loggedInUser.AutoID,
//         },
//         {
//           onSuccess: (res) => {
//             // console.log(res);
//             setCustomerData({
//               aadharNumber: "",
//               address: "",
//               city: "",
//               confirmPassword: "",
//               country: "",
//               email: "",
//               mobile: "",
//               name: "",
//               panNumber: "",
//               password: "",
//               pinCode: "",
//               solutation: "",
//               state: "",
//             });
//             navigate("/customers");
//           },
//           showToast: true,
//         }
//       );

//     }
//   };
//   const handlePincodeChange = async (e) => {
//     setCustomerData((prev) => ({ ...prev, pinCode: e.target.value }));
//     if (e.target.value.length == 6) {
//       const res = await fetch(
//         `https://api.tantrash.com/API/Pincode/TTPLPincode?pincode=${e.target.value}`
//       );
//       const data = await res.json();

//       if (!data?.pincodeList) {
//         toast.warn(data?.statusMessage)
//         return
//       }
//       setCustomerData((prev) => ({
//         ...prev,
//         city: data?.pincodeList[0]?.districtName || "",
//         state: data?.pincodeList[0]?.stateName || "",
//         country: "India",
//       }));
//     } else {
//       setCustomerData((prev) => ({
//         ...prev,
//         city: "",
//         state: "",
//         country: "India",
//       }));
//     }
//   };
//   return (
//     <div className="content">
//       <div className="">
//         <div className="row d-flex justify-content-center">
//           <div className="col-xl-12">
//             <div className=" d-flex justify-content-between flex-wrap  my-2">
//               <TitleSection text={"Add Your Next Customer & Build A Strong Foundation For Success!"} />
//               <BackButton onClick={() => navigate(-1)} />
//             </div>
//             <div className="card my-2">
//               <div className="card-body">
//                 {/* Avatar Upload */}
//                 <div className="h4 mb-3">Customer Information</div>
//                 <div className="row g-3">
//                   {/* Full Name with Title */}
//                   <div className="form-icon-container col-sm-6 position-relative">
//                     <div className="row g-3">
//                       <div className="col-3">
//                         <SelectBox
//                           id="solutation"
//                           label="Salutation"
//                           options={ddlSolutation}
//                           value={customerdata?.solutation}
//                           onChange={handleChange}
//                         />
//                       </div>
//                       <div className="col-9">
//                         <InputBox
//                           id="name"
//                           type="text"
//                           onChange={handleChange}
//                           value={customerdata?.name}
//                           placeholder="Full Name"
//                           label="Full Name"
//                           required={true}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-sm-6">
//                     <InputBox
//                       id="email"
//                       value={customerdata?.email}
//                       onChange={handleChange}
//                       type="email"
//                       placeholder="Email"
//                       label="Email"
//                       required={true}
//                     />
//                   </div>

//                   <div className="col-sm-6">
//                     <InputBox
//                       id="mobile"
//                       type="text"
//                       placeholder="Mobile Number"
//                       onChange={handleChange}
//                       value={customerdata?.mobile}
//                       label="Mobile"
//                       maxlength={10}
//                       onkeydown={handleOnlyInputNumber}
//                       required={true}
//                     />
//                   </div>

//                   <div className="col-sm-6">
//                     <InputBox
//                       id="panNumber"
//                       type="text"
//                       placeholder="Pan Number"
//                       label="Pan Number"
//                       onChange={handleChange}
//                       value={customerdata?.panNumber}
//                       required={true}
//                       maxlength={10}
//                     />
//                   </div>

//                   <div className="col-sm-6">
//                     <InputBox
//                       id="aadharNumber"
//                       type="text"
//                       placeholder="Aadhar Number"
//                       label="Aadhar Number"
//                       onChange={handleChange}
//                       value={customerdata?.aadharNumber}
//                       required={true}
//                       onkeydown={handleOnlyInputNumber}
//                       maxlength={12}
//                     />
//                   </div>

//                   <div className="col-sm-6">
//                     <InputBox
//                       id="password"
//                       type="password"
//                       placeholder="Password"
//                       label="Password"
//                       onChange={handleChange}
//                       value={customerdata?.password}
//                       required={true}
//                     />
//                   </div>
//                   <div className="col-sm-6">
//                     <InputBox
//                       id="confirmPassword"
//                       type="password"
//                       onChange={handleChange}
//                       value={customerdata?.confirmPassword}
//                       placeholder="Confirm Password"
//                       label="Confirm Password"
//                       required={true}
//                     />
//                   </div>
//                   <div className="col-sm-6">
//                     <InputBox
//                       id="pinCode"
//                       type="text"
//                       onChange={handlePincodeChange}
//                       value={customerdata?.pinCode}
//                       placeholder="Pincode"
//                       label="Pincode"
//                       required={true}
//                       maxlength={6}
//                       onkeydown={handleOnlyInputNumber}
//                     />
//                   </div>

//                   <div className="col-sm-6 col-md-4">
//                     <InputBox
//                       id="city"
//                       type="text"
//                       value={customerdata?.city}
//                       placeholder="City"
//                       label="City"
//                       readOnly={true}
//                       required={true}
//                     />
//                   </div>

//                   <div className="col-sm-6 col-md-4">
//                     <InputBox
//                       id="state"
//                       type="text"
//                       value={customerdata?.state}
//                       placeholder="State"
//                       label="State"
//                       readOnly={true}
//                       required={true}

//                     />
//                   </div>

//                   <div className="col-sm-6 col-md-4">
//                     <InputBox
//                       id="country"
//                       type="text"
//                       placeholder="Country"
//                       value={customerdata?.country}
//                       label="Country"
//                       readOnly={true}
//                       required={true}
//                     />
//                   </div>

//                   <div className="col-sm-12">
//                     <InputBox
//                       id="address"
//                       type="text"
//                       placeholder="Address"
//                       label="Address"
//                       onChange={handleChange}
//                       value={customerdata?.address}
//                       required={true}

//                     />
//                   </div>

//                   {/* Submit Button */}
//                   <div className="col-12 d-flex justify-content-end mt-6">
//                     <Buttonbox text={"Create Customer "} removeIcon={true} handleClick={handleCreateCustomer} />

//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BusinessAddCustomer;



import React, { useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import { validateBussinessCustomerRegistration } from "../../../../../Validation/validateBussinessCustomerRegistration ";
import useApiRequest from "../../../../../Hooks/apiReq";
import { useNavigate } from "react-router-dom";
import { handleOnlyInputNumber } from "../../../../../Utils/handleOnlyInputNumber";
import { toast } from "react-toastify";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import BackButton from "../../../../../Shared/BackButton";
const BusinessAddCustomer = ({ getCustomerList, getSelfCustomerList, setIsCustomer }) => {
  const navigate = useNavigate();
  //for solutation dropdown data
  const {
    dropData: ddlSolutation,
    loading: loadingDdlSolutation,
    error: errorDdlSolutation,
  } = useGetDropDownData("ddlSolutation");

  const options = ddlSolutation.map((it, idx) => {
    return { Name: it?.Name, Id: idx + 1 };
  });

  //for add customer details
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const [customerdata, setCustomerData] = useState({
    solutation: "",
    name: "",
    email: "",
    mobile: "",
    panNumber: "",
    aadharNumber: "",
    password: "",
    confirmPassword: "",
    pinCode: "",
    city: "",
    state: "",
    country: "India",
    address: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setCustomerData((prev) => ({ ...prev, [id]: value }));
  };
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  const handleCreateCustomer = () => {
    if (validateBussinessCustomerRegistration(customerdata)) {
      sendApiRequest(
        "POST",
        "/AddCustomerByAssociate",
        {
          Solutation: customerdata?.solutation,
          FirstName: customerdata?.name,
          Password: customerdata?.password,
          MobileNo: customerdata?.mobile,
          Email: customerdata?.mobile,
          PanNo: customerdata?.panNumber,
          Pincode: customerdata?.pinCode,
          City: customerdata?.city,
          AssoCode: "",
          State: customerdata?.state,
          Address: customerdata?.address,
          AdharNo: customerdata?.aadharNumber,
          Profile: "",
          cPassword: customerdata?.confirmPassword,
          IsForeignAddress: "",
          AppVersion: loggedInUser?.AppVersion,
          DeviceType: "Web",
          LoginToken: loggedInUser.LoginToken,
          AutoId: loggedInUser.AutoID,
        },
        {
          onSuccess: (res) => {
            // console.log(res);
            getCustomerList();
            getSelfCustomerList();
            setIsCustomer((P) => !P);
            setCustomerData({
              aadharNumber: "",
              address: "",
              city: "",
              confirmPassword: "",
              country: "",
              email: "",
              mobile: "",
              name: "",
              panNumber: "",
              password: "",
              pinCode: "",
              solutation: "",
              state: "",
            });
            navigate("/customers");
          },
          showToast: true,
        }
      );

    }
  };
  const handlePincodeChange = async (e) => {
    setCustomerData((prev) => ({ ...prev, pinCode: e.target.value }));
    if (e.target.value.length == 6) {
      const res = await fetch(
        `https://api.tantrash.com/API/Pincode/TTPLPincode?pincode=${e.target.value}`
      );
      const data = await res.json();

      if (!data?.pincodeList) {
        toast.warn(data?.statusMessage)
        return
      }
      setCustomerData((prev) => ({
        ...prev,
        city: data?.pincodeList[0]?.districtName || "",
        state: data?.pincodeList[0]?.stateName || "",
        country: "India",
      }));
    } else {
      setCustomerData((prev) => ({
        ...prev,
        city: "",
        state: "",
        country: "India",
      }));
    }
  };
  return (
    <div className="row g-3" >
      {/* Full Name with Title */}
      <div className="form-icon-container col-12 position-relative" >
        <div className="row g-3">
          <div className="col-4">
            <SelectBox
              id="solutation"
              label="Salutation"
              options={ddlSolutation}
              value={customerdata?.solutation}
              onChange={handleChange}
            />
          </div>
          <div className="col-8">
            <InputBox
              id="name"
              type="text"
              onChange={handleChange}
              value={customerdata?.name}
              placeholder="Full Name"
              label="Full Name"
              required={true}
            />
          </div>
        </div>
      </ div>
      <div className="col-sm-12">
        <InputBox
          id="email"
          value={customerdata?.email}
          onChange={handleChange}
          type="email"
          placeholder="Email"
          label="Email"
          required={true}
        />
      </div>

      <div className="col-sm-12">
        <InputBox
          id="mobile"
          type="text"
          placeholder="Mobile Number"
          onChange={handleChange}
          value={customerdata?.mobile}
          label="Mobile"
          maxlength={10}
          onkeydown={handleOnlyInputNumber}
          required={true}
        />
      </div>

      <div className="col-sm-12">
        <InputBox
          id="panNumber"
          type="text"
          placeholder="Pan Number"
          label="Pan Number"
          onChange={handleChange}
          value={customerdata?.panNumber}
          required={true}
          maxlength={10}
        />
      </div>

      <div className="col-sm-12">
        <InputBox
          id="aadharNumber"
          type="text"
          placeholder="Aadhar Number"
          label="Aadhar Number"
          onChange={handleChange}
          value={customerdata?.aadharNumber}
          required={true}
          onkeydown={handleOnlyInputNumber}
          maxlength={12}
        />
      </div>

      <div className="col-sm-6">
        <InputBox
          id="password"
          type="password"
          placeholder="Password"
          label="Password"
          onChange={handleChange}
          value={customerdata?.password}
          required={true}
        />
      </div>
      <div className="col-sm-6">
        <InputBox
          id="confirmPassword"
          type="password"
          onChange={handleChange}
          value={customerdata?.confirmPassword}
          placeholder="Confirm Password"
          label="Confirm Password"
          required={true}
        />
      </div>
      <div className="col-sm-12">
        <InputBox
          id="pinCode"
          type="text"
          onChange={handlePincodeChange}
          value={customerdata?.pinCode}
          placeholder="Pincode"
          label="Pincode"
          required={true}
          maxlength={6}
          onkeydown={handleOnlyInputNumber}
        />
      </div>

      <div className="col-sm-6 col-md-4">
        <InputBox
          id="city"
          type="text"
          value={customerdata?.city}
          placeholder="City"
          label="City"
          readOnly={true}
          required={true}
        />
      </div>

      <div className="col-sm-6 col-md-4">
        <InputBox
          id="state"
          type="text"
          value={customerdata?.state}
          placeholder="State"
          label="State"
          readOnly={true}
          required={true}

        />
      </div>

      <div className="col-sm-6 col-md-4">
        <InputBox
          id="country"
          type="text"
          placeholder="Country"
          value={customerdata?.country}
          label="Country"
          readOnly={true}
          required={true}
        />
      </div>

      <div className="col-sm-12">
        <InputBox
          id="address"
          type="text"
          placeholder="Address"
          label="Address"
          onChange={handleChange}
          value={customerdata?.address}
          required={true}

        />
      </div>

      {/* Submit Button */}
      <div className="col-12 d-flex justify-content-end mt-6">
        <Buttonbox text={"Create Customer "} removeIcon={true} handleClick={handleCreateCustomer} />

      </div>


    </div >





  );
};

export default BusinessAddCustomer;
