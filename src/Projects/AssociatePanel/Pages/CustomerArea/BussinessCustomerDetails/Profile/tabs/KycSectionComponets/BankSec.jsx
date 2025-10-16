import React, { useState } from 'react';
import NoUploaded from '../../../../../../../../assets/img/no-images.jpg';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { fetchKycDetails } from '../../../../../../../../Redux/Slices/kycSlice.js';
import PreviewImage from '../../../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx.jsx';
import { useGetDropDownData } from '../../../../../../../../Hooks/useSolutation.js';
import useFormDataApiRequest from '../../../../../../../../Hooks/formDataApiRequest.js';
import Loader from '../../../../../../../../CommonComponets/Loader.jsx';
import { validateBankForm } from '../../../../../../../../Validation/validateBankForm.js';
import { checkIsFileUploaded } from '../../../../../../../../Utils/checkIsFileUploaded.js';
import { useLocation, useSearchParams } from 'react-router-dom';
import { fetchCustomerDetails } from '../../../../../../../../Redux/Slices/customerSlice.js';
import { validateFileType } from '../../../../../../../../Utils/validateFile.js';
import { BiEdit } from 'react-icons/bi';
import { AiOutlineToTop } from 'react-icons/ai';
import { getDataOnChangeIFSC } from '../../../../../../../../Utils/IFSCData.js';


