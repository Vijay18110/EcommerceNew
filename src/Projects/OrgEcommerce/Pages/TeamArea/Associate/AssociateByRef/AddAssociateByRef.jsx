import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { validateRegASSo } from "../../../../../../Validation/AssociateVali";
import ApiEncryptDecrypt from "../../../../../../Utils/Encryption";
import { APP_VERSION } from "../../../../../../Utils/AppVersion";
import InvalidReferalCode from "../InvalidRefralCode/InvalidReferalCode";
import InputBox from "../../../../../../Shared/InputBox";
import Loader from "../../../../../../CommonComponets/Loader";
import SelectBox from "../../../../../../Shared/SelectBox";
import { handleOnlyInputNumber } from "../../../../../../Utils/handleOnlyInputNumber";
import { useGetDropDownData } from "../../../../../../Hooks/useSolutation";
import useApiRequest from "../../../../../../Hooks/apiReqForAssociateReferalResgistrationinORG";
const Key = import.meta.env.VITE_Encryption_Decryption_Key;
const options = [
  { Id: "", Name: "--select--" },
  { Id: "Mr.", Name: "Mr." },
  { Id: "Mrs.", Name: "Mrs." },
  { Id: "Miss.", Name: "Miss." },
  { Id: "Dr.", Name: "Dr." },
  { Id: "Engg.", Name: "Engg." },
  { Id: "M/s.", Name: "M/s." },
];
const AddAssociateByRefOrg = () => {
  const {
    dropData: ddlSolutation,
    loading: loadingDdlSolutation,
    error: errorDdlSolutation,
  } = useGetDropDownData("ddlSolutation");
  const [responce, setresponce] = useState();
  const [OTP, setOTP] = useState("");
  const assoid = useLocation();
  const urlparams = new URLSearchParams(assoid.search);
  const encriptedCode = String(urlparams.get("id"))?.replace(" ", "+");
  const [assCode, setAssoCode] = useState("");
  const [isVeriFied, setIsVeriFied] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        if (!encriptedCode) { setIsValid(false); setIsVeriFied(true); return; }
        const dec = await ApiEncryptDecrypt.decryptString(Key, encriptedCode);
        setAssoCode(dec || "");
        if (!dec) { setIsValid(false); setIsVeriFied(true); }
      } catch {
        setIsValid(false);
        setIsVeriFied(true);
      }
    })();
  }, [encriptedCode]);
  const [associateData, setAssociateData] = useState({
    solutation: "Mr.",
    name: "",
    mobile: "",
    email: "",
    panNumber: "",
    password: "",
    confirmPassword: "",
    refferCode: "",
    refferName: "",
  });
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const [isValid, setIsValid] = useState(false);
  const verrifyCustomer = async () => {
    sendApiRequest(
      "POST",
      "/GetRefferralDetails",
      { AssoCode: assCode, AssoId: "" },
      {
        onSuccess: (obj) => {
          const hasCode = !!obj?.Response?.AssociateCode;
          if (hasCode) {
            setresponce(obj.Response);
            setAssociateData((pre) => ({
              ...pre,
              refferCode: obj.Response.AssociateCode,
              refferName: obj.Response.AssociateName,
            }));
          } else {
            setresponce(undefined);
          }
          setIsValid(hasCode);
          setIsVeriFied(true);              // <-- ALWAYS mark checked
        },
        onError: () => {
          setIsValid(false);
          setresponce(undefined);
          setIsVeriFied(true);              // <-- ALWAYS mark checked
        }
      }
    );
  };
  useEffect(() => {
    if (assCode) {
      verrifyCustomer();
    }
  }, [assCode]);
  const navigate = useNavigate();
  const [isCheck, setIsCheck] = useState(false);
  const handleChage = (e) => {
    const { id, value } = e.target;
    setAssociateData((pre) => ({
      ...pre,
      [id]: value,
    }));
  };
  const {
    error: sendOTPError,
    loading: sendOTPLoading,
    recallRequest: sendOTPRecallRequest,
    response: sendOTPResponse,
    sendApiRequest: sendOTPSendApirequest,
    status: sendOTPStatus,
  } = useApiRequest();
  const handleSubmit = async () => {
    try {
      if (validateRegASSo(associateData)) {
        if (!isCheck) {
          toast.warning("Please check and accept the Terms & Conditions before proceeding.", {
            toastId: "warn"
          });
          return
        }
        sendOTPSendApirequest(
          "POST",
          "/SendVerifyAssociateOTP",
          {
            MobileNo: associateData.mobile,
            PanNo: associateData?.panNumber,
            DeviceType: "Web",
            AppVersion: APP_VERSION,
          },
          {
            onSuccess: (obj) => {
              setOTP(obj?.Response?.OTP);
              toast.success(obj.Message);
            },
          }
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
    }
  };
  const [bool1, setbool1] = useState(false);
  const [bool2, setbool2] = useState(false);
  const handlebool1 = () => {
    setbool1(!bool1);
  };
  const handlebool2 = () => {
    setbool2(!bool2);
  };
  const handleTearAndConditions = () => {
    navigate("/terms-conditions");
  };
  const [otp, setotp] = useState({
    otp1: "",
    otp2: "",
    otp3: "",
    otp4: "",
    otp5: "",
    otp6: "",
  });
  const handleChange = (e, nextId) => {
    const { id, value, maxLength } = e.target;
    if (value.length > maxLength) return; // prevent unexpected input
    setotp((prev) => {
      const updatedOtp = { ...prev, [id]: value };
      // Move to next input after state is set
      if (value.length === maxLength && nextId) {
        const nextInput = document.getElementById(nextId);
        if (nextInput) nextInput.focus();
      }
      return updatedOtp;
    });
  };
  const {
    error: submitOTPError,
    loading: submitOTPLoading,
    recallRequest: submitOTPRecallRequest,
    response: submitOTPResponse,
    sendApiRequest: submitOTPSendApiRequest,
    status: submitOTPStatus,
  } = useApiRequest();

  const handleSubmitDetails = async () => {
    try {
      let values =
        String(otp.otp1) +
        String(otp.otp2) +
        String(otp.otp3) +
        String(otp.otp4) +
        String(otp.otp5) +
        String(otp.otp6);
      if (values != OTP) {
        toast.error("Please enter correct otp!");
        return;
      }
      if (OTP && assCode && responce?.AssoID) {
        submitOTPSendApiRequest(
          "POST",
          "/AssociateRefralRegistration",
          {
            AssoCode: assCode,
            RefAssoID: responce?.AssoID,
            Solutation: associateData.solutation,
            Name: associateData.name,
            Mobile: associateData.mobile,
            EmailID: associateData.email,
            Panno: associateData.panNumber,
            Password: associateData.password,
            StrIP: "",
            DeviceType: "Web",
            AppVersion: APP_VERSION,
            OTP: OTP,
          },
          {
            onSuccess: (obj) => {
              console.log(associateData, assCode);
              Swal.fire({
                icon: "success",
                text: obj.Message,
              });

              setOTP("");
              setAssociateData({
                Solutation: "",
                cPassword: "",
                EmailID: "",
                Mobile: "",
                Name: "",
                Panno: "",
                Password: "",
              });
            },
          }
        );
        setotp({
          otp1: "",
          otp2: "",
          otp3: "",
          otp4: "",
          otp5: "",
          otp6: "",
        });
      }
    } catch (error) {
      console.log(error);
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
      handleSubmitDetails();
    }
  };
  if (!isVeriFied) {
    <Loader />
    return
  }
  return (
    <>
      {!isVeriFied ? (
        <Loader />
      ) : !isValid ? (
        <InvalidReferalCode />
      ) : (
        <div className="content">
          <div className="row d-flex justify-content-center">
            <div className="col-xl-9 my-1">
              <div className="mb-4">
                <div className="h3 text-center text-success">
                  Welcome, Deal Maker!{" "}
                  <span>Ready to seal the next big one?</span>
                </div>
                <div className="  text-center h4">
                  <b>{responce?.AssociateName}</b> is Inviting you to join the journey of growth, earnings, and success!
                </div>
              </div>
              <div className="my-2 mx-1">
                {/* {Object.entries(OTP).length > 0 ? "" : <TitleSection text="Add New Member" />} */}
              </div>
              {/* <div className="h3 my-2 mx-2">Team Area</div> */}
              <div className="card mx-1">
                <div className="card-body">
                  {/* <div className="h4 mb-3"> Build Your Winning Team !</div> */}
                  {Object.entries(OTP).length > 0 ? (
                    <div className="px-xxl-5">
                      <div className="text-center mb-6">
                        <h4 className="text-body-highlight">
                          Enter the verification code
                        </h4>
                        <p className="text-body-tertiary mb-5">
                          6-digit verification code has been sent to the mobile
                          no.
                          {OTP?.MobileNo}{" "}
                          <Link onClick={() => setOTP({})}>Change</Link>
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
                              onChange={(e) => handleChange(e, "otp2")}
                              value={otp?.otp1}
                              onKeyDown={handleKeyDown}
                            />
                            <input
                              className="form-control px-2 text-center"
                              type="number"
                              id="otp2"
                              maxLength={1}
                              value={otp?.otp2}
                              onChange={(e) => handleChange(e, "otp3")}
                              onKeyDown={handleKeyDown}
                            />
                            <input
                              className="form-control px-2 text-center"
                              type="number"
                              id="otp3"
                              maxLength={1}
                              value={otp?.otp3}
                              onChange={(e) => handleChange(e, "otp4")}
                              onKeyDown={handleKeyDown}
                            />
                            <span>-</span>
                            <input
                              className="form-control px-2 text-center"
                              type="number"
                              maxLength={1}
                              value={otp?.otp4}
                              onChange={(e) => handleChange(e, "otp5")}
                              onKeyDown={handleKeyDown}
                              id="otp4"
                            />
                            <input
                              className="form-control px-2 text-center"
                              type="number"
                              maxLength={1}
                              onChange={(e) => handleChange(e, "otp6")}
                              value={otp.otp5}
                              onKeyDown={handleKeyDown}
                              id="otp5"
                            />{" "}
                            <input
                              className="form-control px-2 text-center"
                              type="number"
                              maxLength={1}
                              onChange={(e) => handleChange(e)}
                              value={otp.otp6}
                              onKeyDown={handleKeyDown}
                              id="otp6"
                            />
                          </div>


                          <button
                            className="btn btn-dark w-100 my-4"
                            onClick={handleSubmitDetails}
                          >
                            Verify
                          </button>

                        </div>
                      </div>
                    </div>
                  ) : (
                    <>

                      <div className="row g-3">
                        {/* Full Name with Title */}

                        <div className="col-sm-6">
                          <InputBox
                            id="refferCode"
                            type="number"
                            placeholder="Reffer By"
                            value={associateData?.refferCode}
                            label="Reffer By"
                            required={true}
                            readOnly={true}
                          />
                        </div>
                        <div className="col-sm-6">
                          <InputBox
                            id="refferName"
                            type="text"
                            placeholder="Reffer Name"
                            label="Reffer Name"
                            readOnly={true}
                            value={associateData?.refferName}
                            required={true}
                          />
                        </div>
                        <div className="form-icon-container col-sm-6 position-relative">
                          <div className="row g-3">
                            <div className="col-3">
                              <SelectBox
                                id="solutation"
                                label="Solutation"
                                options={options}
                                value={associateData?.solutation}
                                onChange={handleChage}
                                required={true}
                              />
                            </div>
                            <div className="col-9">
                              <InputBox
                                id="name"
                                type="text"
                                onChange={handleChage}
                                value={associateData?.name}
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
                            value={associateData?.email}
                            onChange={handleChage}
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
                            onChange={handleChage}
                            value={associateData?.mobile}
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
                            onChange={handleChage}
                            value={associateData?.panNumber}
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
                            onChange={handleChage}
                            value={associateData?.password}
                            required={true}
                          />
                        </div>
                        <div className="col-sm-6">
                          <InputBox
                            id="confirmPassword"
                            type="password"
                            onChange={handleChage}
                            value={associateData?.confirmPassword}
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
                                onClick={handleTearAndConditions}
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
                          <button onClick={handleSubmit} className="btn btn-dark">
                            Add New Member
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          {(loading || submitOTPLoading || sendOTPLoading) && <Loader />}
        </div>
      )}
    </>
  );
};

export default AddAssociateByRefOrg;
