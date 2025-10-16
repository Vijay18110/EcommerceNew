import React, { useEffect, useMemo, useState } from "react";
import { FaAward } from "react-icons/fa";
import { FaRankingStar, FaScaleUnbalanced } from "react-icons/fa6";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import SelectBox from "../../../../../Shared/SelectBox";
import { useNavigate } from "react-router-dom";
import useApiRequest from "../../../../../Hooks/apiReq";
import moment from "moment";
import { useGetDropDownData } from "../../../../../Hooks/useSolutation";
import { toast } from "react-toastify";
import Loader from "../../../../../CommonComponets/Loader";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import { convertToINRFormat } from "../../../../../Utils/INRConvert";
import FounderCard from "../MyFounderClub/FounderCard";
import { BsInfo } from "react-icons/bs";
import { BiInfoCircle } from "react-icons/bi";

const MyAnnualIncentiveOrg = ({ fromFounderClub = false, ddlInsentiveId1 = 0, getAnnualStatus1 }) => {
  const [ddlInsentiveId, setddlInsentiveYear] = useState("");
  const {
    dropData: ddlInsentiveYear,
    loading: loadingddlIncentiveYear,
    error: errorIncentiveYear,
  } = useGetDropDownData("ddlFYear");
  // console.log("ddInsentiveYear", ddlInsentiveYear)
  const handleCollapse = () => {
    console.log("Collapse clicked");
  };
  const navigate = useNavigate();
  const [preFilter, setPreFilter] = useState("");
  const [myAllInsentive, setmyAllInsentive] = useState([]);
  const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest()
  // Function to get annual status
  const getAnnualStatus = (from, to) => {
    const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : ""
    const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : ""
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!ddlInsentiveId || ddlInsentiveId === "0") {
      toast.warn("Please select Finacial Year", {
        toastId: "payouts"
      });
      return;
    }
    if (ddlInsentiveId === preFilter) {
      toast.warn("You have already selected this date range", {
        toastId: "payouts"
      });
      return;
    }
    const data = {
      AutoID: loggedInUser.AutoID,
      // FromDate: formattedFromDate,
      // ToDate: formattedToDate,
      intPkFinancialYearID: ddlInsentiveId1 || ddlInsentiveId || "",
      LoginToken: loggedInUser.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    };
    sendApiRequest(
      "POST",
      "/GetAIQualificationDetails",
      { ...data },
      {
        onSuccess: (res) => {
          setmyAllInsentive(res?.Response?.GetAIQDetailsList || []);
          setPreFilter(ddlInsentiveId)
          console.log(res)
        },
        onStatus3: () => {
          navigate("/login");
        },
      }
    );
  };
  const calculateTotalCommision = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  const TotalAchieved =
    useMemo(() => {
      return calculateTotalCommision(myAllInsentive, "MaxValidBusiness")
    }, [myAllInsentive])
  const aiqCards = [
    {
      icon: <FaAward size={20} />,
      bg: "bg-info",
      color: "text-info",
      value: "₹7,50,00,000",
      label: "Target",
    },
    {
      icon: <FaRankingStar size={20} />,
      bg: "bg-success",
      color: "text-success",
      value: convertToINRFormat(TotalAchieved),
      label: "Achieved",
    },
    {
      icon: <FaScaleUnbalanced size={20} />,
      bg: "bg-warning",
      color: "text-warning",
      value: TotalAchieved >= 75000000 ? "Target Achieved" : 75000000 - TotalAchieved > 0 ? convertToINRFormat(75000000 - TotalAchieved) : convertToINRFormat(75000000),
      label: TotalAchieved >= 75000000 ? "" : "Required more",
    },
  ];


  return (
    <>
      <div className={`${fromFounderClub ? "" : "content"} `}>
        {!fromFounderClub && <div class="row g-2 mb-4">
          <div class="col-auto">
            <TitleSection text="My Annual Incentive" />
          </div>
        </div>}
        <div className="card">
          <div className="card-body">
            <div className="head-icons">
              <a
                href="/Team/MyAIQ"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                title="Refresh"
              >
                <i className="ti ti-refresh-dot"></i>
              </a>
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={handleCollapse}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                title="Collapse"
              >
                <i className="ti ti-chevrons-up"></i>
              </button>
            </div>
            {!fromFounderClub && <div className="row    align-items-center mb-4">
              <div className="col-6">
                <SelectBox
                  placeholder="Ex: 01-04-2025 To 31-03-2026"
                  label="Select Finacial Year"
                  options={ddlInsentiveYear}
                  value={ddlInsentiveId}
                  isLoading={loadingddlIncentiveYear}
                  onChange={(e) => setddlInsentiveYear(e.target.value)}
                />
              </div>
              <div className="col-2">
                <Buttonbox className="px-4 py-3" removeIcon={true} handleClick={getAnnualStatus} text="Get Status" />
              </div>
            </div>
            }            <div>
              {!fromFounderClub && <div
                className="card-header text-center text-secondary"
                style={{ background: "#dbdbdb" }}
              >
                <h4>Annual Incentive Qualification</h4>
              </div>}
              <div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="row my-lg-2 ">
                      {aiqCards.map((card, index) => (

                        <FounderCard card={card} key={index} />
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-12 mt-4">
                    <div style={{ scrollbarWidth: "thin" }} className="table-responsive ">
                      <table
                        className="table  "
                        style={{
                          width: "100%",
                          border: "1px dashed #cbcbcb",
                        }}
                      >
                        <thead style={{}}>
                          <tr
                            style={{
                              border: "1px dashed #cbcbcb",
                              background: "#cbcbcb",
                            }}
                          >
                            <th>Associate</th>
                            <th>Rank</th>
                            <th style={{ textAlign: "left" }}>
                              Total Business
                            </th>
                            <th className="pe-2" style={{ textAlign: "left" }}>
                              Valid Business
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {myAllInsentive?.length > 0 ? myAllInsentive.map((row, index) => (
                            <>
                              <tr
                                key={index}
                                className={row.isSelf ? "self" : ""}
                                style={{
                                  border: "1px dashed #cbcbcb",
                                  padding: "10px",
                                }}
                              >
                                <td className="ps-2" >
                                  {row?.AssopciateName} <span className=" badge bg-dark fw-bold">{row?.AssociateCode}</span>
                                </td>
                                <td><span className=" badge bg-dark">{row.Rank}</span></td>
                                <td style={{ textAlign: "left" }}>
                                  {convertToINRFormat(row.TotalBusiness)}
                                </td>
                                <td className="pe-2" style={{ textAlign: "left" }}>
                                  <BiInfoCircle className="text-info fw-bold" /> {convertToINRFormat(row?.MaxValidBusiness)}
                                </td>
                              </tr>
                              {myAllInsentive?.length === index + 1 && <tr className=" bg-dark" >
                                <td className="pe-2 text-white fw-bold" colSpan="2">Total </td>
                                <td className="pe-2 text-white fw-bold" style={{ textAlign: "left" }}>
                                  {convertToINRFormat(calculateTotalCommision(myAllInsentive, "TotalBusiness"))}
                                </td>
                                <td className="pe-2 text-white fw-bold" style={{ textAlign: "left" }}>
                                  {convertToINRFormat(calculateTotalCommision(myAllInsentive, "MaxValidBusiness"))}
                                </td>
                              </tr>}
                            </>
                          )) : !loading && <tr><td colSpan={4} className="text-center text-danger fs-6">{preFilter ? "No Records Found:)" :
                            <span className=" text-info">Please select year to see the Status</span>}</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <Loader />}
    </>
  );
};

export default MyAnnualIncentiveOrg;
