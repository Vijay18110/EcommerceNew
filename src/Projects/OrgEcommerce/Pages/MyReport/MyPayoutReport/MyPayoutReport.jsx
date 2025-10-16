import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import useApiRequest from "../../../../../Hooks/apiReq";
import moment from "moment";
import { convertToINRFormat } from "../../../../../Utils/INRConvert";
import MyPayoutsByMonths from "./MyPayoutReportDetail/MyPayoutReportDetail";
import Loader from "../../../../../CommonComponets/Loader";

const MyPayoutReportOrg = () => {
  const [preFilter, setPreFilter] = useState({});
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const navigate = useNavigate();
  const [myAllPayouts, setPayouts] = useState([]);
  const GetAssociatePayout = (from, to) => {
    const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : ""
    const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : ""
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (JSON.stringify(preFilter) === JSON.stringify({ formattedFromDate, formattedToDate })) {
      toast.warn("You have already selected this date range", {
        toastId: "payouts"
      });
      return;
    }
    const data = {
      AutoID: loggedInUser.AutoID,
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      LoginToken: loggedInUser.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    };
    sendApiRequest(
      "POST",
      "/GetMyPayout",
      { ...data },
      {
        onSuccess: (res) => {
          setPayouts(res?.Response?.PayoutList);
          setPreFilter({ formattedFromDate, formattedToDate })
          console.log(res)

        },
        onStatus3: () => {
          navigate("/login");
        },
      }
    );
  };
  useEffect(() => {
    GetAssociatePayout()
  }, [])

  const calculateTotalCommision = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  // const getTotalTeamBusinessCommision = (Arr = []) => {
  //   return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  // }
  // const getTotalBusinessCommision = (Arr = []) => {
  //   return Arr?.reduce((crr, item, arr) => crr + Number(item?.[]), 0)
  // }
  const [active, setActive] = useState(0)
  const handleShowMonthPayoutDetails = (sr) => {
    setActive(sr)
  };
  const handleClose = () => {
    setActive(0)
  }
  return (
    <>
      <div className="content">
        <div class="row g-2 mb-4">
          <div class="col-auto">
            <TitleSection text="My Payout(s)" />
          </div>
        </div>
        <div className="card">
          <div className="card-body p-0 ">
            <div
              class="table-responsive   scrollbar-overlay mx-n1 px-1 simplebar-mouse-entered"
              data-simplebar="init"
            >
              <div class="simplebar-wrapper">
                <div class="simplebar-height-auto-observer-wrapper">
                  <div class="simplebar-height-auto-observer"></div>
                </div>
                <div class="simplebar-mask">
                  <div
                    class="simplebar-offset"
                    style={{ right: "0px", bottom: "0px" }}
                  >
                    <div
                      class="simplebar-content-wrapper "
                      tabindex="0"
                      role="region"
                      aria-label="scrollable content"
                      style={{ height: "auto", overflowX: "scroll" }}
                    >
                      <div
                        class="simplebar-content"

                      >
                        <table class="table  table-sm fs-9 mb-0">
                          <thead >
                            <tr>
                              <th

                                scope="col"
                                data-sort="customer"
                                style={{ width: "10%" }}
                              >
                                Sr. No.
                              </th>
                              <th

                                scope="col"
                                data-sort="email"
                                style={{ width: "10%" }}
                              >
                                Month
                              </th>
                              <th

                                scope="col"
                                data-sort="total-orders"
                                style={{ width: "10%" }}
                              >
                                Self Business
                              </th>
                              <th
                                class=" align-middle text-center ps-3"
                                scope="col"
                                data-sort="total-spent"
                                style={{ width: "10%" }}
                              >
                                {/* DOB */}
                                Team Business
                              </th>
                              <th
                                class=" align-middle text-center ps-7"
                                scope="col"
                                data-sort="city"
                                style={{ width: "20%" }}
                              >
                                Self Commission (SBC)
                              </th>
                              <th
                                class=" align-middle text-center"
                                scope="col"
                                data-sort="last-seen"
                                style={{ width: "20%" }}
                              >
                                Team Commission (TBC)
                              </th>
                              <th
                                class=" align-middle text-center"
                                scope="col"
                                data-sort="last-seen"
                                style={{ width: "20%" }}
                              >
                                Total Commission
                              </th>
                            </tr>
                          </thead>

                          <tbody class="list" id="customers-table-body">

                            {myAllPayouts?.length > 0 ?
                              myAllPayouts?.map((item, index) => {

                                return (
                                  <>
                                    <tr
                                      class="hover-actions-trigger btn-reveal-trigger position-static"
                                      key={index}
                                    >
                                      <td class="customer align-middle white-space-nowrap pe-3 fw-bold">
                                        {index + 1}.
                                      </td>
                                      <td class="email align-middle  white-space-nowrap fw-bold">
                                        <span style={active == item?.ForMonth ? { cursor: "pointer", color: "black" } : { cursor: "pointer" }} className={` ${active == item?.ForMonth ? " text-dark fw-bolder" : "text-primary"} onHover position-relative`} onClick={(e) => {
                                          e.preventDefault();
                                          handleShowMonthPayoutDetails(item?.ForMonth);
                                        }}>{(item?.ForMonth)}</span>
                                        {active == item?.ForMonth && <MyPayoutsByMonths ForMonth={item?.ForMonth} handleClose={handleClose} monthPayouts={item?.DetailJson ? JSON.parse(item?.DetailJson) : []} />}
                                        {/* <Link state={item?.PayoutNo} to={`/MyPayoutDetail`}></Link> */}
                                      </td>
                                      <td class="email align-middle white-space-nowrap pe-3 ">
                                        <span className=" fw-bold"
                                        >
                                          {
                                            convertToINRFormat(item?.Total_SBBV)
                                          }
                                        </span>
                                        <div><strong>PV:</strong>{convertToINRFormat(parseInt(item?.Total_SBPV)).replace("₹", "")}</div>
                                      </td>
                                      <td class="city align-middle white-space-nowrap text-body-highlight ps-7">
                                        <span className=" fw-bold"
                                        > {convertToINRFormat(item?.Total_TBBV)}</span>
                                        <div><strong>PV:</strong>{convertToINRFormat(parseInt(item?.Total_TBPV)).replace("₹", "")}</div>
                                      </td>
                                      <td class="  white-space-nowrap   text-center">
                                        <span className=" fw-bold"
                                        >   {convertToINRFormat(item?.Total_SBCIncome)}</span>
                                      </td>
                                      <td class="last-order align-middle white-space-nowrap   text-center">
                                        <span className=" fw-bold"
                                        >  {convertToINRFormat(item?.Total_TBCIncome)}</span>
                                      </td>
                                      <td class="last-order align-middle white-space-nowrap   text-center">
                                        <span className=" fw-bold"
                                        >    {convertToINRFormat(item?.Total_Income)}</span>
                                      </td>
                                    </tr>
                                    {myAllPayouts?.length === index + 1 && <tr
                                      style={{ color: "white" }}
                                      className=" table-dark  bg-dark"
                                    >
                                      <td colSpan={4} style={{ padding: "10px" }}>
                                        Total
                                      </td>
                                      <td
                                        className="text-center"
                                        style={{ padding: "5px 0" }}
                                      >
                                        {convertToINRFormat(calculateTotalCommision(myAllPayouts, "Total_SBCIncome"))}
                                      </td>
                                      <td
                                        className="text-center"
                                        style={{ padding: "5px 0" }}
                                      >
                                        {convertToINRFormat(calculateTotalCommision(myAllPayouts, "Total_TBCIncome"))}
                                      </td>
                                      <td
                                        className="text-center"
                                        style={{ padding: "5px 0" }}
                                      >
                                        {convertToINRFormat(calculateTotalCommision(myAllPayouts, "Total_Income"))}
                                      </td>
                                    </tr>}
                                  </>
                                );
                              }) : !loading && <td colSpan={6} className=" text-danger text-center fs-7"> Payouts Not Found:)</td>}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="simplebar-track simplebar-horizontal"
                style={{ visibility: "hidden" }}
              >
                <div
                  class="simplebar-scrollbar"
                  style={{ width: "0px", display: "none" }}
                ></div>
              </div>
              <div
                class="simplebar-track simplebar-vertical"
                style={{ visibility: "hidden" }}
              >
                <div
                  class="simplebar-scrollbar"
                  style={{ height: "0px", display: "none" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <Loader />
      }
    </>
  );
};

export default MyPayoutReportOrg;
