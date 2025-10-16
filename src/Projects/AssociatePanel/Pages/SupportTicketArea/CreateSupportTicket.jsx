import React, { useEffect, useState } from "react";
import { UNSAFE_createClientRoutesWithHMRRevalidationOptOut, useNavigate } from "react-router-dom";
import useApiRequest from "../../../../Hooks/apiReq";
import { useGetDropDownData } from "../../../../Hooks/useSolutation";
import SelectBox from "../../../../Shared/SelectBox";
import InputBox from "../../../../Shared/InputBox";
import { ImUpload } from "react-icons/im";
import { toast } from "react-toastify";
import { IoTrash } from "react-icons/io5";
import { validateFileType } from "../../../../Utils/validateFile";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
import { FaFilePdf } from "react-icons/fa";
import useFormDataApiRequest from "../../../../Hooks/formDataApiRequest.js";
import { validateCreateSupport } from "../../../../Validation/CreateSupportValidation.js";
import Loader from "../../../../CommonComponets/Loader.jsx";
import TitleSection from "../../../../Shared/TitleSection/TitleSection.jsx";
import Buttonbox from "../../../../Shared/ButtonBox/Buttonbox.jsx";
import BackButton from "../../../../Shared/BackButton.jsx";
const CreateSupportTicket = () => {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const [selectedFiles, setSelectedFiles] = useState([]);

  //-------min and max date controll-----
  // Get today's date
  const now = new Date();

  const navigate = useNavigate();
  const [createSupport, setCreateSupport] = useState({
    supportFor: "",
    supportType: "",
    subject: "",
    query: "",
    priority: "",
  });
  const handleChange = (e) => {
    const { id, value } = e.target;
    setCreateSupport((prev) => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e) => {
    console.log(e);
    if (e.target.files) {
      if (Array.from(e.target.files).some((file) => !validateFileType(file)))
        return;
    }
    setSelectedFiles(e.target.files);
  };
  //---------------hooks for dropdowns-----------------------

  const {
    dropData: ddlSupportFor,
    loading: loadingddlSupportFor,
    error: errorddlSupportFor,
  } = useGetDropDownData("ddlSupportFor");


  const {
    dropData: ddlSupportType,
    loading: loadingddlSupportType,
    error: errorddlSupportType,
  } = useGetDropDownData("ddlSupportType", createSupport.supportFor - 1);

  // ----------All options-----------------
  // supportForOptions options

  // supportTypeOptions options


  // priority options
  const priority = [
    {
      Id: "",
      Name: "--Select-Priority--",
    },
    {
      Id: "Low",
      Name: "Low",
    },
    {
      Id: "Medium",
      Name: "Medium",
    },
    {
      Id: "High",
      Name: "High",
    },
  ];

  //------------------preview images or update images----------------------

  //converting into bytes

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} Bytes`;
    else if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;
    else if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
    else return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  }
  //render preview file

  const renderFilePreview = () => {
    if (selectedFiles.length === 0) return null;
    return Array.from(selectedFiles).map((file, index) => (
      <div class="border-bottom border-translucent d-flex align-items-center justify-content-between py-3">
        <a href="#!" class="text-decoration-none d-flex align-items-center">
          <div class="btn-icon btn-icon-lg rounded-3 flex-column me-2 position-relative text-body-quaternary">
            {file.type.startsWith("image/") ? (
              <PreviewImage w={50} imgurl={file} />
            ) : file.type === "application/pdf" ? (
              <a
                href={URL.createObjectURL(file)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFilePdf color="red" size={40} />
              </a>
            ) : (
              <p style={{ fontSize: "12px" }}>Unsupported file</p>
            )}
          </div>
          <div class="flex-1 ps-5">
            <h6 class="line-clamp-1 text-break text-body">{file.name}</h6>
            <div class="d-flex align-items-center lh-1 fw-semibold fs-10 text-body-tertiary">
              <p class="mb-0 text-nowrap">{formatFileSize(file.size)}</p>
            </div>
          </div>
        </a>
        <i onClick={() => handleRemoveReview(index)}>
          <IoTrash size={20} color="red" />
        </i>
      </div>
    ));
  };

  const handleRemoveReview = (fileIndex) => {
    // Create a new array without the file that needs to be removed
    const updatedFiles = Array.from(selectedFiles).filter(
      (_, index) => index !== fileIndex
    );
    setSelectedFiles(updatedFiles); // Update the state with the new array
  };

  //-------------create request site visite ---------------------

  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useFormDataApiRequest();

  const handleCreateRequestSite = () => {
    if (validateCreateSupport(createSupport)) {
      const data = {
        SupportForId: createSupport?.supportFor,
        SupportTypeId: createSupport?.supportType,
        Subject: createSupport?.subject,
        Query: createSupport?.query,
        Priority: createSupport?.priority,
        AutoID: loggedInUser.AutoID,
        LoginToken: loggedInUser.LoginToken,
        AppVersion: loggedInUser.AppVersion,
        DeviceType: "Web",
      };
      // console.log(data);
      sendApiRequest(
        "POST",
        "/CreateSupportTicket",
        data,
        selectedFiles,
        "Combfilename",
        {
          showToast: true,
          onSuccess: (res) => {
            // console.log(res);
            navigate("/support-ticket-list")

          },
        }
      );
    }
  };

  return (
    <>
      <div className="content">
        <div className="row d-flex justify-content-center">
          <div className="col-xl-9">
            <div className="h4 mb-3">
              <div className=" d-flex justify-content-between my-2">
                <TitleSection text={"Create Support Ticket"} />
                <BackButton onClick={() => navigate(-1)} />
              </div>
            </div>
            <div className="card">
              <div className="card-body">

                <div className="row g-3">
                  {/* Full Name with Title */}
                  <div className="col-sm-6">
                    <SelectBox
                      id="supportFor"
                      label="Support For"
                      options={ddlSupportFor}
                      value={createSupport?.supportFor}
                      onChange={handleChange}
                      required={true}
                    />
                  </div>
                  <div className="col-sm-6">
                    <SelectBox
                      required={true}
                      id="supportType"
                      label="Support Type"
                      options={ddlSupportType}
                      value={createSupport?.supportType}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-sm-6">
                    <InputBox
                      id="subject"
                      type="text"
                      onChange={handleChange}
                      value={createSupport?.subject}
                      placeholder="Subject"
                      label="Subject"
                      required={true}
                    />
                  </div>
                  <div className="col-sm-6">
                    <SelectBox
                      required={true}
                      id="priority"
                      label="Priority"
                      options={priority}
                      value={createSupport?.priority}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-sm-6">
                    <div class="form-floating">
                      <textarea
                        class="form-control"
                        id="query"
                        type="text"
                        onChange={handleChange}
                        value={createSupport?.query}
                        placeholder="Query"
                        style={{ height: "92px" }}
                      ></textarea>
                      <label for="query">Query</label>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <label
                      role="presentation"
                      htmlFor="file"
                      tabIndex={0}
                      className="dropzone dropzone-multiple w-100"
                      //   onDrop={handleDrop}
                      //   onDragOver={handleDragOver}
                      style={{
                        border: "2px dashed #ccc",
                        padding: "0px 10px 10px 10px  ",
                        borderRadius: "10px",
                        textAlign: "center",
                      }}
                      onChange={handleFileChange}
                    >
                      <input
                        id="file"
                        multiple
                        tabIndex={-1}
                        type="file"
                        // ref={fileInputRef}
                        style={{
                          visibility: "hidden",
                        }}
                      />

                      <div className="text-body-tertiary text-opacity-85 fw-bold fs-9">
                        Drag your files here <br />
                        <i>
                          <ImUpload size={30} />
                        </i>
                      </div>
                    </label>
                  </div>
                  <div className="col-sm-12">{renderFilePreview()}</div>
                  {/* Submit Button */}
                  <div className="col-12 d-flex justify-content-end mt-6">

                    <Buttonbox text={"Create Ticket"} removeIcon={true} handleClick={handleCreateRequestSite} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {(loading) && <Loader />}
      </div>
    </>
  );
};

export default CreateSupportTicket;
