

import React, { useState } from 'react';
import NoUploaded from '../../../../../../assets/img/no-images.jpg';
import PreviewImage from '../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import useFormDataApiRequest from '../../../../../../Hooks/formDataApiRequest.js';
import { toast } from 'react-toastify';
import Loader from '../../../../../../CommonComponets/Loader.jsx';
import { fetchKycDetails } from '../../../../../../Redux/Slices/kycSlice';
import { useDispatch } from 'react-redux';
import { checkIsFileUploaded } from '../../../../../../Utils/checkIsFileUploaded.js';
import { BiEdit } from 'react-icons/bi';
import { AiOutlineToTop } from 'react-icons/ai';
import { validateFileType } from '../../../../../../Utils/validateFile.js';

const GstSec = ({ data, FetchKYCDetails }) => {
  const { error, loading, sendApiRequest } = useFormDataApiRequest();
  const dispatch = useDispatch();

  const {
    title = 'GST Info',
    statusInfo,
    images = NoUploaded,
    remark = '',
    infoList = [{ label: 'GST No', value: '' }]
  } = data || {};

  const initialForm = {};
  infoList.forEach(item => {
    initialForm[item.label] = item.value || '';
  });

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ ...initialForm });
  const [gstFile, setGstFile] = useState({ file: "", preview: "" });

  const handleChange = (e, label) => {
    setForm(prev => ({
      ...prev,
      [label]: e.target.value
    }));
  };

  const handleSave = () => {
    if (!form["GST No"] || !/^(\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1})$/.test(form["GST No"])) {
      toast.warn("Please enter a valid GST number");
      return;
    }

    if (!checkIsFileUploaded(images)) {
      if (!gstFile?.file) {
        toast.warn("please upload Gst File !", {
          toastId: "gst"
        });
        return;
      }
    }

    const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const payload = {
      AutoId: getLoggedInUser.AutoID,
      LoginToken: getLoggedInUser.LoginToken,
      AppVersion: getLoggedInUser?.AppVersion,
      Mode: "GST",
      DeviceType: "Web",
      AssoCode: getLoggedInUser.AssociateCode,
      strGSTFile: "",
      strGSTNo: form["GST No"],
    };

    try {
      sendApiRequest("POST", "/UpdateMyKycDetails", payload, gstFile?.file, "GstFile", {
        onSuccess: () => {
          setEditMode(false);
          FetchKYCDetails()
          setGstFile({});
        },
        showToast: true
      });
    } catch (error) {
      toast.error(error?.message);
      console.error(error);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!validateFileType(file)) {
      return;
    }
    setGstFile({
      file,
      preview: URL.createObjectURL(file),
      fileType: file?.type
    });
    e.target.value = "";
  };

  const handleCancel = () => {
    setForm(initialForm);
    setEditMode(false);
    setGstFile({ file: "", preview: "" });
  };

  const handleRemoveReivew = () => {
    setGstFile({});
  }
  return (
    <div className="col-xl-6 col-12">
      <div className="progress-project-box mb-3">

        <div className={`list-box title-line-${statusInfo?.toLowerCase() === 'approved' ? 'success' : statusInfo?.toLowerCase() === 'pending' ? "warning" : statusInfo.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
          <div className="header-top d-flex justify-content-between">
            <h6 className="fs-7">{title}</h6>
            <span className={`badge text-bg-${statusInfo?.toLowerCase() === 'approved' ? 'success' : statusInfo?.toLowerCase() === 'pending' ? "warning" : statusInfo.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
              {statusInfo}
            </span>
          </div>
          {statusInfo.toLowerCase() === 'rejected' && <p className=" text-danger">{remark}</p>}

          <div className="project-body">
            <div className="common-f-start">
              <div className="row">
                <div className="col-sm-2  ">
                  <PreviewImage
                    imgwithUrl={gstFile.preview || images}
                    handleRemoveReivew={handleRemoveReivew}
                    isPreview={gstFile.preview}
                    filetype={gstFile?.preview ? gstFile?.fileType : images?.includes(".pdf")}
                  />
                  {editMode &&
                    // ? (
                    //   <a title="Enable Edit Mode">
                    //     <p className="badge badge-ttpl badge-ttpl-info mt-2">
                    //       <span className="fas fa-upload me-2"></span>Upload
                    //     </p>
                    //   </a>
                    // ) :

                    (
                      <label htmlFor="gstFile" className=' d-block mb-1'>
                        <input onChange={handleFileChange} type="file" id="gstFile" hidden />
                        <p className="badge badge-ttpl badge-ttpl-info mt-2">
                          <AiOutlineToTop size={16} /> Upload
                        </p>
                      </label>
                    )}
                </div>
                <div className="col-sm-10">
                  <div className="edit-btn mb-2 text-end">
                    {!editMode && statusInfo?.toLowerCase() !== 'approved' && (
                      <button className="btn btn-subtle-info me-1" onClick={() => setEditMode(true)}>
                        <BiEdit size={16} className='mb-1' />Edit
                      </button>
                    )}
                  </div>

                  {!editMode ? (
                    <div className="bank-info w-100">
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
                    <div className="bank-info ">
                      <ul>
                        {infoList.map(({ label }) => (
                          <li key={label}>
                            <div className="form-floating">
                              <input
                                className="form-control"
                                type="text"
                                name={label}
                                value={form[label]}
                                placeholder={label}
                                onChange={(e) => handleChange(e, label)}
                              />
                              <label>{label} <strong className=' text-danger'>*</strong></label>
                            </div>
                          </li>
                        ))}
                        <button className="btn btn-success  me-2" onClick={handleSave}>
                          Save
                        </button>
                        <button className="btn btn-danger" onClick={handleCancel}>
                          Cancel
                        </button>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {loading && <Loader />}
      </div>
    </div>
  );
};

export default GstSec;

