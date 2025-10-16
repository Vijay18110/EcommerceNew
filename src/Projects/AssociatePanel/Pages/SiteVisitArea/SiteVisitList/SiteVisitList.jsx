import React, { useEffect, useState } from "react";
import Loader from "../../../../../CommonComponets/Loader";
import useApiRequest from "../../../../../Hooks/apiReq";
import SiteVisitCard from "./SiteVisitCard";
import SelectBox from "../../../../../Shared/SelectBox";
import { APP_VERSION } from "../../../../../Utils/AppVersion";
import { useNavigate } from "react-router-dom";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import SpinnerLoader from "../../../../../CommonComponets/SpinnerLoader";
import { useTransition } from "react";
import Sidebar from "../../../../../CommonComponets/SideBar";
import RequestSiteVisitSlider from "../RequestSiteVisitSlider/RequstSiteVisitSlider";
const statusOptions = [
  { Name: "All", Id: "" },
  { Name: "Waiting for approval", Id: "Waiting for approval" },
  { Name: "Visit Scheduled", Id: "Visit Scheduled" },
  { Name: "Cancelled", Id: "Cancelled" },
  { Name: "Completed", Id: "Completed" },
  { Name: "Expired", Id: "Expired" },
];

const SiteVisitList = () => {
  const [isFiltering, startTransition] = useTransition();

  const navigate = useNavigate();
  const [siteVisitList, setSitevisitlist] = useState([]);
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const getData = () => {
    const userData = {
      AutoID: getLoggedInUser.AutoID,
      LoginToken: getLoggedInUser.LoginToken,
      AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))
        ?.AppVersion,
      DeviceType: "Web",
    };
    sendApiRequest(
      "POST",
      "/SiteVisitRequestList",
      userData,
      {
        onSuccess: (res) => {
          setSitevisitlist(res?.Response?.lstSiteVisitRequest);
        },
      },
      true
    );
  };
  useEffect(() => {
    getData();
  }, []);
  const [setSelectedOption, setSelectedoption] = useState("");
  // console.log(response)
  const handleChange = (e) => {
    startTransition(() => {
      const selectedStatus = e.target.value;
      setSelectedoption(selectedStatus);
      if (selectedStatus === "") {
        setSitevisitlist(response?.lstSiteVisitRequest);
        return;
      }
      const filteredVisits = response?.lstSiteVisitRequest.filter(
        (item, index) =>
          item?.Status.toLowerCase() === selectedStatus.toLowerCase()
      );
      setSitevisitlist(filteredVisits);
    });
  };

  const [isRequest, setIsRequest] = useState(false);
  return (
    <div class="content">
      <div class="mb-9">
        <div class="row g-2 mb-4">
          <div class="col-auto">
            <TitleSection text="My Site Visit(s)" />
          </div>
        </div>
        <ul class="nav nav-links mb-3 mb-lg-2 mx-n3">
          <li class="nav-item">
            <a class="nav-link text-color active" aria-current="page">
              <span>All </span>
              <span class=" fw-semibold">
                {/* {customerData?.length} */}( {siteVisitList?.length})
              </span>
            </a>
          </li>
        </ul>
        <div class="mb-4">
          <div class="row   g-3">
            <div class="col-lg-3 col-6">
              <SelectBox
                id="solutation"
                label="Filter"
                options={statusOptions}
                value={setSelectedOption}
                onChange={handleChange}
              />
            </div>
            <div class="col-lg-9 col-6 text-end">
              <Buttonbox
                text={"Add Visit"}
                handleClick={() => setIsRequest(!isRequest)}
              />
            </div>
          </div>
        </div>
        {isRequest && (
          <Sidebar heading="Create Request For Site Visit" setIsFilter={() => setIsRequest(false)} >
            <RequestSiteVisitSlider getData={getData} setIsRequest={setIsRequest} />
          </Sidebar>
        )}


        {isFiltering && <SpinnerLoader />}
        <div className="row  ">
          {siteVisitList?.length > 0
            ? siteVisitList?.map((item, index) => (
              <SiteVisitCard visit={item} index={index} length={siteVisitList?.length} />
            ))
            : !loading && (
              <p className=" text-danger text-center fs-4">
                No site visits found:)
              </p>
            )}
        </div>
      </div>
      {loading && <Loader />}
    </div>
  );
};

export default SiteVisitList;
