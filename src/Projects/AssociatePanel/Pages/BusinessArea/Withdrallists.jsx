

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useApiRequest from "../../../../Hooks/apiReq";
import DateFilterBar from "../../../../CommonComponets/DateFilterBar/DateFilterBar";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import Loader from "../../../../CommonComponets/Loader";
import SelectBox from "../../../../Shared/SelectBox";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
import moment from "moment";
import TitleSection from "../../../../Shared/TitleSection/TitleSection.jsx";
import Buttonbox from "../../../../Shared/ButtonBox/Buttonbox.jsx";
import WithdralReq from "./WithdralReq.jsx";
import Sidebar from "../../../../CommonComponets/SideBar.jsx";
import useWindowWidth from "../../../../Hooks/useWindow.js";
const statusOptions = [
  { Name: "All", Id: "" },
  { Name: "Pending", Id: "Pending" },
  { Name: "Released", Id: "Released" },
  { Name: "Cancelled", Id: "Cancelled" },
];
const Withdrallists = () => {
  const navigate = useNavigate();
  const [isWithdrawRequest, setIsWithdrawRequest] = useState(false);
  const now = new Date();
  const [initialKycData, setInitialKycData] = useState({});
  const [withdrawallists, setWithdrawalList] = useState([]);
  const [openReqForm, setOpenReqForm] = useState(false);
  const [FromDate, setFromDate] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [ToDate, setToDate] = useState(new Date());
  const {
    response: WRData,
    loading: WRLoader,
    error: error,
    sendApiRequest: WRsendApiRequest,
  } = useApiRequest();
  const getLoaggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const getWithDrawalRequestList = (from, to) => {
    const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : "";
    const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : "";
    if (
      !(
        initialKycData.ToDate !== formattedToDate ||
        initialKycData.FromDate !== formattedFromDate
      )
    ) {
      Swal.fire({
        text: "No changes detected. In Date Range.",
        icon: "info",
        confirmButtonText: "Okay",
      });
      return;
    }
    const data = {
      AutoId: getLoaggedInUser.AutoID,
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
      DeviceType: "Web",
      LoginToken: getLoaggedInUser.LoginToken,
    };

    WRsendApiRequest(
      "POST",
      data,
      {
        onSuccess: (res) => {
          setInitialKycData({
            ToDate: formattedToDate,
            FromDate: formattedFromDate,
          });
          setWithdrawalList(res?.Response?.AssoWithdrawalReqDetailsList);
          console.log(res);
        },
      },
      true
    );
  };
  const [selected, setSelected] = useState("");
  const handleChange = (e) => {
    const selectedStatus = e.target.value;
    setSelected(selectedStatus);
    if (selectedStatus === "") {
      setWithdrawalList(WRData?.AssoWithdrawalReqDetailsList);
      return;
    }
    const filteredData = WRData?.AssoWithdrawalReqDetailsList.filter(
      (item, index) =>
        item?.RequestStatus.toLowerCase() === selectedStatus.toLowerCase()
    );
    setWithdrawalList(filteredData);
  };
  // useEffect(() => {
  //   getWithDrawalRequestList();
  // }, [])
  const handleToggleReq = () => {
    setOpenReqForm((prev) => !prev);
  };
  const width = useWindowWidth()
  return (
    <div className="content">
      <div class="row g-2 mb-4">
        <div class="col-auto">
          <TitleSection text={"Withdrawal Request lists"} />
        </div>
      </div>

      <div className="row my-1">
        <div class="col-lg-2 col-md-6 col-12 mb-1">
          <SelectBox
            id="solutation"
            label="Filter"
            options={statusOptions}
            value={selected}
            onChange={handleChange}
          />
        </div>

        <div className="col-lg-8 dateFilterBar mb-1">
          <DateFilterBar onGo={getWithDrawalRequestList} />
        </div>

        <div class=" col-lg-2  mb-1">
          {/* <Link to=><button type="button" class="btn btn-primary">Add Withdrawal Request</button></Link> */}
          <Buttonbox
            handleClick={() => setIsWithdrawRequest(!isWithdrawRequest)}
            // handleClick={handleToggleReq}
            text={"Add Withdrawal Request"}
          />
        </div>

        {isWithdrawRequest && (
          <Sidebar
            setIsFilter={() => setIsWithdrawRequest(!isWithdrawRequest)}
            heading="Withdrawal Request"
            minWidth={width > 550 ? "550px" : ""}
          >
            <WithdralReq getWithDrawalRequestList={getWithDrawalRequestList} setInitialKycData={setInitialKycData} setIsWithdrawRequest={setIsWithdrawRequest} />
          </Sidebar>
        )}
        <div className="col-12 mt-2 " style={{ background: "var(--cardColor)", }}>
          <div className=" shadow-sm p-0">
            <div className="p-2 border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body px-4 py-3">
                <div className="row g-3 align-items-center">
                  {/* Left Side */}
                  <div className="col-12 col-lg-8 d-flex align-items-start flex-column flex-sm-row">
                    {/* Profile */}
                    <div className="me-0 me-sm-4 mb-3 mb-sm-0 text-center text-sm-start">
                      <PreviewImage
                        imgwithUrl={WRData?.ProfileImage}
                        className="rounded-circle"
                        style={{ width: 60, height: 60, objectFit: "cover" }}
                      />
                    </div>

                    {/* Name + Details */}
                    <div className="flex-grow-1">
                      <div className="h5 fw-bold mb-1 text-dark">
                        {WRData?.AssociateName}
                      </div>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        <span className="badge bg-info text-light">
                          #{WRData?.AssociateCode}
                        </span>
                        <span className="badge bg-warning  border border-warning">
                          <strong>Pending:</strong>{" "}
                          {convertToINRFormat(
                            WRData?.TotalPendingRequestAmount
                          )}
                        </span>

                      </div>
                    </div>
                  </div>

                  {/* Right Side */}
                  <div className="col-12 col-lg-4 text-start text-lg-end">
                    <div className="d-flex flex-column align-items-start align-items-lg-end">
                      <span className="fs-5 fw-bold text-primary mb-2">
                        {convertToINRFormat(WRData?.AvailableBalance)}
                      </span>

                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-success-subtle text-success border border-success">
                          <strong>Cr:</strong>{" "}
                          {convertToINRFormat(WRData?.TotalCredit)}
                        </span>
                        <span className="badge bg-danger-subtle text-danger border border-danger">
                          <strong>Dr:</strong>{" "}
                          {convertToINRFormat(WRData?.TotalDebit)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table  table-borderless  align-middle">
                <thead className="">
                  <tr>
                    <th style={{ width: "7%" }}>Sr. No.</th>
                    <th style={{ width: "18%" }} className="text-center">
                      GST/PAN No.
                    </th>
                    <th style={{ width: "15%" }} className="text-center">
                      Request Status
                    </th>
                    <th style={{ width: "30%" }} className="text-center">
                      Withdrawal Request Details
                    </th>
                    <th style={{ width: "30%" }} className="text-center">
                      Release Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {console.log(withdrawallists)}
                  {withdrawallists && withdrawallists.length > 0 ? (
                    withdrawallists.map((item, idx) => (
                      <tr
                        style={{
                          // background: "var(--cardColor)",
                          boxShadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px`
                        }}
                        key={idx}
                      >
                        <td className="text-center py-2 fw-medium fs-6 ">
                          <span className=" px-2 py-1">{idx + 1}.</span>
                        </td>
                        <td className="py-2 ">
                          <div className="d-flex flex-column gap-1">
                            <div className="d-flex align-items-center bg-secondary-subtle rounded-2 border-start border-3 border-info">
                              <i className="bi bi-tag text-muted me-1 "></i>
                              <div>
                                <small className="text-muted d-block">
                                  GST No.
                                </small>
                                <span className="fw-semibold text-dark small">
                                  {item.GstNo || "N/A"}
                                </span>
                              </div>
                            </div>
                            <div className="d-flex  align-items-center bg-secondary-subtle rounded-2  border-start border-3 border-info">
                              <i className="bi bi-person-badge text-muted me-1 "></i>
                              <div>
                                <small className="text-muted d-block">
                                  PAN No.
                                </small>
                                <span className="fw-semibold text-dark small">
                                  {item.PanNo || "N/A"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="text-center py-2">
                          <span
                            className={`badge  px-3 py-2  fw-semibold shadow-sm ${item.RequestStatus === "PENDING"
                              ? "bg-warning text-dark"
                              : item.RequestStatus === "APPROVED"
                                ? "bg-success text-white"
                                : "bg-danger text-white"
                              }`}
                          >
                            {item.RequestStatus || "N/A"}
                          </span>
                        </td>
                        <td
                          className="py-2 "
                          style={{ maxHeight: "200px", overflowY: "auto" }}
                        >
                          <div className="d-flex flex-column gap-2">
                            <div className="d-flex column-gap-1 ">
                              {/* Withdrawal Amount */}
                              <div className="d-flex w-50 align-items-center bg-primary-subtle rounded-2 m-0 border-start border-3 border-primary">
                                <i className="bi bi-arrow-down-circle  text-primary me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    Withdrawal
                                  </small>
                                  <div className="fw-bold text-primary ">
                                    {convertToINRFormat(item.WithdrawalAmount)}
                                  </div>
                                </div>
                              </div>
                              {/* TDS Amount */}
                              <div className="d-flex w-50 align-items-center bg-danger-subtle rounded-2 m-0 border-start border-3 border-danger">
                                <i className="bi bi-exclamation-triangle  text-warning me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    TDS Amount{" "}
                                  </small>
                                  <div className="fw-bold text-warning ">
                                    {convertToINRFormat(item.TDSAmount)}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="d-flex column-gap-2">
                              {/* GST Amount */}
                              <div className="d-flex w-50 align-items-center bg-success-subtle rounded-2 border-start border-3 border-success">
                                <i className="bi bi-percent  text-success me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    GST ({item?.RCM === "N" ? "BT" : "CT"})
                                  </small>
                                  <div className="fw-bold text-success ">
                                    {convertToINRFormat(item.GSTAmount)}
                                  </div>
                                </div>
                              </div>
                              {/* Net Calculation */}
                              <div className="d-flex w-100 align-items-center bg-secondary-subtle rounded-2  border-start border-3 border-secondary ">
                                <i class="bi bi-calendar3 me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted secondary d-block mb-0">
                                    Release Cycle Date
                                  </small>
                                  <div className="fw-semibold text-dark small">
                                    {item?.ExpectedRelaseCycleDateRange}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="d-flex column-gap-2">
                              {/* Net Bank Transfer Highlight */}
                              <div className="bg-gradient w-50 justify-content-center d-flex align-items-center bg-success text-white rounded  ">
                                <i className="bi bi-bank  me-2 mb-1 "></i>
                                <div className="flex-grow-1">
                                  <small className="d-block text-wrap mb-0">
                                    Net Transfer (W - TDS) + GST
                                  </small>
                                  <div className="fw-bold ">
                                    {convertToINRFormat(item.NetPayable)}
                                  </div>
                                </div>
                              </div>
                              {/* requested date */}
                              <div className="d-flex w-50  align-items-center bg-secondary-subtle rounded-2   border ">
                                <i class="bi me-2 bi-calendar-week"></i>
                                <div>
                                  <small className="text-muted d-block ">
                                    Requested On
                                  </small>
                                  <span className="fw-medium text-secondary small ">
                                    {item.RequestDate || "N/A"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td
                          className="py-2 "
                          style={{ maxHeight: "150px", overflowY: "auto" }}
                        >
                          {item.RequestStatus === "PENDING" ? (
                            <div className="text-center">
                              <i className="bi bi-clock  text-info mb-1 d-block"></i>
                              <div className="fw-semibold text-info small">
                                Pending - Yet to Release
                              </div>
                            </div>
                          ) : item.RequestStatus === "" ? (
                            <div className="text-center text-muted">
                              <i className="bi bi-dash  mb-1 d-block"></i>
                              <span className="small">N/A</span>
                            </div>
                          ) : item.RequestStatus === "APPROVED" ? (
                            <div className="d-flex flex-column gap-2">
                              <div className="d-flex align-items-center bg-success-subtle rounded-2 p-2 border-start border-3 border-success">
                                <i className="bi bi-receipt text-success me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    Tx No
                                  </small>
                                  <span className="fw-semibold small">
                                    {item.TransactionNo || "N/A"}
                                  </span>
                                </div>
                              </div>
                              <div className="d-flex align-items-center bg-light rounded-2 p-2 border-start border-2 border-light">
                                <i className="bi bi-building  text-secondary me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    From
                                  </small>
                                  <span className="fw-semibold small">
                                    {item.CompanyBankName || "N/A"}
                                  </span>
                                </div>
                              </div>
                              <div className="d-flex align-items-center bg-light rounded-2 p-2 border-start border-2 border-light">
                                <i className="bi bi-person-lines-fill  text-secondary me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    To
                                  </small>
                                  <span className="fw-semibold small">
                                    {item.AssociateBankName || "N/A"}
                                  </span>
                                </div>
                              </div>
                              <div className="d-flex align-items-center bg-light rounded-2 p-2 border-start border-2 border-light">
                                <i className="bi bi-calendar-check  text-secondary me-2"></i>
                                <div className="flex-grow-1">
                                  <small className="text-muted d-block mb-0">
                                    Date
                                  </small>
                                  <span className="text-secondary fw-medium small">
                                    {item.ReleaseDate || "N/A"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ) : null}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center   border-0">
                        <div className="bg-light    ">
                          <i className="bi bi-inbox fs-3 text-muted mb-2 d-block"></i>
                          <div className="fs-5 fw-medium text-muted mb-1">
                            No withdrawal requests found.
                          </div>
                          <small className="text-secondary">
                            Check back later for updates :)
                          </small>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
      {/* {openReqForm && <MainPortal handleCloseModal={handleToggleReq}>
        <WithdralReq />
      </MainPortal>} */}
      {WRLoader && <Loader />}
    </div>
  );
};

export default Withdrallists;
