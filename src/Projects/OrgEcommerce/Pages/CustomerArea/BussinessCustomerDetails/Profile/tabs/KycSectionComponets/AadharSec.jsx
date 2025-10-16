
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import PreviewImage from '../../../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import Loader from '../../../../../../../../CommonComponets/Loader.jsx';
import { fetchKycDetails } from '../../../../../../../../Redux/Slices/kycSlice.js';
import axiosInstance from '../../../../../../../../Utils/axiosInstance.js';
import ApiEncryptDecrypt from '../../../../../../../../Utils/Encryption.js';
import { checkIsFileUploaded } from '../../../../../../../../Utils/checkIsFileUploaded.js';
import { handleOnlyInputNumber } from '../../../../../../../../Utils/handleOnlyInputNumber.js';
import { validateFileType } from '../../../../../../../../Utils/validateFile.js';
import { useLocation, useSearchParams } from 'react-router-dom';
import { BiEdit } from 'react-icons/bi';
import UploadfileButton from '../../../../../../../../Shared/UploadfileButton.jsx';
import { AiOutlineToTop } from 'react-icons/ai';
import { fetchCustomerDetails } from '../../../../../../../../Redux/Slices/orgCustomerSlice.js';
const KycDocumentSection = ({
    title,
    status,
    remark,
    backImage,
    documentNumber,
    isuploadedFront,
    isuploadedBack,
    onSave = () => { },
}) => {
    const dispatch = useDispatch();
    const { state } = useLocation();

    const Key = import.meta.env.VITE_Encryption_Decryption_Key;
    console.log("isuploadedBack", isuploadedBack)
    console.log("isuploadedFront", isuploadedFront)
    const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const [editMode, setEditMode] = useState(false);
    const [docNumber, setDocNumber] = useState(documentNumber);
    const [loader, setLoading] = useState(false);
    const [frontFile, SetFrontFile] = useState({
        file: null,
        preview: null
    })
    const [frontBack, SetBackfile] = useState({
        file: null,
        preview: null
    })
    const handleChangeFront = (e) => {
        const file = e.target.files[0];
        if (!validateFileType(file)) {
            return;
        }
        SetFrontFile((pre) => ({
            ...pre,
            file: file,
            preview: URL.createObjectURL(file),
            fileType: file.type
        }))
        e.target.value = "";
    }
    const handleChangeBack = (e) => {
        const file2 = e.target.files[0];
        if (!validateFileType(file2)) {
            return;
        }
        SetBackfile((pre) => ({
            ...pre,
            file: file2,
            preview: URL.createObjectURL(file2),
            fileType: file2.type
        }))
        e.target.value = "";
    }
    const validateAadhar = (aadhar) => {
        const aadharRegex = /^\d{12}$/;
        return aadharRegex.test(aadhar);
    };
    const handleSave = async () => {
        if (!docNumber) {
            toast.warn("Please enter Aadhar  number");
            return;
        }
        if (!validateAadhar(docNumber)) {
            toast.warn("Please enter Valid Aadhar  number");
            return;
        }
        if (!isuploadedFront) {
            if (!frontFile?.file) {
                toast.warn("Please upload  front  side of aadhar card", {
                    toastId: "aadhar"
                });
                return;
            }
        }
        if (!isuploadedBack) {
            if (!frontBack?.file) {
                toast.warn("Please upload   back side of aadhar card", {
                    toastId: "aadhar1"
                });
                return;
            }
        }
        const formdata = new FormData();
        formdata.append("AadharFrontFile", frontFile.file);
        formdata.append("AadharBackFile", frontBack.file);
        try {
            setLoading(true)
            const payload = {
                AutoId: getLoggedInUser?.AutoID,
                Fk_CustomerId: state?.customerId,
                LoginToken: getLoggedInUser.LoginToken,
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
                DeviceType: "Web",
                AssoCode: getLoggedInUser.AssociateCode,
                AadharNo: docNumber,
                AadharFrontFile: isuploadedFront,
                AadharBackFile: isuploadedBack
            }
            console.log("payload", payload)
            const encryptedData = await ApiEncryptDecrypt.encryptString(
                Key,
                JSON.stringify(payload)
            );
            formdata.append("Body", encryptedData);
            const result = await axiosInstance.post(
                "/UpdateCustomerAadharKYC",
                formdata,
                {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                }
            );
            const decryptedRes = await ApiEncryptDecrypt.decryptString(
                Key,
                result.data.body
            );
            const obj = JSON.parse(decryptedRes);
            if (obj.Status == 1 && obj.Response == null) {
                toast.error(obj.Message);
            }
            if (obj.Status == 0) {
                dispatch(fetchCustomerDetails({
                    Fk_CustomerId: state?.customerId,
                    AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,

                })); // Pass dynamic payload
                toast.success(obj.Message);
                setEditMode(false)
                SetFrontFile({})
                SetBackfile({})
            }

        } catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false);
        }
    }
    const handleCancel = () => {
        setEditMode(false)
        SetFrontFile({})
        SetBackfile({})
    }
    useEffect(() => {
        dispatch(fetchCustomerDetails({
            Fk_CustomerId: state?.customerId,
        })); // Pass dynamic payload
    }, []);
    const handleRemoveReivewF = () => {
        SetFrontFile({})
    }
    const handleRemoveReivewB = () => {
        SetBackfile({})
    }
    return (
        <div className="col-xxl-6 col-md-6">
            <div className="progress-project-box mb-3">
                <div className={`list-box title-line-${status.toLowerCase() === 'approved' ? 'success' : status.toLowerCase() === 'pending' ? "warning" : status.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                    <div className="header-top d-flex justify-content-between">
                        <h6 className="fs-7">{title}</h6>
                        <span className={`badge text-bg-${status.toLowerCase() === 'approved' ? 'success' : status.toLowerCase() === 'pending' ? "warning" : status.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                            {status}
                        </span>
                    </div>
                    {status?.toLowerCase() === 'rejected' && <p className=" text-danger">{remark}</p>}

                    <div className="project-body">
                        <div className="common-f-start">
                            <div className="row">
                                {/* Left: Image Display */}
                                <div className="col-sm-4 text-center">
                                    <div className="row">
                                        <div className="col-lg-6 align-items-start  d-flex flex-column ">
                                            <strong>Front File</strong>
                                            {/* <div className="no-upload-img"> */}
                                            {/* <img loading='lazy' onError={() => setError1(true)} className="img-fluid" src={error1 ? NoUploaded : backImage[0]} alt="Front" /> */}
                                            <PreviewImage
                                                imgwithUrl={frontFile.preview ? frontFile.preview : backImage[0]}
                                                handleRemoveReivew={handleRemoveReivewF}
                                                isPreview={frontFile.preview}
                                                filetype={frontFile?.preview ? frontFile?.fileType : backImage[0]?.includes(".pdf")}
                                            />
                                            {/* </div> */}
                                            {editMode &&
                                                //  ?
                                                //     <a className="" title={!editMode ? "Enable Edit Mode" : ""}>
                                                //         <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                //             <span className="fas fa-upload me-2"></span>Upload
                                                //         </p>
                                                //     </a> :
                                                <label htmlFor="frontFile">
                                                    <input onChange={handleChangeFront} type="file" id='frontFile' hidden />
                                                    <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                        <AiOutlineToTop size={16} /> Upload
                                                    </p>
                                                </label>}
                                        </div>
                                        <div className="col-lg-6 align-items-start  d-flex flex-column ">
                                            <strong>Back File</strong>
                                            {/* <div className="no-upload-img">
                                                <img loading='lazy' onError={() => setError2(true)} className="img-fluid" src={error2 ? NoUploaded : backImage[1]} alt="Back" />
                                            </div> */}
                                            <PreviewImage
                                                imgwithUrl={frontBack.preview ? frontBack.preview : backImage[1]}
                                                handleRemoveReivew={handleRemoveReivewB}
                                                isPreview={frontBack.preview}
                                                filetype={frontBack?.preview ? frontBack?.fileType : backImage[1]?.includes(".pdf")}
                                            />
                                            {editMode &&
                                                // ? <a className="" title={!editMode ? "Enable Edit Mode" : ""}>
                                                //     <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                //         <span className="fas fa-upload me-2"></span>Upload
                                                //     </p>
                                                // </a> :
                                                <label htmlFor="fileback">
                                                    <input onChange={handleChangeBack} type="file" id='fileback' hidden />
                                                    <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                        <AiOutlineToTop size={16} /> Upload
                                                    </p>
                                                    {/* <UploadfileButton/> */}
                                                </label>}
                                        </div>
                                    </div>
                                </div>
                                {/* Right: Info/Edit */}
                                <div className="col-sm-8">
                                    <div className="edit-btn text-end">
                                        {!editMode && status?.toLowerCase() !== "approved" && (
                                            <button
                                                className="btn btn-subtle-info me-1 mb-1"
                                                onClick={() => setEditMode(true)}
                                            >
                                                <BiEdit size={16} className='mb-1' />Edit
                                            </button>
                                        )}
                                        {editMode &&
                                            <>
                                                <button
                                                    className="btn btn-success me-1"
                                                    onClick={() => {
                                                        // setEditMode(false);
                                                        handleSave();
                                                    }}
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    className="btn btn-danger"
                                                    onClick={handleCancel}
                                                >
                                                    Cancel
                                                </button>
                                            </>

                                        }
                                    </div>

                                    <div className="bank-info mt-1">
                                        <ul className=' '>
                                            <li>
                                                {editMode ? (
                                                    <div className="form-floating">
                                                        <input
                                                            className="form-control"
                                                            type="text"
                                                            placeholder="Aadhar Number "
                                                            value={docNumber}
                                                            onChange={(e) => setDocNumber(e.target.value)}
                                                            onKeyDown={handleOnlyInputNumber}
                                                            maxLength={12}
                                                        />
                                                        <label>Aadhar Number <strong className=' text-danger'>*</strong></label>
                                                    </div>
                                                ) : (
                                                    <strong>Aadhar Number :{docNumber} </strong>

                                                )}
                                            </li>

                                            {editMode && (
                                                <li>

                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loader && <Loader />}
        </div>
    );
};

export default KycDocumentSection;
