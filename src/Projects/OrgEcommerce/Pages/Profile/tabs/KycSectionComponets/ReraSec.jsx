

import React, { useState } from 'react';
import NoUploaded from '../../../../../../assets/img/no-images.jpg';
import PreviewImage from '../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import useFormDataApiRequest from '../../../../../../Hooks/formDataApiRequest.js';
import { toast } from 'react-toastify';
import Loader from '../../../../../../CommonComponets/Loader.jsx';
import { useDispatch } from 'react-redux';
import { checkIsFileUploaded } from '../../../../../../Utils/checkIsFileUploaded.js';
import { BiEdit } from 'react-icons/bi';
import { AiOutlineToTop } from 'react-icons/ai';
import { validateFileType } from '../../../../../../Utils/validateFile.js';
import { fetchKycDetails } from '../../../../../../Redux/Slices/OrgkycSlice.js';

const ReraSec = ({ data }) => {
  const { error, loading, sendApiRequest } = useFormDataApiRequest();
  const dispatch = useDispatch();
  const {
    title = 'RERA Info',
    statusInfo = { status: 'Rejected', color: 'warning' },
    images = NoUploaded,
    remark = '',
    infoList = [{ label: 'RERA Number', value: '' }]
  } = data || {};

  const initialForm = {};
  infoList.forEach(item => {
    initialForm[item.label] = item.value || '';
  });

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ ...initialForm });
  const [reraFile, setReraFile] = useState({ file: '', preview: '' });

  const handleChange = (e, label) => {
    setForm(prev => ({
      ...prev,
      [label]: e.target.value
    }));
  };

  const handleSave = () => {
    if (!form['RERA Number'].trim()) {
      toast.warn('Please enter a valid RERA number');
      return;
    }
    if (!checkIsFileUploaded(images)) {
      if (!reraFile?.file) {
        toast.warn("please upload Rera cirtificate File !", {
          toastId: "rera"
        });
        return;
      }
    }
    const getLoggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const payload = {
      AutoId: getLoggedInUser.AutoID,
      LoginToken: getLoggedInUser.LoginToken,
      AppVersion: getLoggedInUser?.AppVersion,
      Mode: 'RERA',
      DeviceType: 'Web',
      AssoCode: getLoggedInUser.AssociateCode,
      strRERAFile: '',
      ReraCertificate: "",
      strReraNo: form['RERA Number'],
    };
    try {
      sendApiRequest('POST', '/UpdateMyKycDetails', payload, reraFile?.file, 'ReraCertificate', {
        onSuccess: () => {
          setEditMode(false);
          dispatch(fetchKycDetails());
          setReraFile({ file: '', preview: '' });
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
    setReraFile({
      file,
      preview: URL.createObjectURL(file),
      fileType: file?.type
    });
    e.target.value = "";
  };
  const handleCancel = () => {
    setForm(initialForm);
    setEditMode(false);
    setReraFile({ file: '', preview: '' });
  };
  const handleRemoveReivew = () => {
    setReraFile({})
  }
  return (
    <div className="col-xl-6 col-12">
      <div className="progress-project-box mb-3">

        <div className={`list-box title-line-${statusInfo.toLowerCase() === 'approved' ? 'success' : statusInfo.toLowerCase() === 'pending' ? "warning" : statusInfo.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
          <div className="header-top d-flex justify-content-between">
            <h6 className="fs-7">{title}</h6>
            <span className={`badge text-bg-${statusInfo.toLowerCase() === 'approved' ? 'success' : statusInfo.toLowerCase() === 'pending' ? "warning" : statusInfo.toLowerCase() === 'rejected' ? "danger" : 'light'}`}>
              {statusInfo}
            </span>
          </div>
          {statusInfo.toLowerCase() === 'rejected' && <p className=" text-danger">{remark}</p>}

          <div className="project-body">
            <div className="common-f-start">
              <div className="row">
                <div className="col-sm-2 ">
                  {
                    <PreviewImage imgwithUrl={reraFile?.preview ? reraFile?.preview : images}

                      handleRemoveReivew={() => handleRemoveReivew()}
                      isPreview={reraFile?.preview}
                      filetype={reraFile?.preview ? reraFile?.fileType : images?.includes(".pdf")}
                    />}
                  {editMode &&
                    // ? (
                    //   <a title="Enable Edit Mode">
                    //     <p className="badge badge-ttpl badge-ttpl-info mt-2">
                    //       <span className="fas fa-upload me-2"></span>Upload
                    //     </p>
                    //   </a>
                    // ) :
                    (
                      <label htmlFor="reraFile" className='  d-block mb-1'>
                        <input onChange={handleFileChange} type="file" id="reraFile" hidden />
                        <p className="badge badge-ttpl badge-ttpl-info mt-2">
                          <AiOutlineToTop size={16} /> Upload
                        </p>
                      </label>
                    )}
                </div>
                <div className="col-sm-10">
                  <div className="edit-btn mb-2 text-end">
                    {!editMode && statusInfo.toLowerCase() !== 'approved' && (
                      <button className="btn btn-subtle-info me-1" onClick={() => setEditMode(true)}>
                        <BiEdit size={16} className='mb-1' />Edit
                      </button>
                    )}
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
                      <ul className=' d-flex'>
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
                        <li>
                          <button className="btn btn-success me-2" onClick={handleSave}>Save</button>
                          <button className="btn btn-danger" onClick={handleCancel}>Cancel</button>
                        </li>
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

export default ReraSec;
