import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PreviewImage from '../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import { validateFileType1 } from '../../../../Utils/validateFile.js';
import axiosInstance from '../../../../Utils/axiosInstance.js';
import ApiEncryptDecrypt from '../../../../Utils/Encryption';
import { toast } from 'react-toastify';
import { fetchProfileDetails } from '../../../../Redux/Slices/OrgProfileSlice.js';
import Buttonbox from '../../../../Shared/ButtonBox/Buttonbox.jsx';

const ProfileHeader = () => {
  const loggeduserdata = sessionStorage.getItem("loggedInUser");
  const dispatch = useDispatch()
  const Key = import.meta.env.VITE_Encryption_Decryption_Key;
  const { profileDetails: profileDetails, loading, error, } = useSelector((state) => state.OrgProfile);
  const [isError, setIsError] = useState(false);
  const [loadingFile, setLoading] = useState(false);
  const [file, setFile] = useState({
    file: null,
    preview: null
  })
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
  const handleError = () => {
    setIsError(true)
  }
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
            AutoId: userDetails.AutoID,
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
            toast.success("Profile Image Updated Successfully", {
              toastId: "success"
            });
            dispatch(fetchProfileDetails())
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

  const handleCustomerCopyLink = async () => {
    const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
    let link = `https://customer.ravgroup.org/customer-registration?id=${key}`
    navigator.clipboard.writeText(link)
    toast.success("Link Copied Successfully", {
      toastId: "success1"
    });
  }
  const handleAssociateCopyLink = async () => {
    const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"))
    const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
    let link = `https://cp.tantrash.com/addNewAssociateByReferal?id=${key}`
    navigator.clipboard.writeText(link)
    toast.success("Link Copied Successfully", {
      toastId: "success2"
    });
  }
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
                  <strong>({user.role})</strong>
                </p>
                {file?.preview ? <Buttonbox text={loadingFile ? "Updating...." : "Update Profile"} handleClick={() => handleChangeProfile(file.file)} removeIcon={true} /> : <label htmlFor="filePro">
                  <input onChange={handleProfile} type="file" id='filePro' hidden />
                  <span data-bs-theme="Ecommerce" className='btn btn-theme'> Upload Profile</span>
                </label>}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="  align-self-center d-flex g-2 my-2 mx-2">
              {/* <Buttonbox handleClick={handleCustomerCopyLink} text={"Customer Referral Link."} removeIcon={true} /> */}
              <Buttonbox handleClick={handleAssociateCopyLink} text={"Associate Referral Link."} removeIcon={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
