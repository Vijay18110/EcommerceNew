


import React, { useState, useEffect, useMemo } from "react";
import { FaAward } from "react-icons/fa";
import { FaRankingStar, FaScaleUnbalanced } from "react-icons/fa6";
import { HiPlus } from "react-icons/hi";
import { IoInformationCircle } from "react-icons/io5";
import WorkingFounderDetail from "./WorkingFounderDetail/WorkingFounderDetail";
import DuplicateFounderDetail from "./DuplicateFounderDetail/DuplicateFounderDetail";
import PromotionFounderDetail from "./PromotionFounderDetails/PromotionFounderDetail";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import SelectBox from "../../../../../Shared/SelectBox";
import FounderCard from "./FounderCard";
import useApiRequest from "../../../../../Hooks/apiReq";
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import MyAnnualIncentive from "../MyAnnualIncentive/MyAnnualIncentive";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import Loader from "../../../../../CommonComponets/Loader";
import { toast } from "react-toastify";

const MyFounderClub = () => {
  const [ddlInsentiveId, setddlInsentiveYear] = useState("");
  const [value, setValue] = useState(0);
  const [founderPointStatus, setFounderPointStatus] = useState({});
  const [previousFilter, setPreviousFilter] = useState("");
  const { dropData: ddlInsentiveYear, loading: loadingddlIncentiveYear } =
    useGetDropDownData("ddlFYear");
  const { response, error, loading, sendApiRequest } = useApiRequest();
  const getFouderDetails = () => {

    const loggedInUser =
      JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
    const payload = {
      AutoId: loggedInUser.AutoID,
      intPkFinancialYearID: ddlInsentiveId || "1",
      LoginToken: loggedInUser.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    };
    sendApiRequest("POST", "/GetFounderClubStatus", payload, {
      onSuccess: (res) => {
        setFounderPointStatus(res?.Response || {});
        setPreviousFilter(ddlInsentiveId);
      },
    });
  };




  // If you want to call it every time ddlInsentiveId changes, uncomment below
  // useEffect(() => {
  //   getFouderDetails();
  // }, []);

  const getAnnualStatus = () => {
    if (previousFilter === ddlInsentiveId) {
      toast.info("You have already applied this filter.", {
        toastId: "duplicate-filter"
      });
      return; // Prevent API call if the filter hasn't changed
    }
    getFouderDetails()
  };

  // Transform response
  function transformFounderClubData(apiResponse) {
    if (!apiResponse) return { details: [], duplicateFP: [], workingFP: [] };
    const response = apiResponse;

    const founderClubDetails = (response.FounderClubDetailsData || []).map(
      (item) => ({
        associateId: item.AssociateId,
        boostPointToLowestQualified: Number(item.BoostPointToLowestQualified),
        extraPointsFromUnqualifiedLegs: Number(item.ExtraPointsFromUnqualifiedLegs),
        forMonth: item.ForMonth,
        monthLabel: item.strForMonth,
        initialPromotionPoints: Number(item.InitialPromotionPointsint),
        qualifiedLegCount: Number(item.QualifiedLegCount),
        totalPromotionPoints: Number(item.TotalPromotionPoints),
        legDetails: item.LegDetailJson ? JSON.parse(item.LegDetailJson) : [],
        selfCappedBusiness: item.SelfCappedBusinessJson
          ? JSON.parse(item.SelfCappedBusinessJson)
          : [],
      })
    );

    const founderClubDuplicateFP = (response?.FounderClubDuplicateFPData || []).map(
      (item) => ({
        associateCode: item.AssociateCode,
        fullName: item.FullName,
        duplicateFP: Number(item.DuplicateFP),
        resultType: item.ResultType,
        details: item.DetailJson ? JSON.parse(item.DetailJson) : [],
      })
    );

    const founderClubWorkingFP = (response.FounderClubWorkingFPData || []).map(
      (item) => ({
        associateCode: item.AssociateCode,
        fkAssociateID: item.FkAssociateID,
        fullName: item.FullName,
        workingFP: Number(item.WorkingFP),
        resultType: item.ResultType,
        breakdown: item.JSONBreakdown ? JSON.parse(item.JSONBreakdown) : [],
      })
    );
    console.log("founderClubDetails", founderClubDetails)
    return {
      details: founderClubDetails,
      duplicateFP: founderClubDuplicateFP,
      workingFP: founderClubWorkingFP,
    };
  }
  const calculateTotal = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  const { details, duplicateFP, workingFP } = transformFounderClubData(response);
  console.log("workingFP", workingFP)
  const myFP = useMemo(() => {
    // Reset value when data changes
    const MyFounderClub = workingFP[0]?.workingFP + duplicateFP[0]?.duplicateFP + calculateTotal(details, 'totalPromotionPoints');
    return MyFounderClub;
  }, [response]);
  console.log("myFP", details)

  // Cards
  const aiqCards = useMemo(() => {
    if (!response) return [];
    return [
      {
        icon: <FaAward size={20} />,
        bg: "bg-info",
        color: "text-info",
        value: 25,
        label: "Target",
      },
      {
        icon: <FaRankingStar size={20} />,
        bg: "bg-success",
        color: "text-success",
        value: myFP,
        label: "Achieved",
      },
      {
        icon: <FaScaleUnbalanced size={20} />,
        bg: "bg-warning",
        color: "text-warning",
        value: myFP >= 25 ? "Target Achieved" : 25 - Number(myFP),
        label: myFP >= 25 ? "" : "Required more",
      },
      {
        icon: <FaAward size={20} />,
        bg: "bg-info",
        color: "#1ECBE2",
        value: workingFP?.[0].workingFP
        ,
        valid: workingFP?.[0].workingFP
        ,
        total: workingFP?.[0].workingFP
          >= 6 ? 6 : workingFP?.[0].workingFP
        ,
        label: "Working F.P.",
      },
      {
        icon: <FaRankingStar size={20} />,
        bg: "bg-success",
        color: "#5CB85C",
        value: duplicateFP?.[0].
          duplicateFP,
        valid: duplicateFP?.[0].
          duplicateFP >= 6 ? 6 : duplicateFP?.[0].
          duplicateFP,
        total: duplicateFP?.[0].duplicateFP
          >= 6 ? 6 : duplicateFP?.[0].duplicateFP,
        label: "Duplicate F.P.",
      },
      {
        icon: <FaScaleUnbalanced size={20} />,
        bg: "bg-warning",
        color: "#FDA700",
        value: calculateTotal(details, 'totalPromotionPoints')
        ,
        valid: calculateTotal(details, 'totalPromotionPoints')
        ,
        total: calculateTotal(details, 'totalPromotionPoints')
        ,
        label: "Promotion F.P.",
      },
    ];
  }, [response])
  return (
    <div className="content">
      <div className="row g-2 mb-4">
        <div className="col-auto">
          <TitleSection text="My Founder Club" />
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          {/* Year Selector */}
          <div className="row mb-4">
            <div className="col-6">
              <SelectBox
                placeholder="Ex: 01-04-2025 To 31-03-2026"
                label="Select Financial Year"
                options={ddlInsentiveYear}
                value={ddlInsentiveId}
                isLoading={loadingddlIncentiveYear}
                onChange={(e) => setddlInsentiveYear(e.target.value)}
              />
            </div>
            <div className="col-2">
              <Buttonbox
                className="px-4 py-3"
                removeIcon={true}
                handleClick={getAnnualStatus}
                text="Get Status"
              />
            </div>
          </div>
          {/* Accordion: Annual Incentive */}
          <div
            className="card-header text-center"
            style={{ background: "#dbdbdb", color: "#000" }}
          >
            {/* <h4 className="mb-0 pb-0">Founder Club Qualification</h4> */}
            <TitleSection text="Founder Point Status" />

          </div>

          <div className="card-body p-0">

            {response ? <div
              style={{ border: "1px dashed lightgray" }}
              className="accordion accordion-solid-success py-0 mt-0 bg-light-subtle"
              id="accdrAIQ2"
            >
              <div className="accordion-item border-0">
                <div
                  className="  "
                >
                  <div className="accordion-body">
                    <div className="row m-lg-2">
                      {aiqCards.slice(0, 3).map((card, index) => (
                        <FounderCard card={card} key={index} />
                      ))}
                    </div>

                    <div className="row myfounderclubpositoin m-lg-2">
                      {aiqCards.slice(3, 6).map((card, index) => (
                        <div
                          className="col-lg-4 col-sm-12 d-flex m-2 m-lg-0"
                          key={index}
                        >
                          <div
                            style={{ border: `2px dashed ${card.color}` }}
                            className="card flex-fill"
                          >
                            <div className="card-body">
                              <div className="text-center d-sm-flex align-items-center justify-content-between">
                                <span
                                  style={{ height: "40px", width: "40px" }}
                                  className={`avatar d-inline-flex justify-content-center align-items-center text-white avatar-md rounded ${card.bg} mb-3`}
                                >
                                  {card.icon}
                                </span>
                                <div>
                                  <h2
                                    style={{ color: card.color }}
                                    className="mb-1 d-sm-flex justify-content-end"
                                  >
                                    <i onClick={() => setValue(card.label + index)}>
                                      <IoInformationCircle style={{ cursor: "pointer" }} size={20} />
                                    </i>{" "}
                                    {card.value}
                                  </h2>

                                  {value === "Working F.P." + index && (
                                    <WorkingFounderDetail workingFP={
                                      workingFP} details={workingFP?.[0]?.breakdown} setValue={setValue} />
                                  )}
                                  {value === "Duplicate F.P." + index && (
                                    <DuplicateFounderDetail
                                      details={duplicateFP}
                                      setValue={setValue}
                                    />
                                  )}
                                  {value === "Promotion F.P." + index && (
                                    <PromotionFounderDetail details={details} setValue={setValue} />
                                  )}

                                  <p className="fs-13 fw-bold text-secondary mt-2">
                                    (<span className="text-success">
                                      Valid : {card.valid}
                                    </span>{" "}
                                    |{" "}
                                    <span className="text-info">
                                      Total : {card.total}
                                    </span>
                                    )&nbsp;{card.label}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div> : previousFilter && !loading ? <div className="text-center text-danger fw-bold pt-2">No data found:)</div> : <div className="text-center text-info fw-bold pt-2">
              Please select financial year and click on get status
            </div>}
          </div>
        </div>
      </div>
      {loading && <Loader />}
    </div>
  );
};

export default MyFounderClub;
