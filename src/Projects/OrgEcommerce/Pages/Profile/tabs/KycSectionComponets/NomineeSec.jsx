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

const NomineeSec = ({ data }) => {
  const { error, loading, sendApiRequest } = useFormDataApiRequest();
  const dispatch = useDispatch();
  const {
    title = 'Nominee Info',
    statusInfo,
    remark = '',
    images = [],
    infoList = [
      { label: 'Nominee', value: 'ABCD' },
      { label: 'Age', value: '23' },
      { label: 'Relation', value: 'Father' }
    ]
  } = data || {};
  console.log(data)
  const initialForm = {};
  infoList.forEach(item => {
    initialForm[item.label] = item.value || '';
  });

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ ...initialForm });
  const [nomineeFiles, setNomineeFiles] = useState({
    file: "",
    preview: ""
  });
  const handleChange = (e, label) => {
    setForm(prev => ({
      ...prev,
      [label]: e.target.value
    }));
  };
  const handleFileChange = (e, index) => {
    const file = e.target.files;
    console.log(file)
    if (file?.length > 2) {
      toast.info("You can only upload up to 2 files.");
      e.target.value = ""; // Reset file input
      return;
    }
    if (!validateFileType(file[0])) {
      return;
    }
    if (file?.length > 1) {
      if (!validateFileType(file?.[1])) {
        return;
      }
    }
    setNomineeFiles({
      file,
      preview: file
    });
    // e.target.value = "";
  };
  // console.log(images)
  const handleSave = () => {
    if (!form['Nominee'] || !form['Age'] || !form['Relation']) {
      toast.warn('Please fill all nominee details');
      return;
    }
    if (!checkIsFileUploaded(images[0])) {
      if (!nomineeFiles?.file) {
        toast.warn("please upload nominee File !", {
          toastId: "pan"
        });
        return;
      }
    }
    const getLoggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const payload = {
      AutoId: getLoggedInUser.AutoID,
      LoginToken: getLoggedInUser.LoginToken,
      AppVersion: getLoggedInUser?.AppVersion,
      Mode: 'NOMINEE',
      DeviceType: 'Web',
      AssoCode: getLoggedInUser.AssociateCode,
      NomineeIDFile: "",
      NomineeName: form['Nominee'],
      NomineeAge: form['Age'],
      Relation: form['Relation'],
    };
    console.log("payload", payload)
    sendApiRequest(
      'POST',
      '/UpdateMyKycDetails',
      payload,
      nomineeFiles?.file,
      "NomineeIDFile",
      {
        onSuccess: () => {
          setEditMode(false);
          dispatch(fetchKycDetails());
          setNomineeFiles({
            file: "",
            preview: ""
          });
        },
        showToast: true
      }
    );
  };




  const handleCancel = () => {
    setForm(initialForm);
    setEditMode(false);
    setNomineeFiles({
      file: "",
      preview: ""
    });
  };
  console.log(data)
  const handleRemoveReivew = (idx) => {
    const filterdata = Array.from(nomineeFiles?.preview).filter((file1, index) => index != idx)
    setNomineeFiles((pre) => ({
      ...pre,
      preview: filterdata.length > 0 ? filterdata : null
    }));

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
                <div className="col-sm-4 text-center">
                  <div className="row">
                    {
                      <div className="col-lg-6 text-center">
                        {nomineeFiles?.preview ? <div className=' d-flex    mw-100 '>
                          {Array.from(nomineeFiles?.preview).map((file1, index) => (<div className=' me-1'>
                            <PreviewImage
                              pdfHeight={100}
                              handleRemoveReivew={() => handleRemoveReivew(index)}
                              isPreview={URL.createObjectURL(file1)}
                              key={index}
                              imgwithUrl={URL.createObjectURL(file1)}
                              filetype={file1?.type}
                            /></div>))}</div>
                          :
                          <div className=' d-flex   mw-100 '>{images.map((img, index) => <div className=' me-1'>
                            <PreviewImage pdfHeight={100} key={index} imgwithUrl={img}
                              filetype={img?.includes(".pdf") ? "application/pdf" : "image"}
                            /></div>)}</div>
                        }
                        {editMode &&

                          // ? <a className="" title={!editMode ? "Enable Edit Mode" : ""}>
                          //   <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                          //     <span className="fas fa-upload me-2"></span>Upload
                          //   </p>
                          // </a> :

                          <label htmlFor="nomineeFile" className=' mb-1'>
                            <input onChange={handleFileChange} type="file" multiple id="nomineeFile" hidden />
                            <p className="badge badge-ttpl badge-ttpl-info mt-2">
                              <AiOutlineToTop size={16} /> Upload
                            </p>
                          </label>}
                      </div>
                    }
                  </div>
                </div>
                <div className="col-sm-8">
                  <div className="edit-btn mb-2 text-end">
                    {!editMode && statusInfo.toLowerCase() !== 'approved' && (
                      <button
                        className="btn btn-subtle-info me-1"
                        onClick={() => setEditMode(true)}
                      >
                        <BiEdit size={16} className='mb-1' />Edit
                      </button>
                    )}
                  </div>
                  <div className="bank-info">
                    <ul>
                      {editMode ? (
                        <>
                          {infoList.map(({ label }) => (
                            <li key={label}>
                              <div className="form-floating mb-2">
                                <input
                                  className="form-control"
                                  type="text"
                                  placeholder={label}
                                  name={label}
                                  value={form[label]}
                                  onChange={(e) => handleChange(e, label)}
                                />
                                <label>{label}</label>
                              </div>
                            </li>
                          ))}
                          <li>
                            <button className="btn btn-success me-2" onClick={handleSave}>Save</button>
                            <button className="btn btn-danger" onClick={handleCancel}>Cancel</button>
                          </li>
                        </>
                      ) : (
                        <>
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
                        </>
                      )}
                    </ul>
                  </div>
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

export default NomineeSec;