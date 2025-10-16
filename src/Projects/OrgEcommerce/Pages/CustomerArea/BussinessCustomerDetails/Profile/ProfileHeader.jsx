import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import ApiEncryptDecrypt from '../../../../../../Utils/Encryption';
import PreviewImage from '../../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import { fetchCustomerDetails } from '../../../../../../Redux/Slices/customerSlice.js';
import { useLocation, useSearchParams } from 'react-router-dom';
import { validateFileType1 } from '../../../../../../Utils/validateFile.js';
import axiosInstance from '../../../../../../Utils/axiosInstance.js';
import Buttonbox from '../../../../../../Shared/ButtonBox/Buttonbox.jsx';
const ProfileHeader = () => {
  const { state } = useLocation()
  const loggeduserdata = sessionStorage.getItem("loggedInUser");
  const dispatch = useDispatch()
  const Key = import.meta.env.VITE_Encryption_Decryption_Key;
  const { profileDetails: profileDetails, loading, error, } = useSelector((state) => state.profile);
  const [isError, setIsError] = useState(false)
  const [loadingFile, setLoading] = useState(false);
  const [file, setFile] = useState({
    file: null,
    preview: null
  })
  const handleProfile = (e) => {
    const file = e.target.files[0];
    if (!validateFileType1(file)) {
      return;
    }
    setFile((pre) => ({ file: file, preview: URL.createObjectURL(file) }))
  }
  const handleChangeProfile = async (file) => {
    const userDetails = JSON.parse(sessionStorage.getItem("loggedInUser"))
    try {
      setLoading(true)
      const formData = new FormData();
      formData.append("File", file);
      if (file) {
        if (userDetails) {
          const data = {
            AutoId: userDetails.AutoID,
            Fk_CustomerId: state?.customerId,
            LoginToken: userDetails.LoginToken,
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
            DeviceType: "Web",
            File: ""
          };
          console.log(data)
          const encryptedData = await ApiEncryptDecrypt.encryptString(
            Key,
            JSON.stringify({
              ...data,
            })
          );
          formData.append("Body", encryptedData)
          const result = await axiosInstance.post(
            "/UpdateCustomerProfilePic",
            formData, {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded"
            }
          }
          );
          const decryptedRes = await ApiEncryptDecrypt.decryptString(
            Key,
            result.data.body
          );
          // console.log("resprofile", decryptedRes);
          let obj = JSON.parse(decryptedRes);
          if (obj.Status == 1 && obj.Response == null) {
            toast.error(obj.Message);

          }
          if (obj.Status == 0) {
            toast.success("Profile Updated Successfully", {
              toastId: "profile-updated"
            });
            dispatch(fetchCustomerDetails({
              Fk_CustomerId: state?.customerId,
              AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,

            })); // Pass dynamic payload
            // profileRef.current.value = "";
          }
        }
      }
    } catch (error) {
      toast.error(error.message);
      console.log("profile", error);
    } finally {
      setFile((pre) => ({ ...pre, file: null, preview: null }))
      setLoading(false)
    };
  }
  const { customerDetails, loading: CustomerLoading, error: customerError } = useSelector((state) => state.orgCustomerReducer);
  useEffect(() => {
    dispatch(fetchCustomerDetails({
      Fk_CustomerId: state?.customerId,
      AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,
    })); // Pass dynamic payload
  }, [dispatch]);
  // console.log("customerDetails", customerDetails)
  const handleRemoveReivew = () => {
    setFile({})
  }
  console.log(state)
  return (
    <div className="card">
      <div className="card-body p-0">
        <div className="row">
          <div className="col-lg-4 align-self-center">
            <div className="d-flex align-items-center flex-row  ">
              <div className="position-relative me-3 my-2">
                {/* <PreviewImage
                  imgwithUrl={file?.preview ? file.preview : customerDetails?.ProfileFilePath + customerDetails?.CustomerProfile}
                  handleRemoveReivew={() => handleRemoveReivew()}
                  isPreview={file?.preview}
                  filetype={file?.preview ? file?.file?.type : customerDetails?.CustomerProfile.includes(".pdf") && "application/pdf"}
                /> */}
                <PreviewImage
                  imgwithUrl={file.preview ? file.preview : customerDetails?.ProfileFilePath + customerDetails?.CustomerProfile}
                  handleRemoveReivew={() => handleRemoveReivew()}
                  isPreview={file.preview}
                  imgurl={file.file}
                  filetype={file?.preview ? file?.fileType : customerDetails?.CustomerProfile.includes(".pdf") && "application/pdf"}
                />
              </div>
              <div>
                {(customerDetails?.Solutation || customerDetails?.CustomerName) && <h5 className="fw-semibold fs-7 mb-1">{customerDetails?.Solutation + " " + customerDetails?.CustomerName}</h5>}
                <p className="mb-0 text-muted fw-medium">
                  {customerDetails?.CustomerCode && <strong>{(customerDetails?.CustomerCode)}</strong>}
                </p>
                {/* {file?.preview ? <button className='btn btn-outline-dark' onClick={() => handleChangeProfile(file.file)}>{loadingFile ? "Updating...." : "Update Profile"}</button> : <label htmlFor="filePro">
                  <input onChange={handleProfile} type="file" id='filePro' hidden />
                  <span className='btn btn-outline-dark'> Upload Profile</span>
                </label>} */}
                {file?.preview ? <Buttonbox text={loadingFile ? "Updating...." : "Update Profile"} handleClick={() => handleChangeProfile(file.file)} removeIcon={true} /> : <label htmlFor="filePro">
                  <input onChange={handleProfile} type="file" id='filePro' hidden />
                  {/* <Buttonbox text="Upload Profile" removeIcon={true}/> */}
                  <span data-bs-theme="Ecommerce" className='btn btn-theme'> Upload Profile</span>
                </label>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