const BankSec = ({ data, isuploaded }) => {
    const { state } = useLocation();

    const { dropData: accountype, loading: loadingAc, error: AError } = useGetDropDownData("ddlAccountType");
    const { dropData: accountfileType, loading: loadingFile, error: FileError } = useGetDropDownData("ddlBankFileType");
    const { error, loading, recallRequest, response, sendApiRequest } = useFormDataApiRequest()
    const dispatch = useDispatch()
    const {
        title = 'Bank Info',
        statusInfo,
        images = NoUploaded,
        remark = '',
        infoList = [],

    } = data || {};
    console.log("isuploaded", isuploaded)
    const initialForm = {};
    infoList.forEach(item => {
        initialForm[item.label] = item.value || '';
    });

    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState({ ...initialForm });
    const [bankFile, setBankFile] = useState({
        file: "",
        preview: ""
    })
    const handleChange = async (e, label) => {
        if (label === "IFSC code") {
            setForm(prev => ({
                ...prev,
                [label]: e.target.value?.trim()
            }));
            if (e.target.value.length > 10 && e.target.value.length < 12) {
                const bankInfo = await getDataOnChangeIFSC(e.target.value)
                console.log("bankInfo", bankInfo)
                if (bankInfo)
                    setForm(prev => ({
                        ...prev,
                        "Bank Name": bankInfo
                    }));
            }
            else {
                setForm(prev => ({
                    ...prev,
                    "Bank Name": ""
                }));
            }
            return;
        }
        setForm(prev => ({
            ...prev,
            [label]: e.target.value
        }));
    };

    const handleSave = () => {
        console.log(form)
        const errors = validateBankForm(form);
        if (!isuploaded) {
            if (!bankFile?.file) {
                toast.warn("please upload bank File !", {
                    toastId: "bank"
                });
                return;
            }
        }
        if (Object.keys(errors).length === 0) {
            const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"))
            const payload = {
                AutoId: getLoggedInUser?.AutoID,
                Fk_CustomerId: state?.customerId,
                LoginToken: getLoggedInUser.LoginToken,
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
                DeviceType: "Web",
                AssoCode: getLoggedInUser.AssociateCode,
                File: isuploaded,
                AccountHolderName: form?.["Account Holder Name"],
                AccountNo: form?.["Account No"],
                IFSCCode: form?.["IFSC code"],
                BankName: form?.["Bank Name"],
                BankFileType: form?.["File Type"],
                AccountType: form?.["Account Type"],
            }
            console.log("payload", payload)
            try {
                sendApiRequest("POST", "/UpdateCustomerBankKYC", payload, bankFile?.file, "File", {
                    onSuccess: () => {
                        setEditMode(false);
                        dispatch(fetchCustomerDetails({
                            Fk_CustomerId: state?.customerId,
                        })); // Pass dynamic payload
                        setBankFile({
                            file: "",
                            preview: ""
                        })
                    },
                    showToast: true
                })
            } catch (error) {
                toast.error(error?.message)
                console.log(error)
            }
        } else {
            Object.entries(errors).forEach(([key, err]) => {
                toast.warn(err, {
                    toastId: "err"
                })
            })
        }
        // console.log(form)
    };
    const handleChangeFront = (e) => {
        const file = e.target.files[0];
        if (!validateFileType(file)) {
            return;
        }
        setBankFile((pre) => ({
            ...pre,
            file: file,
            preview: URL.createObjectURL(file),
            fileType: file.type
        }))
        e.target.value = "";
    }
    console.log(form)
    const handleRemoveReivew = () => {
        setBankFile({})
    }
    return (
        <div className="col-xxl-6 col-md-6">
            <div className="progress-project-box mb-3">
                {/* <div className="list-box title-line-warning">
                    <div className="header-top d-flex justify-content-between">
                        <h6 className="fs-7">{title}</h6>
                        <span className={`badge text-bg-${statusInfo.color}`}>
                            {statusInfo.status}
                        </span>
                    </div> */}

                <div className={`list-box title-line-${statusInfo?.toLowerCase() === 'approved' ? 'success' : statusInfo?.toLowerCase() === 'pending' ? "warning" : statusInfo?.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                    <div className="header-top d-flex justify-content-between">
                        <h6 className="fs-7">{title}</h6>
                        <span className={`badge text-bg-${statusInfo?.toLowerCase() === 'approved' ? 'success' : statusInfo?.toLowerCase() === 'pending' ? "warning" : statusInfo?.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                            {statusInfo}
                        </span>
                    </div>
                    {statusInfo.toLowerCase() === 'rejected' && <p className=" text-danger">{remark}</p>}
                    <div className="project-body">
                        <div className="common-f-start">
                            <div className="row">
                                <div className="col-sm-2 align-items-start  d-flex flex-column">
                                    {/* <div className="no-upload-img">
                                        <img
                                            className="img-fluid"
                                            src={images[0] || NoUploaded}
                                            alt="Cheque"
                                        />
                                    </div> */}
                                    <PreviewImage
                                        imgwithUrl={bankFile?.preview ? bankFile.preview : images}
                                        handleRemoveReivew={handleRemoveReivew}
                                        isPreview={bankFile?.preview}
                                        filetype={bankFile?.preview ? bankFile?.fileType : images.includes(".pdf")}
                                    />
                                    {editMode &&

                                        // ? <a className="" title={!editMode ? "Enable Edit Mode" : ""}>
                                        //     <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                        //         <span className="fas fa-upload me-2"></span>Upload
                                        //     </p>
                                        // </a> :
                                        <label htmlFor="bankFile" className='mb-1'>
                                            <input onChange={handleChangeFront} type="file" id='bankFile' hidden />
                                            <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                <AiOutlineToTop size={16} /> Upload
                                            </p>
                                        </label>}
                                </div>
                                <div className="col-sm-10">
                                    <div className="edit-btn mb-2 text-end">
                                        {!editMode ? statusInfo?.toLowerCase() !== 'approved' && (
                                            <button
                                                className="btn btn-subtle-info me-1"
                                                type="button"
                                                onClick={() => setEditMode(true)}
                                            >
                                                <BiEdit size={16} className='mb-1' />Edit
                                            </button>
                                        ) : <>
                                            <button
                                                className="btn btn-success mt-2 me-2"
                                                type="button"
                                                onClick={handleSave}
                                            >
                                                Save
                                            </button>
                                            <button
                                                className="btn btn-danger mt-2"
                                                onClick={() => {
                                                    setEditMode(false);
                                                    setForm(initialForm);
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </>}
                                    </div>

                                    {!editMode ? (
                                        <div className="bank-info">
                                            <ul>
                                                {infoList.map(({ label, value }) => (
                                                    <li key={label}>
                                                        <strong>{label}:</strong> {value || 'N/A'}
                                                    </li>
                                                ))}
                                                {remark && (
                                                    <li>
                                                        <strong>Remark:</strong> {remark}
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    ) : (
                                        <div className="bank-info">
                                            <ul>
                                                {infoList.map(({ label }) => (
                                                    // SelectBox
                                                    label === "Account Type" ?
                                                        <li key={label}>
                                                            <div className="form-floating">
                                                                <select
                                                                    className="form-control form-select"
                                                                    id="accountType"
                                                                    name={form?.[label]}
                                                                    value={form?.[label]}
                                                                    onChange={(e) => handleChange(e, label)}
                                                                >
                                                                    {
                                                                        accountype.map((item, index) => (<option key={index} value={item?.Id}>{item?.Name}</option>))
                                                                    }
                                                                </select>
                                                                <label>{label} <strong className=' text-danger'>*</strong></label>
                                                            </div>
                                                        </li>
                                                        : label === "File Type" ? <li key={label}>
                                                            <div className="form-floating">
                                                                <select
                                                                    className="form-control form-select"
                                                                    id="accountType"
                                                                    name={form?.[label]}
                                                                    value={form?.[label]}
                                                                    onChange={(e) => handleChange(e, label)}
                                                                >
                                                                    {
                                                                        accountfileType.map((item, index) => (<option key={index} value={item?.Id}>{item?.Name}</option>))
                                                                    }

                                                                </select>
                                                                <label>{label} <strong className=' text-danger'>*</strong></label>
                                                            </div>
                                                        </li> :
                                                            <li key={label}>
                                                                <div className="form-floating">
                                                                    <input
                                                                        className="form-control"
                                                                        type="text"
                                                                        name={label}
                                                                        readOnly={label === "Bank Name"}
                                                                        value={form[label]}
                                                                        placeholder={label}
                                                                        onChange={(e) => handleChange(e, label)}
                                                                    />
                                                                    <label>{label} <strong className=' text-danger'>*</strong></label>
                                                                </div>
                                                            </li>
                                                ))}
                                                <li>

                                                </li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loading && <Loader />}
        </div>
    );
};

export default BankSec;
