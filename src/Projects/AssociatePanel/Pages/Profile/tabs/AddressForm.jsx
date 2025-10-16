import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { fetchProfileDetails } from "../../../../../redux/slices/profileSlice";
import { useNavigate } from "react-router-dom";
// import { updateAddressDetails } from "../../../../../redux/slices/profileSlice";
import { toast } from "react-toastify";
import { fetchCityStateByPincode } from '../../../../../Utils/fetchCityStateByPinCode'
import { validateAddress } from "../../../../../Validation/ValidateAddress";
import { BiInfoCircle } from "react-icons/bi";
import { fetchProfileDetails, updateAddressDetails } from "../../../../../Redux/Slices/profileSlice";
const AddressForm = ({ profileDetails }) => {
    const [myCommunicationData, setMyCommunicationData] = useState({});
    const [previousFilter, setPreviousFilter] = useState({});
    const [errors, setErrors] = useState({});
    const [loadingReq, setLoading] = useState(false)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { profileDetails: profileDetails1, loading, error } = useSelector((state) => state.profile);
    console.log(profileDetails)
    useEffect(() => {
        dispatch(fetchProfileDetails()).then((res) => {
            if (res.payload === "Session expired") {
                navigate("/login");
            }
        });
    }, [dispatch, navigate]);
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
                pincode: profileDetails?.PincodeP || "",
                city: profileDetails?.CityP || "",
                state: profileDetails?.StateP || "",
                fullAddress: profileDetails?.AddressP || "",
            },
            communication: {
                sameAsPersonal: false,
                pincode: profileDetails?.PincodeC || "",
                city: profileDetails?.CityC || "",
                state: profileDetails?.StateC || "",
                fullAddress: profileDetails?.AddressC || "",
            },
        }))
    }, [profileDetails])
    console.log(profileDetails)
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
        if (
            JSON.stringify(previousFilter) === JSON.stringify(address)
        ) {
            toast.info("No changes in Filter", { toastId: "personalDetails" });
            return;
        }

        const payload = {
            PincodeP: address.personal.pincode,
            CityP: address.personal.city,
            StateP: address.personal.state,
            AddressP: address.personal.fullAddress,
            PincodeC: address.communication.pincode,
            CityC: address.communication.city,
            StateC: address.communication.state,
            AddressC: address.communication.fullAddress,
            // Mode: "COMMUNICATION",
            Mode: "PERSONAL",

        };
        try {
            const { isValid, errors } = validateAddress(address);
            if (!isValid) {
                // console.log(errors)
                // setErrors(errors);
                return;
            }
            setLoading(true)
            console.log("payload", payload)
            const resultAction = await dispatch(updateAddressDetails(payload));
            if (updateAddressDetails.fulfilled.match(resultAction)) {
                toast.success(resultAction.payload.Message);
                dispatch(fetchProfileDetails());
                setPreviousFilter(address)
            } else {
                toast.error(resultAction.payload || "Failed to update address");
                if (resultAction.payload === "Session expired") navigate("/login");
            }
        } catch (err) {
            toast.error("Unexpected error");
        }
        finally {
            setLoading(false)
        }
    };

    // console.log("profileDetails", profileDetails)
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
                    toast.error("Invalid Pincode!", {
                        toastId: "Invalid Pincode",
                    })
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
                    toast.error("Invalid Pincode!", {
                        toastId: "Invalid Pincode",
                    })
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
                                disabled={profileDetails?.AadharKYCstatus === "A"}
                                value={address.personal[field]}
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
                            style={{ height: 100 }}
                            disabled={profileDetails?.AadharKYCstatus === "A"}
                            value={address.personal.fullAddress}
                            onChange={(e) =>
                                handleChange("personal", "fullAddress", e.target.value)
                            }
                        ></textarea>
                        <label>Address <strong className="text-danger">*</strong></label>
                    </div>
                </div>
                {/* Communication Address Header */}
                {profileDetails?.AadharKYCstatus === "A" &&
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
                    <button className="btn btn-dark me-1 mb-1" type="button" onClick={handleSave}>
                        {loadingReq ? "Updating..." : "Update Addres"}
                    </button>
                </div>
            </div>
        </>
    );
};

export default AddressForm;
