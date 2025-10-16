import React, { useEffect, useState } from "react";
// import useApiRequest from "../../../../Hooks/apiReq";
import { toast } from "react-toastify";
import IDetails from "../IDetails";
// import DatePicker1 from "../../../../ExternalLib/DatePicker1";
import Loader from "../../../../../../CommonComponets/Loader";
import useApiRequest from "../../../../../../Hooks/apiReq";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";
import DateFilterBar from "../../../../../../CommonComponets/DateFilterBar/DateFilterBar";
import moment from "moment";
import { GoInfo } from "react-icons/go";
import TitleSection from "../../../../../../Shared/TitleSection/TitleSection";
const MAX_DEPTH = 30;
const RecursiveBusinessOrg = () => {
  const [lastFiltered, setLastFiltered] = useState({});
  const {
    error,
    loading,
    response,
    sendApiRequest: sendSponsorRequest,
  } = useApiRequest();
  const {
    loading: childLoading,
    response: childResponse,
    sendApiRequest: sendChildRequest,
  } = useApiRequest();
  const {
    error: Ierror,
    loading: iDetailsLoading,
    response: iDetailsResponse,
    sendApiRequest: sendIDetailsRequest,
  } = useApiRequest();
  const [expandedSponsors, setExpandedSponsors] = useState({});
  const [istrue, setIsTrue] = useState(false);
  const now = new Date();
  const [FromDate, setFromDate] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [ToDate, setToDate] = useState(new Date());
  const formatdate = (values) => {
    const day = String(values.getDate()).padStart(2, "0"); // Get day and pad to 2 digits
    const month = String(values.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = values.getFullYear();
    return `${day}-${month}-${year}`;
  };
  // console.log("tables", response);
  useEffect(() => {
    // if (FromDate && ToDate) {
    fetchSponsorData(FromDate, ToDate);
    // }
  }, []);
  const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const fetchSponsorData = (from, to) => {
    const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : "";
    const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : "";
    setFromDate(formattedFromDate)
    setToDate(formattedToDate)
    if (JSON.stringify(lastFiltered) == JSON.stringify({ from, to })) {
      toast.info("No changes in date", { toastId: "nochanges" })
      return
    }
    sendSponsorRequest(
      "POST",
      "/GetSponsorBusinessDetailWithSelf",
      {
        AutoId: loggedUser?.AutoID,
        AssoCode: loggedUser?.AssociateCode,
        FromDate: formattedFromDate,
        ToDate: formattedToDate,
        DeviceType: "Web",
        AppVersion: loggedUser?.AppVersion,
        LoginToken: loggedUser?.LoginToken,
        loggedinAssoPkID: loggedUser?.AutoID,
      },
      "",
      true
    );
    setLastFiltered({
      from,
      to,
    });
  };
  // const handleFromDate = (event) => {
  //   setFromDate(event.value);
  // };
  // const handleToDate = (event) => {
  //   setToDate(event.value);
  // };
  // const handleFilterClick = () => {
  //   if (FromDate && ToDate) {
  //     fetchSponsorData(FromDate,ToDate);
  //   } else {
  //     toast.warning("Please Select Date");
  //   }
  // };
  const toggleChildTable = (associateCode, depth = 1) => {
    if (!loggedUser) return;
    // const formattedFromDate = moment(FromDate).format("DD-MM-YYYY");
    // const formattedToDate = moment(ToDate).format("DD-MM-YYYY");
    setExpandedSponsors((prev) => {
      const existing = prev[associateCode];
      const isVisible = existing?.visible;
      if (existing?.data) {
        return {
          ...prev,
          [associateCode]: {
            ...existing,
            visible: !isVisible,
          },
        };
      } else {
        sendChildRequest(
          "POST",
          "/GetSponsorBusinessDetail",
          {
            AssoCode: associateCode,
            FromDate: FromDate,
            ToDate: ToDate,
            DeviceType: "Web",
            AppVersion: loggedUser?.AppVersion,
            LoginToken: loggedUser?.LoginToken,
            loggedinAssoPkID: loggedUser?.AutoID,
          },
          "",
          true
        );
        return {
          ...prev,
          [associateCode]: {
            visible: true,
            loading: true,
            data: null,
            depth,
          },
        };
      }
    });
  };
  useEffect(() => {
    if (childResponse?.SponsorBusinessDetailResponseList?.length) {
      const parentCode =
        childResponse.SponsorBusinessDetailResponseList[0]?.SponsorCode;
      if (parentCode) {
        setExpandedSponsors((prev) => ({
          ...prev,
          [parentCode]: {
            ...prev[parentCode],
            loading: false,
            data: childResponse.SponsorBusinessDetailResponseList,
          },
        }));
      }
    }
  }, [childResponse]);
  const [prevInfo, setPrevInfo] = useState({})
  const handleIApi = (associateCode) => {
    if (JSON.stringify(prevInfo?.assoCode) == JSON.stringify(associateCode)) {
      return
    }
    setIsTrue(true);
    const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!user) return;
    const { AutoID, LoginToken } = user;
    // const fromdate = FromDate ? formatdate(FromDate) : "";
    // const todate = ToDate ? formatdate(ToDate) : ""; 
    sendIDetailsRequest(
      "POST",
      "/GetSponsorRptPlotPayment",
      {
        AutoId: AutoID,
        AssoCode: associateCode,
        FromDate: FromDate,
        ToDate: ToDate,
        DeviceType: "Web",
        AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))
          ?.AppVersion,
        LoginToken,
      },
      {

      }
    );
    setPrevInfo({ assoCode: associateCode })
  };
  const handleClose = () => {
    setIsTrue(false);
    setPrevInfo({})
  };
  // const fromDate = formatdate(FromDate);
  // const toDate = formatdate(ToDate);
  // console.log("error", Ierror);
  // console.log("IBTN Responce", iDetailsResponse);
  const renderRecursiveTable = (data, notclick, depth = 1) => {
    return (
      <div style={{ margin: `${depth}px` }}>
        <table
          className={`${depth == 1 && "table"} ${depth > 1 && "table" + depth
            } table responsive-text  table-responsive w-100 table-bordered border-2 `}
        >
          <thead>
            {notclick && (
              <tr className="table-row">
                <th
                  className=" bg-success-subtle text-success p-3 fw-bolder"
                  colSpan="10"
                >
                  Self Business Details
                </th>
              </tr>
            )}
            <tr>
              <th
                style={{ backgroundColor: "#222834", color: "white" }}
                colSpan="3"
                className="text-start"
              >
                Duration Business Details
              </th>
              <th
                style={{ backgroundColor: "#222834", color: "white" }}
                colSpan="5"
                className="text-start ps-3"
              >
                Self/Team Business Details
              </th>
            </tr>
            <tr style={{ backgroundColor: "#eff2f6" }}>
              <th>Associate Name</th>
              {/* <th>Plot Value (Rs.)</th>
              <th>Total Paid (Rs.)</th>
              <th>Total Balance(Rs.)</th> */}
              <th>Received in Duration (Rs.)</th>
              <th>Received in Duration (PV)</th>
              <th>Self Duration (Rs.)</th>
              <th>Self Duration (PV)</th>
              <th>Team Duration (Rs.)</th>
              <th style={{ paddingLeft: "12px" }}>Team Duration (PV)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <React.Fragment key={`${item.AssociateCode}-${depth}-${idx}`}>
                <tr className="table-row">
                  <td style={!notclick ? { padding: "0px", } : { padding: "0px", }} >
                    {item?.TeamReceiptValueInDuration > 0 &&
                      depth < MAX_DEPTH ? (
                      <a
                        className={!notclick ? "associatename" : undefined}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                          !notclick &&
                          toggleChildTable(item.AssociateCode, depth + 1)
                        }
                      >
                        {item.AssociateName} (<span className="text-success">{item.AssociateCode}</span>)
                      </a>
                    ) : (
                      `${item.AssociateName} ${item.AssociateCode}`
                    )}
                  </td>
                  {/* <td style={{padding:"0px"}} style={{ backgroundColor: "#d3d3d3" }}>{convertToINRFormat(item.PlotValue)}</td>
                  <td style={{padding:"0px"}} style={{ backgroundColor: "#d3d3d3" }}>{convertToINRFormat(item.TotalPaid)}</td>
                  <td style={{padding:"0px"}} style={{ backgroundColor: "#d3d3d3" }}>{convertToINRFormat(item.Balance)}</td> */}
                  <td style={{ padding: "0px", backgroundColor: "#aed8f5" }} >
                    {convertToINRFormat(item.TotalReceiptValueInDuration)}
                  </td>
                  <td style={{ padding: "0px", backgroundColor: "#aed8f5" }} >
                    {convertToINRFormat(item.TotalBVValue).replace("₹", "")}
                  </td>
                  <td style={{ padding: "0px" }} className="position-relative overflow-x-visible ">
                    {item.SelfReceiptValueInDuration > 0 && (
                      <i

                        onClick={() => handleIApi(item.AssociateCode)}
                        style={{ marginRight: 5, cursor: "pointer" }}
                      >
                        <GoInfo className={`${istrue &&
                          item.AssociateCode ==
                          iDetailsResponse?.SponsorRptPlotPaymentList?.[0]
                            ?.AssociateCode ? "text-black fw-bolder" : " text-info"}`} size={20} color="red" />
                      </i>
                    )}
                    <span className={`${istrue &&
                      item.AssociateCode ==
                      iDetailsResponse?.SponsorRptPlotPaymentList?.[0]
                        ?.AssociateCode ? "text-black fw-bolder" : ""}`}>   {convertToINRFormat(item.SelfReceiptValueInDuration)}</span>
                    {istrue &&
                      item.AssociateCode ==
                      iDetailsResponse?.SponsorRptPlotPaymentList?.[0]
                        ?.AssociateCode ? (
                      <IDetails
                        handleclose={handleClose}
                        toDate={FromDate}
                        fromDate={ToDate}
                        details={iDetailsResponse}
                        iDetailsLoading={iDetailsLoading}
                      />
                    ) : (
                      ""
                    )}

                  </td>
                  <td style={{ padding: "0px" }}>
                    {convertToINRFormat(item.SelfBVValue).replace("₹", "")}
                  </td>
                  <td style={{ padding: "0px", backgroundColor: "#aed8f5" }} >
                    {convertToINRFormat(item.TeamReceiptValueInDuration)}
                  </td>
                  <td style={{ padding: "0px", backgroundColor: "#aed8f5" }} >
                    {convertToINRFormat(item.TeamBVValue).replace("₹", "")}
                  </td>
                </tr>
                {expandedSponsors[item.AssociateCode]?.visible &&
                  expandedSponsors[item.AssociateCode]?.data && (
                    <tr>
                      <td style={{ padding: "0px" }} className="subtable" colSpan={11}>
                        {renderRecursiveTable(
                          expandedSponsors[item.AssociateCode].data,
                          false,
                          depth + 1
                        )}
                      </td>
                    </tr>
                  )}
              </React.Fragment>
            ))}
            <tr style={{ color: "white" }} className=" table-dark py-2 bg-dark table-row">
              <td style={{ padding: "5px 0" }}>Total</td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce(
                    (sum, it) => sum + Number(it?.TotalReceiptValueInDuration),
                    0
                  )
                )}
              </td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce((sum, it) => sum + Number(it?.TotalBVValue), 0)
                ).replace("₹", "")}
              </td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce(
                    (sum, it) => sum + Number(it?.SelfReceiptValueInDuration),
                    0
                  )
                )}
              </td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce((sum, it) => sum + Number(it?.SelfBVValue), 0)
                ).replace("₹", "")}
              </td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce(
                    (sum, it) => sum + Number(it?.TeamReceiptValueInDuration),
                    0
                  )
                )}
              </td>
              <td style={{ padding: "5px 0" }}>
                {convertToINRFormat(
                  data?.reduce((sum, it) => sum + Number(it?.TeamBVValue), 0)
                ).replace("₹", "")}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  return (
    <>
      <main className="content">
        <div className="my-3">
          <TitleSection text="Sponsor Bussiness Detail" />
        </div>
        <div className="card">
          <div className="card-body">
            <div className=" col-12 col-lg-6">
              <DateFilterBar onGo={fetchSponsorData} />
            </div>
            <div className="table-responsive">
              {response?.SponsorBusinessDetailResponseListSelf?.length > 0 ? (
                <>
                  {/* <p style={{ backgroundColor: "#5CB85C", paddingLeft: "10px", color: "white", marginBottom: "0px", width: "99.5%", marginLeft: "5px", textAlign: "left" }}>Self Business Details</p> */}
                  {renderRecursiveTable(
                    response.SponsorBusinessDetailResponseListSelf,
                    true
                  )}
                </>
              ) : (
                !loading && (
                  <p className="text-center text-danger">No Record Found :)</p>
                )
              )}
            </div>
            <div className="table-responsive pb-5">
              {response?.SponsorBusinessDetailResponseList?.length > 0 ? (
                <>
                  <p
                    style={{
                      backgroundColor: "#222834",
                      paddingLeft: "10px",
                      color: "white",
                      marginBottom: "0px",
                      width: "99.9%",
                      textAlign: "left",
                    }}
                    className=" bg-warning-subtle text-warning p-2 fw-bolder"
                  >
                    Team Business Details
                  </p>
                  {renderRecursiveTable(
                    response.SponsorBusinessDetailResponseList,
                    false
                  )}
                </>
              ) : (
                !loading &&
                response && (
                  <p className=" text-center text-danger">
                    Team Business Details Not Found:)
                  </p>
                )
              )}
            </div>
          </div>
        </div>
        {(loading || childLoading || iDetailsLoading) && <Loader />}
      </main>
    </>
  );
};
export default RecursiveBusinessOrg;
