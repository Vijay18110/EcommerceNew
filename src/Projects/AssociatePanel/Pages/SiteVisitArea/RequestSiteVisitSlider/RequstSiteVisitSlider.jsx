import React, { useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import { useNavigate } from "react-router-dom";
import DateInput from "../../../../../Shared/DateBox";
import { createReqSitevalidation } from "../../../../../Validation/CreateReqSiteValidation";
import useApiRequest from "../../../../../Hooks/apiReq";
import moment from "moment";
import { formatDate } from "../../../../../Utils/FormatDate";
import { toast } from "react-toastify";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import BackButton from "../../../../../Shared/BackButton";
import Loader from "../../../../../CommonComponets/Loader";
const RequestSiteVisitSlider = ({ setIsRequest, getData }) => {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  //-------min and max date controll-----
  // Get today's date
  const now = new Date();
  const navigate = useNavigate();
  const [reqData, setReqData] = useState({
    visitorName: "",
    profession: "",
    visitorContactNumber: "",
    visitorEmail: "",
    yourTeam: "",
    nameOfAgm: "",
    location: "",
    noOfPersions: "",
    timeSlots: "",
    pickupLocation: "",
    date: new Date(),
  });
  const dateformatted = moment(reqData?.date).format("YYYY-MM-DD");
  const handleChange = (e) => {
    const { id, value } = e.target;
    setReqData((prev) => ({ ...prev, [id]: value }));
  };
  const handleChangeDate = (e) => {
    setReqData((prev) => ({ ...prev, date: e.target.value }));
  };
  console.log("reqData", reqData);
  const {
    dropData: ddlLocationProfession,
    loading: loadingddlLocationProfession,
    errorProfession,
  } = useGetDropDownData("ddlProfession");
  const {
    dropData: ddlLocation,
    loading: loadingddlLocation,
    error: errordlLocation,
  } = useGetDropDownData("ddlLocation");
  const {
    dropData: ddlTimeSlot,
    loading: loadingddlTimeSlot,
    error: errorddlTimeSlot,
  } = useGetDropDownData("ddlTimeSlot", dateformatted);
  const teamOptions = [
    { Id: "", Name: "--Select Team--" },
    { Id: "winnder", Name: "Team Winner" },
    { Id: "champion", Name: "Team Champion" },
    { Id: "audacious", Name: "Team Audacious" },
    { Id: "other", Name: "Other" },
  ];
  const groupedOptions = ddlLocation.reduce((acc, curr) => {
    const group = acc.find((group) => group.label === curr.ParentName);
    if (group) {
      group.options.push({ value: curr.Id, label: curr.Name });
    } else {
      acc.push({
        label: curr.ParentName,
        options: [{ value: curr.Id, label: curr.Name }],
      });
    }
    return acc;
  }, []);
  // console.log(JSON.stringify(groupedOptions))
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const handleCreateRequestSite = () => {
    if (createReqSitevalidation(reqData)) {
      if (!reqData?.date) {
        toast.error("Date is required");
        return;
      }
      const data = {
        VisitorName: reqData?.visitorName,
        Profession: reqData?.profession,
        MobileNo: reqData?.visitorContactNumber,
        EmailId: reqData?.visitorEmail,
        SitVisitDate: dateformatted,
        TimeSlotId: reqData?.timeSlots,
        NoofPerson: reqData?.noOfPersions,
        PickupLocation: reqData?.pickupLocation,
        Fk_ProjectId: reqData?.location,
        agm: reqData?.nameOfAgm,
        Team: reqData?.yourTeam,
        AutoID: loggedInUser.AutoID,
        LoginToken: loggedInUser.LoginToken,
        AppVersion: loggedInUser.AppVersion,
        DeviceType: "Web",
        Fk_OfficeId: "1",
      };
      sendApiRequest("POST", "/SiteVisitRequest", data, {
        showToast: true,
        onSuccess: (res) => {
          console.log(res);
          setReqData({
            date: null,
            location: "",
            nameOfAgm: "",
            noOfPersions: "",
            pickupLocation: "",
            profession: "",
            timeSlots: "",
            visitorContactNumber: "",
            visitorEmail: "",
            visitorName: "",
            yourTeam: "",
          });
          setIsRequest(false);
          getData()
        },
      });
    }
  };
  const handleKeyDown = (e) => {
    if (
      !/[0-9]/.test(e.key) &&
      e.key !== "Backspace" &&
      e.key !== "Delete" &&
      e.key !== "ArrowLeft" &&
      e.key !== "ArrowRight"
    ) {
      e.preventDefault(); // block non-numeric keys
    }
  };
  console.log("ddlTimeSlot", ddlTimeSlot);
  return (
    <>
      <div className="row g-3">
        {/* Visitor Name */}
        <div className="col-12 ">
          <InputBox
            id="visitorName"
            type="text"
            placeholder="Visitor Name"
            onChange={handleChange}
            value={reqData?.visitorName}
            label="Visitor Name"
            required={true}
          />
        </div>

        {/* Profession */}
        <div className="col-12 ">
          <SelectBox
            id="profession"
            label="Profession"
            options={ddlLocationProfession}
            value={reqData?.profession}
            onChange={handleChange}
            required={true}
          />
        </div>

        {/* Contact Number */}
        <div className="col-12">
          <InputBox
            id="visitorContactNumber"
            type="number"
            maxLength={10}
            onChange={handleChange}
            value={reqData?.visitorContactNumber}
            placeholder="Visitor Contact Number"
            label="Visitor Contact No."
            onKeyDown={handleKeyDown}
            required={true}
          />
        </div>

        {/* Email */}
        <div className="col-12 ">
          <InputBox
            id="visitorEmail"
            type="email"
            onChange={handleChange}
            value={reqData?.visitorEmail}
            placeholder="Visitor Email"
            label="Visitor Email"
            required={true}
          />
        </div>

        {/* Team */}
        <div className="col-12">
          <SelectBox
            id="yourTeam"
            label="Your Team"
            options={teamOptions}
            value={reqData?.yourTeam}
            onChange={handleChange}
            required={true}
          />
        </div>

        {/* AGM */}
        <div className="col-12">
          <InputBox
            id="nameOfAgm"
            type="text"
            onChange={handleChange}
            value={reqData?.nameOfAgm}
            placeholder="Name of AGM"
            label="Name of AGM"
            required={true}
          />
        </div>

        {/* Location */}
        <div className="col-12 col-md-6">
          <div className="form-floating">
            <select
              className="form-select"
              id="location"
              value={reqData?.location}
              onChange={handleChange}
              required
            >
              <option value="">Select Location</option>
              {groupedOptions.map((group, idx) => (
                <optgroup key={idx} label={group.label}>
                  {group.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <label htmlFor="location">
              Location <span className="text-danger">*</span>
            </label>
          </div>
        </div>

        {/* Date */}
        <div className="col-12  overflow-visible col-md-6">
          <DateInput
            label="Date"
            id="date"
            required={true}
            value={reqData?.date}
            onChange={handleChangeDate}
            min={new Date()}
            max={new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)}
          />
        </div>

        {/* Time Slot */}
        <div className="col-12 col-md-6">
          <SelectBox
            id="timeSlots"
            label="Time Slot"
            options={ddlTimeSlot}
            value={reqData?.timeSlots}
            onChange={handleChange}
            required={true}
          />
        </div>

        {/* Number of Persons */}
        <div className="col-12 col-md-6">
          <InputBox
            id="noOfPersions"
            type="number"
            placeholder="Number of persons"
            label="Number Of Persons"
            onChange={handleChange}
            value={reqData?.noOfPersions}
            required={true}
          />
        </div>

        {/* Pickup Location */}
        <div className="col-12 col-md-12">
          <InputBox
            id="pickupLocation"
            type="text"
            onChange={handleChange}
            value={reqData?.pickupLocation}
            placeholder="Pickup Location"
            label="Pickup Location"
            required={true}
          />
        </div>

        {/* Submit */}
        <div className="col-12 d-flex justify-content-center">
          <Buttonbox
            removeIcon={true}
            text="Create Request"
            handleClick={handleCreateRequestSite}
          />
        </div>
      </div>
    </>
  );
};

export default RequestSiteVisitSlider;
