import React, { useEffect, useState } from 'react'
import TitleSection from '../../../../../Shared/TitleSection/TitleSection'
import useApiRequest from '../../../../../Hooks/apiReq';
import { Link, useNavigate } from 'react-router-dom';
import { convertToINRFormat } from '../../../../../Utils/INRConvert';
import TDSSummary from './TDSSummary/TDSSummary';
import { BsInfo } from 'react-icons/bs';
import { BiInfoCircle } from 'react-icons/bi';
import Loader from '../../../../../CommonComponets/Loader';

const MyTDSReport = () => {
  const navigate = useNavigate();
  const [preFilter, setPreFilter] = useState({});
  const [myAllTDS, setMyAllTDS] = useState([]);
  const [active, setActive] = useState(null);
  const handleClose = () => {
    setActive("")
  }
  const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest()
  // Function to get annual status
  const geGstReport = (from, to) => {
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
      // FromDate: formattedFromDate,
      // ToDate: formattedToDate,
      LoginToken: loggedInUser.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    };
    sendApiRequest(
      "POST",
      "/GetAssoTDSReport",
      { ...data },
      {
        onSuccess: (res) => {
          setMyAllTDS(res?.Response?.


            TDSReportData || []
          );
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
    geGstReport()
  }, [])
  const calculateTotalCommision = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  return (
    <>
      <div className="content">
        <div class="row g-2 mb-4">
          <div class="col-auto">
            <TitleSection text="My TDS Report" />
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
                                //   onClick={() => handleToggleSorting("customer")}
                                //   className={
                                //     sortState === "original"
                                //       ? "sort align-middle pe-3"
                                //       : sortState === "asc"
                                //       ? "sort asc align-middle pe-3"
                                //       : "sort desc align-middle pe-3"
                                //   }
                                scope="col"
                                data-sort="customer"
                                style={{ width: "20%" }}
                              >
                                Sr. No.
                              </th>
                              <th
                                //   onClick={() => handleToggleSorting("mobile")}
                                //   className={
                                //     sortState === "original"
                                //       ? "sort align-middle pe-3"
                                //       : sortState === "asc"
                                //       ? "sort asc align-middle pe-3"
                                //       : "sort desc align-middle pe-3"
                                //   }
                                scope="col"
                                data-sort="email"
                                style={{ width: "20%" }}
                              >
                                Month
                              </th>
                              <th
                                //   className={
                                //     sortState === "original"
                                //       ? "sort align-middle pe-3"
                                //       : sortState === "asc"
                                //       ? "sort asc align-middle pe-3"
                                //       : "sort desc align-middle pe-3"
                                //   }
                                //   onClick={() => handleToggleSorting("email")}
                                scope="col"
                                data-sort="total-orders"
                                style={{ width: "30%" }}
                              >
                                Payable (Deducted) TDS Amount
                              </th>
                              <th
                                class=" align-middle text-center ps-3"
                                scope="col"
                                data-sort="total-spent"
                                style={{ width: "30%" }}
                              >
                                {/* DOB */}
                                Paid TDS Amount
                              </th>
                            </tr>
                          </thead>
                          <tbody class="list" id="customers-table-body">
                            {myAllTDS?.length > 0 ? myAllTDS?.map((item, idx) => (

                              <tr
                                class="hover-actions-trigger btn-reveal-trigger position-static"
                              // key={index}

                              >
                                {console.log(item)}
                                <td class="customer align-middle white-space-nowrap pe-3">
                                  <span>{idx + 1}</span>
                                </td>
                                <td class="email align-middle  white-space-nowrap pe-3">
                                  {item?.ForMonth}
                                </td>
                                <td class="email align-middle white-space-nowrap pe-3">
                                  <span >{convertToINRFormat(item?.Total_TDS_Payable)}

                                    <BiInfoCircle className={`${active === item?.ForMonth ? "text-dark fw-bold" : ""} me-1 mb-1 text-primary`} onClick={() => setActive(item?.ForMonth)} /> {active === item?.ForMonth && <TDSSummary
                                      monthPayouts={item?.MonthlyTransactionsJson ? JSON.parse(item?.MonthlyTransactionsJson) : []}
                                      handleClose={handleClose}
                                      ForMonth={item?.ForMonth}
                                    />}
                                  </span>
                                </td>
                                <td class="city text-center align-middle white-space-nowrap text-body-highlight ps-7">
                                  <span>{convertToINRFormat(item?.Total_TDS_Paid)}</span>
                                </td>
                                {/* {console.log(item?.MonthlyTransactionsJson ? JSON.parse(item?.MonthlyTransactionsJson) : "no data")} */}
                              </tr>))
                              : <tr><td colSpan={4} className="text-center text-danger fw-bold fs-8 p-2">No Data Found:)</td></tr>}

                            {myAllTDS.length > 0 && <tr
                              style={{ color: "white" }}
                              className=" table-dark  bg-dark"
                            >
                              <td colSpan={2} style={{ padding: "10px" }}>
                                Total
                              </td>

                              <td
                                className="text-start pe-3"
                                style={{ padding: "5px 0" }}
                              >
                                {convertToINRFormat(calculateTotalCommision(myAllTDS, "Total_TDS_Payable"))}
                              </td>
                              <td
                                className="text-center "
                                style={{ padding: "5px 0" }}
                              >
                                {convertToINRFormat(calculateTotalCommision(myAllTDS, "Total_TDS_Payable"))}

                              </td>

                            </tr>}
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
      {loading && <Loader />}
    </>
  )
}

export default MyTDSReport