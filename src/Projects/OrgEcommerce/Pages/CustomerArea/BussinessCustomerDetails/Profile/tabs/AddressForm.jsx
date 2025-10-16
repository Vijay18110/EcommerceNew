import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { toast } from "react-toastify";
import { fetchCityStateByPincode } from "../../../../../../../Utils/fetchCityStateByPinCode";
import { APP_VERSION } from "../../../../../../../Utils/AppVersion";
import useApiRequest from "../../../../../../../Hooks/apiReq";
import { validateAddress } from "../../../../../../../Validation/ValidateAddress";
import { fetchCustomerDetails } from "../../../../../../../Redux/Slices/orgCustomerSlice";
import Buttonbox from "../../../../../../../Shared/ButtonBox/Buttonbox";
import { BiInfoCircle } from "react-icons/bi";
const AddressForm = ({ profileDetails }) => {
    const { state } = useLocation();
    const [myCommunicationData, setMyCommunicationData] = useState({});
    const [previousFilter, setPreviousFilter] = useState({});
    const [errors, setErrors] = useState({});
    const [loadingReq, setLoading] = useState(false)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { error: ReqError, loading: ReqLoader, recallRequest, response, sendApiRequest } = useApiRequest()
    const [address, setAddress] = useState({
        personal: {
            pincode: "",
            city: "",
            state: "",
            fullAddress: "",
        },
        communication: {
            sameAsPersonal: false,
            pincode: "",
            city: "",
            state: "",
            fullAddress: "",
        },
    });
    useEffect(() => {
        setAddress((pre) => ({
            personal: {
                pincode: profileDetails?.PermanetPincode || "",
                city: profileDetails?.PermanetCity || "",
                state: profileDetails?.PermanetState || "",
                fullAddress: profileDetails?.PermanetAddress || "",
                country: profileDetails?.PermanetCountry || "",
            },
            communication: {
                sameAsPersonal: false,
                pincode: profileDetails?.CommunicationPincode || "",
                city: profileDetails?.CommunicationCity || "",
                state: profileDetails?.CommunicationState || "",
                fullAddress: profileDetails?.CommunicationAddress || "",
                country: profileDetails?.CommunicationCountry || "",
            },
        }))
        setPreviousFilter({
            personal: {
                pincode: profileDetails?.PermanetPincode || "",
                city: profileDetails?.PermanetCity || "",
                state: profileDetails?.PermanetState || "",
                fullAddress: profileDetails?.PermanetAddress || "",
                country: profileDetails?.PermanetCountry || "",
            },
            communication: {
                sameAsPersonal: false,
                pincode: profileDetails?.CommunicationPincode || "",
                city: profileDetails?.CommunicationCity || "",
                state: profileDetails?.CommunicationState || "",
                fullAddress: profileDetails?.CommunicationAddress || "",
                country: profileDetails?.CommunicationCountry || "",
            },
        })
    }, [profileDetails])
    const handleChange = (section, field, value) => {
        setAddress((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };
    const copyPersonalToCommunication = () => {
        // if (!address.communication.sameAsPersonal) return;
        setMyCommunicationData(address?.communication);
        setAddress((prev) => ({
            ...prev,
            communication: {
                ...prev.personal,
                sameAsPersonal: true,
            },
        }));
    };
    const handleCheckbox = (e) => {
        const checked = e.target.checked;
        setAddress((prev) => ({
            ...prev,
            communication: {
                ...prev.communication,
                sameAsPersonal: checked,
            },
        }));
        if (checked) copyPersonalToCommunication();
        else {
            setAddress((prev) => ({
                ...prev,
                communication: {
                    ...myCommunicationData,
                    sameAsPersonal: checked,
                },
            }));
        }
    };
    // console.log(myCommunicationData)
    const handleSave = async () => {
        const user = JSON.parse(sessionStorage.getItem("loggedInUser"));

        const payload = {
            // ...profileDetails,
            Fk_CustomerId: state?.customerId,
            AutoId: user.AutoID,
            LoginToken: user.LoginToken,
            AppVersion: APP_VERSION,
            DeviceType: "Web",
            AssoCode: user.AssociateCode,
            PincodeP: address.personal.pincode,
            CityP: address.personal.city,
            StateP: address.personal.state,
            AddressP: address.personal.fullAddress,
            PincodeC: address.communication.pincode,
            CityC: address.communication.city,
            StateC: address.communication.state,
            AddressC: address.communication.fullAddress,
            IsForeignAddress: false,
            FirstName: profileDetails?.CustomerName,
            Solutation: profileDetails?.Solutation,
            DOB: profileDetails?.DOB,
            DOA: profileDetails?.DOA,
            Guardian: profileDetails?.GuardianName,
            GuardianType: profileDetails?.GuardianType,
            EmailId: profileDetails?.EmailID,
            WhatsappNo: profileDetails?.WhatsappNo,


        };
        try {
            const { isValid, errors } = validateAddress(address);
            if (!isValid) {
                // console.log(errors);
                // setErrors(errors);
                return;
            }
            if (
                JSON.stringify(previousFilter) === JSON.stringify(address)
            ) {
                toast.info("No changes in Filter", { toastId: "personalDetails" });
                return;
            }
            setLoading(true)
            // console.log("payload", payload)
            sendApiRequest("POST", "/UpdateCustomerPersonalDetails", payload, {
                onSuccess: () => {
                    dispatch(fetchCustomerDetails({
                        Fk_CustomerId: state?.customerId,
                        AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,
                    })

                    ); // Pass dynamic payload
                },
                showToast: true
            })

        } catch (err) {
            toast.error(err?.message);
        }
        finally {
            setLoading(false)
        }
    };
    console.log("customerprofileDetails", profileDetails)
    useEffect(() => {
        const fetchPersonalCityState = async () => {
            const pin = address.personal.pincode;
            if (pin?.length === 6) {
                const res = await fetchCityStateByPincode(pin);
                console.log(res)
                if (res.StatusCode === 200) {
                    setAddress((prev) => ({
                        ...prev,
                        personal: {
                            ...prev.personal,
                            city: res?.data?.districtName || "",
                            state: res?.data.stateName || "",
                        },
                    }));
                }
                else {
                    toast.error("Invalid Pincode!")
                }
            }
            else {
                setAddress((prev) => ({
                    ...prev,
                    personal: {
                        ...prev.personal,
                        city: "",
                        state: "",
                    },
                }));
            }
        };
        fetchPersonalCityState();
    }, [address.personal.pincode]);
    useEffect(() => {
        const fetchCommunicationCityState = async () => {
            const pin = address.communication.pincode;
            if (pin?.length === 6) {
                const res = await fetchCityStateByPincode(pin);

                if (res.StatusCode === 200) {
                    setAddress((prev) => ({
                        ...prev,
                        communication: {
                            ...prev.communication,
                            city: res.data?.districtName || "",
                            state: res.data?.stateName || "",
                        },
                    }));
                }
                else {
                    toast.error("Invalid Pincode!")
                }
            }
            else {
                setAddress((prev) => ({
                    ...prev,
                    communication: {
                        ...prev.communication,
                        city: "",
                        state: "",
                    },
                }));
            }
        };
        fetchCommunicationCityState();
    }, [address.communication.pincode]);
    const handleKeyDown = (e) => {
        if (
            !/[0-9]/.test(e.key) &&
            e.key !== 'Backspace' &&
            e.key !== 'Delete' &&
            e.key !== 'ArrowLeft' &&
            e.key !== 'ArrowRight'
        ) {
            e.preventDefault(); // block non-numeric keys
        }
    }
    return (
        <>
            <div className="d-flex justify-content-between">
                <h5 className="mb-4">Personal Address</h5>
            </div>
            <div className="row g-5">
                {/* Personal Address */}
                {["pincode", "city", "state"].map((field, idx) => (
                    <div className="col-sm-4 col-md-4" key={idx}>
                        <div className="form-floating">
                            <input
                                className="form-control"
                                placeholder={field}
                                type="text"
                                value={address.personal[field]}
                                disabled={profileDetails?.AadharKYCStatus === "A"}
                                readOnly={field !== "pincode"}
                                maxLength={field === "pincode" && 6}
                                onKeyDown={(e) => field === "pincode" && handleKeyDown(e)}
                                onChange={(e) =>
                                    handleChange("personal", field, e.target.value)
                                }
                            />
                            <label>{field.charAt(0).toUpperCase() + field.slice(1)} <strong className=" text-danger">*</strong></label>
                        </div>
                    </div>
                ))}

                <div className="col-sm-12 col-md-12">
                    <div className="form-floating">
                        <textarea
                            className="form-control h-100"
                            placeholder="Address"
                            disabled={profileDetails?.AadharKYCStatus === "A"}
                            style={{ height: 100 }}
                            value={address.personal.fullAddress}
                            onChange={(e) =>
                                handleChange("personal", "fullAddress", e.target.value)
                            }
                        ></textarea>
                        <label>Address <strong className="text-danger">*</strong></label>
                    </div>
                </div>

                {/* Communication Address Header */}
                {profileDetails?.AadharKYCStatus === "A" &&
                    <p className=" text-info"> <BiInfoCircle className="mb-1 " />
                        Your Aadhaar KYC is verified. Permanent/Personal address updates are now restricted                .</p>

                }
                <div className="col-sm-12 col-md-12">
                    <h4 className="fs-7 mb-1">Communication Address</h4>
                    <div className="form-check mb-2">
                        <input
                            className="form-check-input"
                            id="sameAsPersonal"
                            type="checkbox"
                            checked={address.communication.sameAsPersonal}
                            onChange={handleCheckbox}
                        />
                        <label className="form-check-label fw-normal" htmlFor="sameAsPersonal">
                            Same as personal address
                        </label>
                    </div>
                </div>
                {/* Communication Address */}
                {["pincode", "city", "state"].map((field, idx) => (
                    <div className="col-sm-4 col-md-4" key={idx}>
                        <div className="form-floating">
                            <input
                                className="form-control"
                                placeholder={field}
                                readOnly={field !== "pincode"}
                                type="text"
                                maxLength={field === "pincode" && 6}
                                onKeyDown={(e) => field === "pincode" && handleKeyDown(e)}
                                value={address.communication[field]}
                                disabled={address.communication.sameAsPersonal}
                                onChange={(e) =>
                                    handleChange("communication", field, e.target.value)
                                }
                            />
                            <label>{field.charAt(0).toUpperCase() + field.slice(1)} <strong className=" text-danger">*</strong></label>
                        </div>
                    </div>
                ))}
                <div className="col-sm-12 col-md-12">
                    <div className="form-floating">
                        <textarea
                            className="form-control h-100"
                            placeholder="Address"
                            style={{ height: 100 }}
                            value={address.communication.fullAddress}
                            disabled={address.communication.sameAsPersonal}
                            onChange={(e) =>
                                handleChange("communication", "fullAddress", e.target.value)
                            }
                        ></textarea>
                        <label>Address <strong className=" text-danger">*</strong></label>
                    </div>
                </div>
                <div className="col-sm-12 col-md-12">
                    <Buttonbox text={ReqLoader ? "Updating..." : "Update Addres"} handleClick={handleSave} removeIcon={true} />

                </div>
            </div>
        </>
    );
};

export default AddressForm;
