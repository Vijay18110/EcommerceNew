import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { fetchKycDetails } from '../../../../../../../../Redux/Slices/kycSlice';
import axiosInstance from '../../../../../../../../Utils/axiosInstance';
import { checkIsFileUploaded } from '../../../../../../../../Utils/checkIsFileUploaded';
import Loader from '../../../../../../../../CommonComponets/Loader';
import PreviewImage from '../../../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import { validateFileType } from '../../../../../../../../Utils/CheckFileValidation';
import ApiEncryptDecrypt from '../../../../../../../../Utils/Encryption.js';
import { useLocation, useSearchParams } from 'react-router-dom';
import { fetchCustomerDetails } from '../../../../../../../../Redux/Slices/customerSlice.js';
import { BiEdit } from 'react-icons/bi';
import { AiOutlineToTop } from 'react-icons/ai';
const PanSec = ({ panData = {} }) => {
    const dispatch = useDispatch();
    const { state } = useLocation();

    const Key = import.meta.env.VITE_Encryption_Decryption_Key;
    const [loading, setLoading] = useState(false);
    const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"))
    const [panFile, setPanFileData] = useState({});
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState({
        panNumber: panData.panNumber || '',
    });

    const handleChange = (e) => {

        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleEdit = () => {
        setForm({
            panNumber: panData.panNumber || '',
        });
        setEditMode(true);
    };

    const handleCancel = () => {
        setForm({
            panNumber: panData.panNumber || '',
        });
        setEditMode(false);
    };

    const handleSave = async () => {
        const formdata = new FormData();
        formdata.append("File", panFile.file);
        const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        if (!form.panNumber) {
            toast.warn("PAN number is required.");
            return;
        } else if (!panPattern.test(form.panNumber)) {
            toast.warn("Invalid PAN number.");
            return;
        }
        if (!panData.isuploaded) {
            if (!panFile.file) {
                toast.warn("please upload Pan File !", {
                    toastId: "pan"
                });
                return;
            }
        }
        try {
            setLoading(true)
            const payload = {
                AutoId: getLoggedInUser?.AutoID,
                Fk_CustomerId: state?.customerId,
                LoginToken: getLoggedInUser.LoginToken,
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
                DeviceType: "Web",
                File: panData.isuploaded,
                PanNo: form.panNumber
            }
            console.log(payload)
            const encryptedData = await ApiEncryptDecrypt.encryptString(
                Key,
                JSON.stringify(payload)
            );
            formdata.append("Body", encryptedData);
            const result = await axiosInstance.post(
                "/UpdateCustomerPanKYC",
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
            // console.log(obj)
            if (obj.Status == 1 && obj.Response == null) {
                toast.error(obj.Message);
            }
            if (obj.Status == 0) {
                dispatch(fetchCustomerDetails({
                    Fk_CustomerId: state?.customerId,
                })); // Pass dynamic payload
                toast.success(obj.Message);
                setEditMode(false)
                setPanFileData({})
            }

        } catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false);
        }
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!validateFileType(file)) {
            return;
        }
        setPanFileData((pre) => ({
            ...pre,
            file: file,
            preview: URL.createObjectURL(file),
            fileType: file.type
        }))
        e.target.value = "";
    }
    const handleRemoveReivew = () => {
        setPanFileData({})
    }

    return (
        <div className="col-xxl-6 col-md-6">
            <div className="progress-project-box mb-3">

                <div className={`list-box title-line-${panData?.status?.toLowerCase() === 'approved' ? 'success' : panData?.status?.toLowerCase() === 'pending' ? "warning" : panData?.status?.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                    <div className="header-top d-flex justify-content-between">
                        <h6 className="fs-7">{panData?.title}</h6>
                        <span className={`badge text-bg-${panData?.status?.toLowerCase() === 'approved' ? 'success' : panData?.status?.toLowerCase() === 'pending' ? "warning" : panData?.status?.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
                            {panData?.status}
                        </span>
                    </div>
                    {panData?.status?.toLowerCase() === 'rejected' && <p className=" text-danger">{remark}</p>}
                    <div className="project-body">
                        <div className="common-f-start">
                            <div className="row">
                                <div className="col-sm-2 align-items-start  d-flex flex-column">
                                    {/* <div className="no-upload-img">
                                        <img className="img-fluid" src={panData.fileUrl || NoUploaded} alt="Pan" />
                                    </div> */}
                                    <PreviewImage
                                        imgwithUrl={panFile.preview ? panFile.preview : panData.fileUrl}
                                        handleRemoveReivew={() => handleRemoveReivew()}
                                        isPreview={panFile?.preview}
                                        filetype={panFile?.preview ? panFile?.fileType : panData?.fileUrl.includes(".pdf")}
                                    />
                                    {editMode &&
                                        // ? <a className="" title={!editMode ? "Enable Edit Mode" : ""}>
                                        //     <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                        //         <span className="fas fa-upload me-2"></span>Upload
                                        //     </p>
                                        // </a> :
                                        <label htmlFor="panFile">
                                            <input onChange={handleFileChange} type="file" id='panFile' hidden />
                                            <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                                                <AiOutlineToTop size={16} /> Upload
                                            </p>
                                        </label>}
                                </div>
                                <div className="col-sm-10">
                                    <div className="edit-btn mb-2 d-flex justify-content-end gap-2">
                                        {!editMode ? panData?.status?.toLowerCase() !== 'approved' && (
                                            <button className="btn btn-subtle-info" onClick={handleEdit}>
                                                <BiEdit size={16} className='mb-1' />Edit
                                            </button>
                                        ) : (
                                            <>
                                                <button className="btn btn-success" onClick={handleSave}>
                                                    Save
                                                </button>
                                                <button className="btn btn-danger" onClick={handleCancel}>
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    <div className="bank-info">
                                        {!editMode ? (
                                            <ul>
                                                <li><strong>Pan Number: </strong>{panData.panNumber || 'N/A'}</li>
                                                {/* <li><strong>Remarks: </strong>{panData.remarks || 'N/A'}</li> */}
                                            </ul>
                                        ) : (
                                            <ul>
                                                <li>
                                                    <div className="form-floating">
                                                        <input
                                                            className="form-control"
                                                            type="text"
                                                            name="panNumber"
                                                            value={form.panNumber}
                                                            onChange={handleChange}
                                                            placeholder="Pan Number"
                                                            maxLength={10}
                                                        />
                                                        <label htmlFor="floatingInput">Pan Number <strong className=' text-danger'>*</strong></label>
                                                    </div>
                                                </li>
                                            </ul>
                                        )}
                                    </div>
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

export default PanSec;
