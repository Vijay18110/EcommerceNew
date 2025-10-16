import React, { useEffect, useRef, useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import { Link, useNavigate } from "react-router-dom";
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import useApiRequest from "../../../../../Hooks/apiReq";
import { validateBussinessAssociateRegistration } from "../../../../../Validation/validateBussinessAssociateRegister";
import Loader from "../../../../../CommonComponets/Loader";
import { validateOTP } from "../../../../../Validation/OTPValidation";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { handleOnlyInputNumber } from "../../../../../Utils/handleOnlyInputNumber";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
const options = [
  { label: "Mr.", value: "Mr." },
  { label: "Mrs.", value: "Mrs." },
  { label: "Miss.", value: "Miss." },
  { label: "Dr.", value: "Dr." },
  { label: "Engg.", value: "Engg." },
  { label: "M/s.", value: "M/s." },
];

const AddAssociateOrg = () => {
  const [isCheck, setIsCheck] = useState(false);

  const navigate = useNavigate();
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  //for solutation dropdown data
  const {
    dropData: ddlSolutation,
    loading: loadingDdlSolutation,
    error: errorDdlSolutation,
  } = useGetDropDownData("ddlSolutation");


  //refferal data
  const refferalRef = useRef(null);
  const {
    error: refferError,
    loading: refferLoading,
    recallRequest: refferRecallRequest,
    response: refferResponse,
    sendApiRequest: refferSendApiRequest,
    status: refferStatus,
  } = useApiRequest();

  const [associatedata, setassociateData] = useState({
    refferCode: loggedInUser?.AssociateCode || "",
    refferName: loggedInUser?.DisplayName || "",
    solutation: "",
    name: "",
    email: "",
    mobile: "",
    panNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleRefferal = (e) => {
    setassociateData((prev) => ({ ...prev, refferCode: e.target.value }));
  };

  useEffect(() => {
    setassociateData((prev) => ({ ...prev, refferName: "" }));
    refferalRef.current = setTimeout(() => {
      const userData = {
        AssoCode: associatedata?.refferCode || loggedInUser?.AssociateCode, // Ensure AssoCode is set
        AssoID: loggedInUser?.AutoID,
        DeviceType: "Web",
        AppVersion: loggedInUser?.AppVersion
      };
      if (associatedata && associatedata?.refferCode?.length > 6) {
        refferSendApiRequest("POST", "/GetRefferralDetails", userData, {
          onSuccess: (res) => {
            setassociateData((prev) => ({
              ...prev,
              refferName: res?.Response.AssociateName,
            }));
          },
        });
      }
    }, 100);
    return () => clearTimeout(refferalRef.current);
  }, [associatedata.refferCode]);
  //Associate customer
  const {
    error: associateError,
    loading: associateLoading,
    recallRequest: associateRecallRequest,
    response: associateResponse,
    sendApiRequest: associateSendApiRequest,
    status: associateSta,
  } = useApiRequest();
  const handleChange = (e) => {
    const { id, value } = e.target;
    setassociateData((prev) => ({ ...prev, [id]: value }));
  };
  const [otpResult, setOtpResult] = useState({});
  const handleCreateassociate = () => {
    if (validateBussinessAssociateRegistration(associatedata)) {
      if (!isCheck) {
        toast.warn("Please accept the Terms & Conditions before continuing.");
        return
      }
      associateSendApiRequest(
        "POST",
        "/SendVerifyAssociateOTP",
        {
          MobileNo: associatedata?.mobile,
          AppVersion: loggedInUser?.AppVersion,
          DeviceType: "Web",
          PanNo: associatedata?.panNumber
        },
        {
          onSuccess: (res) => {
            setOtpResult(() => ({ associatedata, ...res?.Response }));
            setIsCheck(false)
            console.log("res", res)
          },
          showToast: true,
        }
      );
    }
  };
  //otp handling
  const {
    error: otpError,
    loading: otpLoading,
    recallRequest: otpRecallRequest,
    response: otpResponse,
    sendApiRequest: otpSendApiRequest,
    status: otpStatus,
  } = useApiRequest();
  const [isOTP, setISOTP] = useState(false);
  const [OTP, setOTP] = useState({
    otp1: "",
    otp2: "",
    otp3: "",
    otp4: "",
    otp5: "",
    otp6: "",
  });
  const handleChangeOTP = (e) => {
    const { id, value } = e.target;
    const cleanValue = value.replace(/[^0-9]/g, "").slice(0, 1); // only 1 digit
    setOTP((prev) => ({ ...prev, [id]: cleanValue }));
    if (cleanValue) {
      const nextIndex = parseInt(id.replace("otp", "")) + 1;
      const nextInput = document.getElementById(`otp${nextIndex}`);
      nextInput?.focus();
    }
  };
  console.log(otpResult);
  console.log(refferResponse);
  const handleVerifyOTP = () => {
    const otp = `${OTP.otp1}${OTP.otp2}${OTP.otp3}${OTP.otp4}${OTP.otp5}${OTP.otp6}`;
    if (otp != otpResult?.OTP) {
      toast.error("Invalid OTP");
      return;
    }
    // console.log("refferResponse", refferResponse)
    if (validateOTP(OTP)) {
      otpSendApiRequest(
        "POST",
        "/AssociateRegistration",
        {
          AssoCode: otpResult?.associatedata?.refferCode,
          RefAssoID: refferResponse?.AssoID,
          AssoId: loggedInUser?.AutoID || "",
          Solutation: otpResult?.associatedata?.solutation,
          Name: otpResult?.associatedata?.name,
          Mobile: otpResult?.associatedata?.mobile,
          EmailID: otpResult?.associatedata?.email,
          Panno: otpResult?.associatedata?.panNumber,
          Password: otpResult?.associatedata?.password,
          StrIP: "",
          DeviceType: "Web",
          AppVersion: loggedInUser?.AppVersion,
          OTP: otp,
        },
        {
          onSuccess: (res) => {
            setIsCheck(false)
            setOtpResult({});
            setassociateData((p) => ({
              ...p,
              confirmPassword: "",
              email: "",
              mobile: "",
              name: "",
              password: "",
              panNumber: "",
              solutation: "",
            }));
            Swal.fire({
              icon: "success",
              text: res.Message,
            });
            setOTP({
              otp1: "",
              otp2: "",
              otp3: "",
              otp4: "",
              otp5: "",
              otp6: "",
            });
            setISOTP(false);
            setOtpResult({});
          },
        }
      );
    }
  };

  const handleKeyDown = (e) => {
    const { id, value } = e.target;
    const index = parseInt(id.replace("otp", ""));
    if (e.key === "Backspace" && !value && index > 1) {
      const prevInput = document.getElementById(`otp${index - 1}`);
      prevInput?.focus();
    }
    if (e.key === "Enter") {
      handleVerifyOTP();
    }
  };
  const handleTermAndConditions = () => {
    navigate("/terms-conditions");
  };
  return (
    <div className="content">
      <div className="row d-flex justify-content-center">
        <div className="col-xl-9 my-3">
          {!(Object.entries(otpResult).length > 0) && <div className="my-2">
            <TitleSection text="Add New Member" />

          </div>}
          {/* <div className="h3 my-2 mx-2">Team Area</div> */}
          <div className="card">
            <div className="card-body">
              {!(Object.entries(otpResult).length > 0) && <div className="h4 mb-3"> Build Your Winning Team !</div>}
              {Object.entries(otpResult).length > 0 ? (
                <div className="px-xxl-5">
                  <div className="text-center mb-6">
                    <h4 className="text-body-highlight">
                      Enter the verification code
                    </h4>
                    <p className="text-body-tertiary mb-5">
                      6-digit verification code has been
                      sent to the mobile no.
                      {otpResult?.MobileNo}{" "}<Link onClick={() => setOtpResult({})}>Change</Link>
                    </p>
                    {/* <p className="fs-10 mb-5">
                Don’t have access? <a href="#!">Use another method</a>
              </p> */}

                    <div
                      className="verification-form"
                      data-2fa-form="data-2fa-form"
                    >
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          id="otp1"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                        />
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          id="otp2"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                        />
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          id="otp3"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                        />
                        <span>-</span>
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                          id="otp4"
                        />
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                          id="otp5"
                        />{" "}
                        <input
                          className="form-control px-2 text-center"
                          type="number"
                          maxLength={1}
                          onChange={handleChangeOTP}
                          onKeyDown={handleKeyDown}
                          id="otp6"
                        />
                      </div>

                      {/* <div className="form-check text-start mb-4">
                  <input
                    className="form-check-input"
                    id="2fa-checkbox"
                    type="checkbox"
                  />
                  <label htmlFor="2fa-checkbox">
                    Don’t ask again on this device
                  </label>
                </div> */}

                      <button
                        className="btn btn-dark w-100 my-4"
                        onClick={handleVerifyOTP}
                      >
                        Verify
                      </button>
                      {/* <a className="fs-9" href="#!">
                  Didn’t receive the code?
                </a> */}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="row g-3">
                  {/* Full Name with Title */}
                  <div className="col-sm-6">
                    <InputBox
                      id="refferCode"
                      type="number"
                      placeholder="Reffer By"
                      onChange={handleRefferal}
                      value={associatedata?.refferCode}
                      label="Reffer By"
                      required={true}
                    />
                  </div>
                  <div className="col-sm-6">
                    <InputBox
                      id="refferName"
                      type="text"
                      placeholder="Reffer Name"
                      label="Reffer Name"
                      readOnly={true}
                      value={associatedata?.refferName}
                      // associatedata?.refferName
                      required={true}

                    />
                  </div>
                  <div className="form-icon-container col-sm-6 position-relative">
                    <div className="row g-3">
                      <div className="col-3">
                        <SelectBox
                          id="solutation"
                          label="Solutation"
                          options={ddlSolutation}
                          value={associatedata?.solutation}
                          onChange={handleChange}
                          required={true}

                        />
                      </div>
                      <div className="col-9">
                        <InputBox
                          id="name"
                          type="text"
                          onChange={handleChange}
                          value={associatedata?.name}
                          placeholder="Full Name"
                          label="Full Name"
                          required={true}

                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <InputBox
                      id="email"
                      value={associatedata?.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="Email"
                      label="Email"
                      required={true}

                    />
                  </div>

                  <div className="col-sm-6">
                    <InputBox
                      id="mobile"
                      type="text"
                      placeholder="Mobile Number"
                      onChange={handleChange}
                      value={associatedata?.mobile}
                      label="Mobile"
                      required={true}
                      maxlength={10}
                      onkeydown={handleOnlyInputNumber}

                    />
                  </div>

                  <div className="col-sm-6">
                    <InputBox
                      id="panNumber"
                      type="text"
                      placeholder="Pan Number"
                      label="Pan Number"
                      onChange={handleChange}
                      value={associatedata?.panNumber}
                      required={true}
                      maxlength={10}
                    />
                  </div>
                  <div className="col-sm-6">
                    <InputBox
                      id="password"
                      type="password"
                      placeholder="Password"
                      label="Password"
                      onChange={handleChange}
                      value={associatedata?.password}
                      required={true}
                    />
                  </div>
                  <div className="col-sm-6">
                    <InputBox
                      id="confirmPassword"
                      type="password"
                      onChange={handleChange}
                      value={associatedata?.confirmPassword}
                      placeholder="Confirm Password"
                      label="Confirm Password"
                      required={true}
                    />
                  </div>
                  {/* Submit Button */}

                  <div className="col-md-12">
                    <div
                      className="form-check"
                      style={{
                        alignItems: "center",
                        columnGap: "20px",
                      }}
                    >
                      <input
                        class="form-check-input"
                        onChange={(e) => setIsCheck(e.target.checked)}
                        type="checkbox"
                        checked={isCheck}
                      />
                      <label style={{ marginBottom: "0px" }}>
                        <span>I agree to the </span>
                        <span
                          onClick={handleTermAndConditions}
                          style={{
                            fontWeight: "bold",
                            color: "black",
                            textDecoration: "underline",
                            cursor: "pointer",
                          }}
                        >
                          {" "}
                          Terms & Conditions
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="col-12 d-flex justify-content-end mt-6">
                    <Buttonbox
                      text={"Add New Member"}
                      handleClick={handleCreateassociate}
                      removeIcon={true}
                    // className="btn btn-secondary ms-2"
                    />
                  </div>
                </div>

              )}
            </div>
          </div>
        </div>
      </div>
      {(refferLoading || associateLoading || otpLoading) && <Loader />}
    </div>
  );
};

export default AddAssociateOrg;
