

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { toast } from "react-toastify";
import { useGetDropDownData } from "../../../../../../../Hooks/useSolutation";
import useApiRequest from "../../../../../../../Hooks/apiReq";
import SelectBox from "../../../../../../../Shared/SelectBox";
import InputBox from "../../../../../../../Shared/InputBox";
import DateInput from "../../../../../../../Shared/DateBox";
import { useLocation } from "react-router-dom";
import { APP_VERSION } from "../../../../../../../Utils/AppVersion";
import { handleOnlyInputNumber } from "../../../../../../../Utils/handleOnlyInputNumber";
import { fetchCustomerDetails } from "../../../../../../../Redux/Slices/orgCustomerSlice";
import Buttonbox from "../../../../../../../Shared/ButtonBox/Buttonbox";
const PersonalInfoForm = ({ profileDetails }) => {
    const { state } = useLocation();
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
                name: profileDetails?.CustomerName,
                email: profileDetails?.EmailID,
                guardianTitle: profileDetails?.GuardianType,
                guardianName: profileDetails?.GuardianName,
                whatsapp: profileDetails?.WhatsappNo,
                mobile: profileDetails?.PrimaryMobile,
                gender: profileDetails?.Gender,
                dob: profileDetails?.DOB ? moment(profileDetails?.DOB, "DD-MM-YYYY").toDate() : "",
                anniversary: profileDetails?.DOA ? moment(profileDetails?.DOA, "DD-MM-YYYY").toDate() : "",
            }
        ))
    }, [profileDetails])
    console.log("CustprofileDetails", profileDetails)
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { name, id } = e.target;
        if (!name) {
            const value = e.target.value.trim();
            setForm((prev) => ({
                ...prev,
                [id]: value,
            }));
            setErrors((prev) => ({
                ...prev,
                [id]: "",
            }));
            return
        }
        const value = e.target.value;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));


    };
    const validatePersonalInfoForm = () => {
        const newErrors = {};
        const requiredFields = ["name", "email", "dob", "guardianName", "guardianTitle", "title"];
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
                Fk_CustomerId: state?.customerId,
                AutoId: user.AutoID,
                LoginToken: user.LoginToken,
                AppVersion: APP_VERSION,
                DeviceType: "Web",
                AssoCode: user.AssociateCode,
                FirstName: form?.name,
                Gender: form?.gender,
                Guardian: form?.guardianName,
                GuardianType: form?.guardianTitle,
                EmailId: form?.email,
                DOA: form?.anniversary ? moment(form.anniversary).format("DD-MM-YYYY") : "",
                DOB: form?.dob ? moment(form.dob).format("DD-MM-YYYY") : "",
                PrimaryMobile: form?.mobile,
                Solutation: form?.title,
                WhatsappNo: form?.whatsapp,
                MaritalStatus: "",
                ProfileImg: null,
                Status: "Y",
                PincodeP: profileDetails.PermanetPincode,
                CityP: profileDetails.PermanetCity,
                StateP: profileDetails.PermanetState,
                AddressP: profileDetails.PermanetAddress,
                PincodeC: profileDetails.CommunicationPincode,
                CityC: profileDetails.CommunicationCity,
                StateC: profileDetails.CommunicationState,
                AddressC: profileDetails.CommunicationAddress,
            };
            sendApiRequest("POST", "/UpdateCustomerPersonalDetails", payload, {
                onSuccess: (res) => {
                    console.log(res);
                    setPreviousFilter(form);
                    dispatch(fetchCustomerDetails({
                        Fk_CustomerId: state?.customerId,
                        AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,
                    })); // Pass dynamic payload
                },
                showToast: true
            });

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
                <div className="col-xl-4">
                    <div className="row gx-3 gy-4">
                        <div className="col-sm-4">
                            <SelectBox
                                id="title"
                                label="Salutation"
                                options={ddlSolutation}
                                value={form?.title}
                                onChange={handleChange}
                                required={true}
                                name="title"
                            />
                            {errors.title && <small className="text-danger">{errors.title}</small>}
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

                <div className="col-sm-4">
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

                <div className="col-sm-4">
                    <div className="row gx-3 gy-4">
                        <div className="col-sm-4">
                            <SelectBox
                                id="guardianTitle"
                                label="Guardian Type"
                                options={ddlGuardian}
                                value={form?.guardianTitle}
                                onChange={handleChange}
                                name="guardianTitle"
                                required={true}
                            />
                            {errors.guardianTitle && <small className="text-danger">{errors.guardianTitle}</small>}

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


                <div className="col-sm-4">
                    <InputBox
                        label="Mobile"
                        type="text"
                        name="mobile"
                        readOnly={true}
                        required={true}
                        value={form.mobile}
                        onChange={handleChange}
                        id="mobile"
                        placeholder="Mobile"
                    />
                    {errors.mobile && <small className="text-danger">{errors.mobile}</small>}
                </div>

                <div className="col-sm-4">
                    <InputBox
                        label="Whatsapp No"
                        type="text"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={handleChange}
                        id="whatsapp"
                        placeholder="Whatsapp"
                        onkeydown={handleOnlyInputNumber}
                        maxlength={10}
                    />
                </div>

                {/* <div className="col-sm-4">
                    <InputBox
                        label="Gender"
                        type="text"
                        name="gender"
                        value={form.gender}
                        // required={true}

                        onChange={handleChange}
                        id="gender"
                        placeholder="Gender"
                    />
                    {errors.gender && <small className="text-danger">{errors.gender}</small>}

                </div> */}

                <div className="col-sm-4">
                    <DateInput
                        label="Date of Birth"
                        name="dob"
                        id="dob"
                        required={true}
                        value={form.dob}
                        onChange={handleChange}
                        error={errors.dob}
                    />
                    {/* {errors.dob && <small className="text-danger">{errors.dob}</small>} */}
                </div>

                <div className="col-sm-4">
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
                        id="anniversary"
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

