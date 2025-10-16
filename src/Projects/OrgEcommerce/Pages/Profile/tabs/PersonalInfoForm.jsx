import React, { useEffect, useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import { useDispatch, useSelector } from "react-redux";
import DateInput from "../../../../../Shared/DateBox";
import moment from "moment";
import useApiRequest from "../../../../../Hooks/apiReq";
import { APP_VERSION } from '../../../../../Utils/AppVersion'
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import { toast } from "react-toastify";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
const genderOption = [
    {
        Id: "Male", Name: "Male",
    },
    {
        Id: "Female", Name: "Female",

    }, {
        Id: "Other", Name: "Other",
    }]
const PersonalInfoForm = ({ profileDetails }) => {
    const dispatch = useDispatch();
    const [previousFilter, setPreviousFilter] = useState({});
    const { dropData: ddlSolutation, loading: loadingDdlSolutation, error: errorDdlSolutation } = useGetDropDownData("ddlSolutation");
    const { dropData: ddlGuardian, loading: loadingDdlGuardian, error: GuarError } = useGetDropDownData("ddlGuardian");
    const { error: ReqError, loading: ReqLoader, recallRequest, response, sendApiRequest } = useApiRequest()
    // const { profileDetails: profileDetails, loading, error } = useSelector((state) => state.profile);
    const [form, setForm] = useState({});
    useEffect(() => {
        setForm((pre) => (
            {
                ...pre,
                title: profileDetails?.Solutation,
                name: profileDetails?.FullName,
                email: profileDetails?.EmailID,
                guardianTitle: profileDetails?.GuardianType,
                guardianName: profileDetails?.GuardianName,
                whatsapp: profileDetails?.Mobile,
                mobile: profileDetails?.Mobile,
                gender: profileDetails?.Gender,
                dob: moment(profileDetails?.DOB, "DD-MM-YYYY").toDate(),
                anniversary: profileDetails?.AnniversaryDate ? moment(profileDetails?.AnniversaryDate, "DD-MM-YYYY").toDate() : "",
            }
        ))
    }, [profileDetails])
    // console.log(profileDetails)
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { value, id, name } = e.target;
        setForm((prev) => ({
            ...prev,
            [id ? id : name]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [id]: "",
        }));
    };
    const validatePersonalInfoForm = () => {
        const newErrors = {};
        const requiredFields = ["name", "email", "dob", "gender", "guardianName"];
        requiredFields.forEach((field) => {
            if (!form[field]) {
                newErrors[field] = "This field is required";
            }
        });
        if (form.email && !/\S+@\S+\.\S+/.test(form.email)) {
            newErrors.email = "Invalid email format";
        }
        if (form.mobile && !/^[6-9]\d{9}$/.test(form.mobile)) {
            newErrors.mobile = "Invalid mobile number";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSave = async () => {
        if (!validatePersonalInfoForm()) return;
        // if (!picodeData) {
        //     toast.error("Please Enter a valid pincode");
        //     return;
        // }

        try {
            const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
            if (!user) return;
            if (
                JSON.stringify(previousFilter) === JSON.stringify(form)
            ) {
                toast.info("No changes in Filter", { toastId: "personalDetails" });
                return;
            }
            const payload = {
                AutoId: user.AutoID,
                LoginToken: user.LoginToken,
                AppVersion: APP_VERSION,
                DeviceType: "Web",
                AssoCode: user.AssociateCode,
                FullName: form?.name,
                Gender: form?.gender,
                GuardianName: form?.guardianName,
                GuardianType: form?.guardianTitle,
                Email: form?.email,
                AnniversaryDt: form?.anniversary ? moment(form.anniversary).format("DD-MM-YYYY") : "",
                DOB: form?.dob ? moment(form.dob).format("DD-MM-YYYY") : "",
                Mobile: form?.mobile,
                Solutation: form?.title,
                ProfileImg: null,

                PincodeP: profileDetails?.PincodeP || "",
                CityP: profileDetails?.CityP || "",
                StateP: profileDetails?.StateP || "",
                AddressP: profileDetails?.AddressP || "",

                PincodeC: profileDetails?.PincodeC || "",
                CityC: profileDetails?.CityC || "",
                StateC: profileDetails?.StateC || "",
                AddressC: profileDetails?.AddressC || "",
            };
            sendApiRequest("POST", "/UpdateProfileDetails", payload, {
                onSuccess: (res) => {
                    console.log(res);
                    setPreviousFilter(form);
                },
                showToast: true
            });
            // const encryptedData = await ApiEncryptDecrypt.encryptString(Key, JSON.stringify(payload));
            // const response = await axiosInstance.post("/UpdateProfilePCAddressDetails", { Body: encryptedData });
            // const decryptedRes = await ApiEncryptDecrypt.decryptString(Key, response.data.body);
            // const result = JSON.parse(decryptedRes);
            // if (result.Status === 0) {
            //     toast.success(result.Message);
            //     getProfileDetails();
            // } else if (result.Status === 3) {
            //     Navigate("/login");
            // } else {
            //     toast.error(result.Message || "Something went wrong.");
            // }
        } catch (err) {
            toast.error(err.message);
            console.error(err);
        } finally {

        }
        // Place API call here
    };
    return (
        <>
            <div className="d-flex justify-content-between">
                <h5 className="mb-4">Personal Information</h5>
            </div>

            <div className="row g-5">
                <div className="col-12 col-lg-6">
                    <div className="row gx-3 gy-4">
                        <div className="col-sm-4">
                            <SelectBox
                                id="title"
                                label="Salutation"
                                options={ddlSolutation}
                                value={form?.title}
                                onChange={handleChange}
                                name="title"
                            />
                        </div>
                        <div className="col-sm-8">
                            <InputBox
                                label="Name"
                                type="text"
                                name="name"
                                required={true}
                                value={form?.name}
                                onChange={handleChange}
                                id="name"
                                placeholder="Name"
                                readOnly={true}

                            />
                            {errors.name && <small className="text-danger">{errors.name}</small>}
                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-6">
                    <InputBox
                        label="Email"
                        type="email"
                        name="email"
                        required={true}
                        value={form?.email}
                        onChange={handleChange}
                        id="email"
                        placeholder="Email"
                    />
                    {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>

                <div className="col-12 col-lg-6">
                    <div className="row gx-3 gy-4">
                        <div className="col-sm-4">
                            <SelectBox
                                id="guardianTitle"
                                label="Guardian Type"
                                options={ddlGuardian}
                                value={form?.guardianTitle}
                                onChange={handleChange}
                                name="guardianTitle"
                            />
                        </div>
                        <div className="col-sm-8">
                            <InputBox
                                label="Guardian Name"
                                type="text"
                                name="guardianName"
                                required={true}
                                value={form?.guardianName}
                                onChange={handleChange}
                                id="guardianName"
                                placeholder="Guardian Name"
                            />
                            {errors.guardianName && <small className="text-danger">{errors.guardianName}</small>}

                        </div>
                    </div>
                </div>


                <div className="col-12 col-lg-6">
                    <InputBox
                        label="Mobile"
                        type="text"
                        name="mobile"
                        readOnly={true}

                        value={form.mobile}
                        onChange={handleChange}
                        id="mobile"
                        placeholder="Mobile"
                    />
                    {errors.mobile && <small className="text-danger">{errors.mobile}</small>}
                </div>

                <div className="col-12 col-lg-6">
                    <InputBox
                        label="Whatsapp No"
                        type="text"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={handleChange}
                        id="whatsapp"
                        placeholder="Whatsapp"
                        readOnly={true}
                    />
                </div>
                <div className="col-sm-6">
                    {/* <InputBox
                        label="Gender"
                        type="text"
                        name="gender"
                        value={form.gender}
                        required={true}
                        onChange={handleChange}
                        id="gender"
                        placeholder="Gender"
                    /> */}
                    <SelectBox
                        id="gender"
                        label="Gender"
                        options={genderOption}
                        value={form?.gender}
                        onChange={handleChange}
                        required={true}
                        name="gender"
                    />
                    {errors.gender && <small className="text-danger">{errors.gender}</small>}

                </div>

                <div className="col-sm-6">
                    <DateInput
                        label="Date of Birth"
                        name="dob"
                        required={true}
                        value={form.dob}
                        onChange={handleChange}
                        error={errors.dob}
                    />
                    {errors.dob && <small className="text-danger">{errors.dob}</small>}
                </div>

                <div className="col-sm-6">
                    {/* <InputBox
                        label="Anniversary Date"
                        type="date"
                        name="anniversary"
                        value={form.anniversary}
                        onChange={handleChange}
                        id="anniversary"
                    /> */}
                    <DateInput
                        label="Anniversary"
                        name="anniversary"
                        value={form.anniversary}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-sm-12">
                    <Buttonbox text={ReqLoader ? "Update..." : "Update"} handleClick={handleSave} removeIcon={true} />
                </div>
            </div>
        </>
    );
};

export default PersonalInfoForm;

