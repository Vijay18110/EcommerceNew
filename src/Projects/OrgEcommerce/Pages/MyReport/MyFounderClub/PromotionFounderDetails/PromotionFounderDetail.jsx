import React, { useState } from "react";
import { FaTimes, FaInfoCircle } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import SelfClappedBussinessDetail from "./SelfClappedBussinessDetail/SelfClappedBussinessDetail";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";

const PromotionFounderDetail = ({ setValue, details }) => {
  const [active, setActive] = useState(null);
  const handleInfoDetail = (code) => {
    setActive(code);
  };
  const [isOpen, setIsOpen] = useState("")
  console.log(details, "promotion details");
  return (
    <div
      style={{
        display: "block",
        position: "absolute",
        top: "35%",
        right: "0%",
        zIndex: "9",
        width: "max-content",
      }}
      className="card promotionfounderdetails"
    >
      <div className="card-body p-2 mb-2 ">
        <div className="card-header p-2 d-flex  justify-content-between ">
          <strong className="busi-detail">
            {" "}
            Promotion Founder Point Details
          </strong>
          <a onClick={() => setValue("")} style={{ cursor: "pointer" }}>
            <i>
              <RxCross2 color="red" size={20} />
            </i>
          </a>
        </div>
        <div className="card-body p-1">
          <div className="accordion mt-0 pb-0" id="PFPaccordion">
            {
              details?.length > 0 && details?.map(({ selfCappedBusiness, monthLabel, totalPromotionPoints, qualifiedLegCount, boostPointToLowestQualified, extraPointsFromUnqualifiedLegs, initialPromotionPoints, legDetails }, index) => (
                <div key={monthLabel}>
                  <div
                    style={{ backgroundColor: "#fffffffa", minWidth: "400px" }}
                    className="accordion-item  mb-1"
                  >
                    <h2 className="accordion-header" id={`heading-${monthLabel}`}>
                      <button
                        className={`accordion-button  ${monthLabel === isOpen ? "" : "collapsed"}`}
                        onClick={() => setIsOpen((pre) => {
                          if (pre === monthLabel) {
                            return ""
                          }
                          return monthLabel
                        })}
                      >
                        <div lassName="text-start "> Promotion Points For: {monthLabel}{" "}</div>
                        <div className="ms-auto text-end"> total Point: {totalPromotionPoints}</div>
                      </button>
                    </h2>
                    {monthLabel === isOpen && <div
                      aria-labelledby={`heading-${isOpen}`}
                      data-bs-parent="#PFPaccordion"
                    >
                      <div className="p-2">
                        <table className="table table-bordered mb-2">
                          <thead className="table-dark fw-medium">
                            <tr>
                              <th>Qualified Legs</th>
                              <th>Initial Points</th>
                              <th>Boost Points</th>
                              <th>Extra Points</th>
                              <th>Total Promotion Points</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              {[qualifiedLegCount, initialPromotionPoints, boostPointToLowestQualified, extraPointsFromUnqualifiedLegs, totalPromotionPoints].map((item, i) => (
                                <td key={i}>{item}</td>
                              ))}
                            </tr>
                          </tbody>
                        </table>
                        <table className="table table-bordered">
                          <thead className="table-dark fw-medium">
                            <tr className="text-start">
                              <th>Team Name</th>
                              <th>Team Code</th>
                              <th>Total PV</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {legDetails?.length > 0 ? legDetails.map((row, i) => (
                              <tr key={i} className={row?.LegType === "Self" ? " bg-success-subtle fw-bold text-start " : " text-start"} >
                                <td className="ps-2">{row?.LegName}</td>
                                <td >{row?.LegCode}</td>
                                <td style={{ position: "relative" }}>
                                  {convertToINRFormat(row?.TotalBusiness)?.replace("₹", "")}{" "}
                                  {selfCappedBusiness?.length > 0 && row?.LegType === "Self" && <FaInfoCircle
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleInfoDetail(row?.LegCode)}
                                    className="ms-1 text-primary"
                                  />}
                                  <div
                                    className="dv-pfp-cappedbiz"
                                    id={`dv-pfp-cappedbiz_${monthLabel}`}
                                  ></div>
                                  {active == row?.LegCode && selfCappedBusiness?.length > 0 && (
                                    <SelfClappedBussinessDetail selfCappedBusiness={selfCappedBusiness}
                                      legCode={row?.LegCode}
                                      monthLabel={monthLabel}
                                      setActive={setActive}
                                    />
                                  )}
                                </td>
                                <td className="ps-2">{row?.Status}</td>
                              </tr>
                            )) : <tr>
                              <td colSpan={4} className="text-center text-danger fw-bold fs-8">No Data Found:)</td>
                            </tr>}
                          </tbody>
                        </table>
                      </div>
                    </div>}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionFounderDetail;
