import React, { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import PreviewImage from '../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import { validateFileType1 } from '../../../../Utils/validateFile.js';
import axiosInstance from '../../../../Utils/axiosInstance.js';
import ApiEncryptDecrypt from '../../../../Utils/Encryption';
import { toast } from 'react-toastify';
import { fetchProfileDetails } from '../../../../Redux/Slices/profileSlice.js';
import { GiCheckMark } from 'react-icons/gi';
const ProfileHeader = () => {
  const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const dispatch = useDispatch()
  const Key = import.meta.env.VITE_Encryption_Decryption_Key;
  const { profileDetails: profileDetails, loading, error, } = useSelector((state) => state.profile);
  const [isError, setIsError] = useState(false);
  const [loadingFile, setLoading] = useState(false);
  const [file, setFile] = useState({
    file: null,
    preview: null
  });
  const user = {
    name: profileDetails?.FullName,
    role: profileDetails?.AssoCode,
    profileImg: profileDetails?.ProfileImage,
    stats: [
      { label: "Projects", value: "75" },
      { label: "Success Rate", value: "68%" },
      { label: "Earning", value: "$ 8620" },
    ]
  };
  const handleProfile = (e) => {
    const file = e.target.files[0];
    if (!validateFileType1(file)) {
      return;
    }
    setFile((pre) => ({ ...pre, file: file, preview: URL.createObjectURL(file) }))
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


            AssociateCode: userDetails.AssociateCode,


            LoginToken: userDetails.LoginToken,
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
            DeviceType: "Web",
            ProfileImg: ""
          };
          const encryptedData = await ApiEncryptDecrypt.encryptString(
            Key,
            JSON.stringify({
              ...data,
            })
          );
          console.log(data)
          formData.append("Body", encryptedData)
          const result = await axiosInstance.post(
            "/UpdateProfileImage",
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
          let obj = JSON.parse(decryptedRes);
          if (obj.Status == 1 && obj.Response == null) {
            toast.error(obj.Message);
          }
          if (obj.Status == 0) {
            toast.success(obj.Message);
            dispatch(fetchProfileDetails());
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
  const [btnType, setCopiedBtn] = useState("")
  const handleCustomerCopyLink = async () => {
    const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
    let link = `https://customer.ravgroup.org/customer-registration?id=${key}`
    navigator.clipboard.writeText(link)
    toast.success("Customer Link Copied Successfully", {
      toastId: "cust"
    });
  }
  const handleAssociateCopyLink = async () => {
    const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"))
    const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
    let link = `https://cp.tantrash.com/add-associate-by-ref?id=${key}`
    navigator.clipboard.writeText(link)
    toast.success("Associate Link Copied Successfully", {
      toastId: "ass"
    });
  }
  const handleCopy = (type, callback) => {
    callback(); // execute the actual copy logic
    setCopiedBtn(type); // set which button was clicked
    setTimeout(() => setCopiedBtn(""), 2000); // reset after 2 seconds
  };
  console.log(user)
  const handleRemoveReivew = () => {
    setFile({})
  }
  return (
    <div className="card">
      <div className="card-body p-0">
        <div className="row">
          <div className="col-lg-4 align-self-center">
            <div className="d-flex align-items-center flex-row flex-wrap">
              <div className="position-relative me-3 my-2">
                <PreviewImage
                  imgwithUrl={file?.preview ? file?.preview : user.profileImg}
                  handleRemoveReivew={() => handleRemoveReivew()}
                  isPreview={file.preview}
                  imgurl={file?.file}
                />
              </div>
              <div>
                <h5 className="fw-semibold fs-7 mb-1">{user.name}</h5>
                <p className="mb-0 text-muted fw-medium">
                  <strong className='headingColor'>({user.role})</strong>
                </p>
                {file?.preview ? <button className='btn btn-outline-dark' onClick={() => handleChangeProfile(file.file)}>{loadingFile ? "Updating...." : "Update Profile"}</button> : <label htmlFor="filePro">
                  <input onChange={handleProfile} type="file" id='filePro' hidden />
                  <span className='btn btn-outline-dark'>Upload Profile</span>
                </label>}
              </div>
            </div>
          </div>
          <div className="col-lg-4  ">
            <div className="col align-self-center d-flex g-2 my-2 mx-2">
              <button onClick={() => handleCopy("customer", handleCustomerCopyLink)} type="button" className="btn btn-dark d-inline-block bg-gradient">{btnType === "customer" && <GiCheckMark className=' text-success fw-bolder' />}{btnType !== "customer" ? "Customer Referral Link." : "  Copied"}</button>
              <button onClick={() => handleCopy("associate", handleAssociateCopyLink)} type="button" className="btn btn-dark d-inline-block ms-2 bg-gradient">{btnType === "associate" && <GiCheckMark className=' text-success fw-bolder' />} {btnType !== "associate" ? "Associate Referral Link." : `  Copied`}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
