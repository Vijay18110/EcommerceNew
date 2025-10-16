import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useApiRequest from '../../../../Hooks/apiReq';
import DateFilterBar from '../../../../CommonComponets/DateFilterBar/DateFilterBar';
import { convertToINRFormat } from '../../../../Utils/INRConvert';
import Loader from '../../../../CommonComponets/Loader';
import SelectBox from '../../../../Shared/SelectBox';
import PreviewImage from '../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
import moment from 'moment';
import TitleSection from '../../../../Shared/TitleSection/TitleSection.jsx';
import Buttonbox from '../../../../Shared/ButtonBox/Buttonbox.jsx';
const statusOptions = [
  { Name: "All", Id: "" },
  { Name: "Pending", Id: "Pending" },
  { Name: "Released", Id: "Released" },
  { Name: "Cancelled", Id: "Cancelled" },
];
const Withdrallists = () => {
  const navigate = useNavigate()
  const [initialKycData, setInitialKycData] = useState({});
  const [withdrawallists, setWithdrawalList] = useState([])
  const { response: WRData, loading: WRLoader, error: error, sendApiRequest: WRsendApiRequest } = useApiRequest();
  const getLoaggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
  const getWithDrawalRequestList = (from, to) => {
    const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : ""
    const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : ""
    if (!(initialKycData.ToDate !== formattedToDate || initialKycData.FromDate !== formattedFromDate)) {
      Swal.fire({ text: "No changes detected. In Date Range.", icon: "info", confirmButtonText: "Okay" });
      return;
    }
    const data = {
      AutoId: getLoaggedInUser.AutoID,
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
      DeviceType: "Web",
      LoginToken: getLoaggedInUser.LoginToken,
    }
    WRsendApiRequest("POST", "/GetAssociateWithdrawalRequestList", data, {
      onSuccess: (res) => {
        setInitialKycData({ ToDate: formattedToDate, FromDate: formattedFromDate })
        setWithdrawalList(res?.Response?.AssoWithdrawalReqDetailsList)
        console.log(res)
      }
    }, true)
  }
  const [selected, setSelected] = useState("")
  const handleChange = (e) => {
    const selectedStatus = e.target.value;
    setSelected(selectedStatus)
    if (selectedStatus === "") {
      setWithdrawalList(WRData?.AssoWithdrawalReqDetailsList);
      return
    }
    const filteredData = WRData?.AssoWithdrawalReqDetailsList.filter((item, index) => item?.RequestStatus.toLowerCase() === selectedStatus.toLowerCase())
    setWithdrawalList(filteredData);
  }
  console.log("WRData", withdrawallists)
  return (
    <div className='content'>
      <div class="row g-2 mb-4">
        <div class="col-auto">
          <TitleSection text={"Withdrawal Request lists"} />
        </div>
      </div>
      <div className='row my-1'>
        <div class="col-lg-2 col-md-6 col-12">
          <SelectBox
            id="solutation"
            label="Filter"
            options={statusOptions}
            value={selected}
            onChange={handleChange}
          />
        </div>
        <div className='col-lg-8 date' >
          <DateFilterBar onGo={getWithDrawalRequestList} />
        </div>
        <div class=" col-lg-2 mb-1">
          <Buttonbox
            handleClick={() => navigate("/withdrawal_request")}
            text={"Add Withdrawal Request"}
          />
        </div>

        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card  mb-1">
                <div className="card-body">
                  <div id="dvAssoDetail">
                    <div className="row">
                      {/* Left Side */}
                      <div className="col-lg-8 d-flex align-items-center">
                        <div className="me-3">

                          <PreviewImage imgwithUrl={WRData?.ProfileImage} />
                        </div>
                        <div>
                          <div className="fw-bold text-primary">{WRData?.AssociateName}<i className="ms-2  text-info">{WRData?.AssociateCode}</i></div>
                          <div className="mt-1">
                            <span className="">
                              <strong>Pending Amount:</strong> <i className=' text-danger'>{convertToINRFormat(WRData?.TotalPendingRequestAmount)}</i>
                            </span>
                            <span className='me-1'>
                              <strong>Withdrawal Amount:</strong> <i className=' text-success'>{convertToINRFormat(WRData?.TotalWithdrawlAmount)}</i>
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* Right Side */}
                      <div className="col-lg-4 text-end">
                        <div>
                          <span className="d-block mb-1">
                            <i className="fs-5 text-primary">{convertToINRFormat(WRData?.AvailableBalance)}</i>
                          </span>
                          <span className="d-block">
                            <strong>Cr:</strong> <i className="text-success">{convertToINRFormat(WRData?.TotalCredit)}</i>
                          </span>
                          <span className="d-block">
                            <strong>Dr:</strong> <i className="text-danger">{convertToINRFormat(WRData?.TotalDebit)}</i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="table-responsive ">
                  <table className="table table-bordered table-striped align-middle">
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: '7%' }}>Sr. No.</th>
                        <th style={{ width: '18%' }} className="text-center">GST/PAN No.</th>
                        <th style={{ width: '15%' }} className="text-center">Request Status</th>
                        <th style={{ width: '30%' }} className="text-center">Withdrawal Request Details</th>
                        <th style={{ width: '30%' }} className="text-center">Release Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {withdrawallists && withdrawallists?.length > 0 ?
                        withdrawallists.map((item, idx) => (
                          <tr key={idx} className=''>
                            <td className=' text-center fs-7'>{idx + 1}.</td>
                            <td className="">
                              <div><strong>GST No:</strong> <i>{item.GstNo}</i></div>
                              <div><strong>PAN No:</strong> <i>{item.PanNo}</i></div>
                            </td>
                            <td className="text-center">
                              <span className={`${item.RequestStatus === "PENDING" ? "btn btn-subtle-info" : item?.RequestStatus === "APPROVED" ? "btn btn-subtle-success" : "btn btn-subtle-danger"}`}>{item.RequestStatus}</span>
                            </td>
                            <td>
                              <div className='withd-boder'>
                                <strong className='leftlbl'>Withdrawal Amount : </strong>
                                <span className='rightlbl'>{convertToINRFormat(item.WithdrawalAmount)}</span>
                              </div>
                              <div className='withd-boder'>
                                <strong className='leftlbl'>TDS Amount: </strong>
                                <span className='rightlbl'>₹{item.TDSAmount}</span>
                              </div>
                              <div className='withd-boder'>
                                <strong className='leftlbl'>GST ({item?.RCM === "N" ? "Bank Transfer" : "Company Transfer"}):</strong>
                                <span className='rightlbl'>₹{item.GSTAmount}</span>
                              </div>

                              <div className='withd-boder'>
                                <strong className='leftlbl'>(Withdrawal - TDS) + GST:</strong>
                                <span className='rightlbl'>{convertToINRFormat(parseInt(item.WithdrawalAmount) - parseInt(item.TDSAmount) + parseInt(item.GSTAmount))}</span>
                              </div>
                              <div className='withd-boder'>
                                <strong className='leftlbl'>Net Bank Transfer:</strong>
                                <span className='rightlbl'>{convertToINRFormat(item.NetPayable)}</span>
                              </div>

                              <div className='withd-boder'>
                                <strong className='leftlbl'>Request Made On:</strong>
                                <span className='rightlbl'>{item.RequestDate}</span>
                              </div>
                            </td>
                            <td className="text-center">
                              {item?.RequestStatus === "PENDING" ? item?.RequestStatus + "  " + "YET!" : item?.RequestStatus === "" ? item?.RequestStatus : item?.RequestStatus === "APPROVED" &&
                                <>
                                  <div className='withd-boder'>
                                    <strong className='leftlbl'>Transaction No:</strong>
                                    <span className='rightlbl'>{(item.TransactionNo)}</span>
                                  </div>
                                  <div className='withd-boder'>
                                    <strong className='leftlbl'>Transaction from:</strong>
                                    <span className='rightlbl'>{(item.CompanyBankName)}</span>
                                  </div>
                                  <div className='withd-boder'>
                                    <strong className='leftlbl'>Transaction To:</strong>
                                    <span className='rightlbl'>{(item.AssociateBankName)}</span>
                                  </div>
                                  <div className='withd-boder'>
                                    <strong className='leftlbl'>Transaction Date:</strong>
                                    <span className='rightlbl'>{(item.ReleaseDate)}</span>
                                  </div>
                                </>
                              }
                            </td>
                          </tr>
                        )) :
                        <tr>
                          <td colSpan="5" className="text-center text-danger fs-6">No withdrawal requests found:)</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {WRLoader && <Loader />}
    </div>
  );
};

export default Withdrallists;


