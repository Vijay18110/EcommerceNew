

// import React, { useCallback, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import useApiRequest from "../../../../Hooks/apiReq";
// import Loader from "../../../../CommonComponets/Loader";
// import SpinnerLoader from "../../../../CommonComponets/SpinnerLoader";
// import InputBox from "../../../../Shared/InputBox";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import { RxCross2 } from "react-icons/rx";
// import { FaCheckCircle } from "react-icons/fa";
// import TitleSection from "../../../../Shared/TitleSection/TitleSection";
// import Buttonbox from "../../../../Shared/ButtonBox/Buttonbox";

// const WithdralReq = () => {
//     const navigate = useNavigate();
//     const [ReqData, setReqData] = useState({
//         WithDrawalAmount: "",
//         TDSAmount: "",
//         PanNo: "",
//         GSTAmount: "",
//         GstNo: "",
//         RCM: "",
//         KycLinked: "",
//         NetPayable: "",
//         Remarks: "",
//         IP: "",
//         CreatedBy: "",
//         ExpectedRelaseCycleDateRange: "",
//     });

//     const getLoaggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//     const { error: wError, loading: wLoading, response: wResponse, sendApiRequest: sendApiWRequest } = useApiRequest();
//     const { loading: gLoading, response: gResponse, sendApiRequest: gSendApiWRequest } = useApiRequest();
//     const { loading: MRLoading, sendApiRequest: MRSendApiWRequest, status } = useApiRequest();

//     const getWithDrawDetails = useCallback(() => {
//         const data = {
//             AutoId: getLoaggedInUser.AutoID,
//             LoginToken: getLoaggedInUser.LoginToken,
//             DeviceType: "Web",
//             AppVersion: getLoaggedInUser?.AppVersion
//         };
//         sendApiWRequest("POST", "/GetAssociateShowWithdrawalDetail", data, "", true);
//     }, []);

//     const getGSTDetails = (d) => {
//         gSendApiWRequest("POST", "/AssociateWithdrawalAmountVerify", d, "", true);
//     };

//     const handleOnChange = (e) => {
//         const { value, id } = e.target;
//         if (id === "WithDrawalAmount") {
//             const TOAST_ID = "amountError";
//             if (value > parseInt(wResponse?.Available)) {
//                 toast.warning("Withdrawal amount should not exceed available balance!", {
//                     toastId: TOAST_ID,
//                     autoClose: 5000,
//                 });
//                 return;
//             }
//         }
//         setReqData((pre) => ({ ...pre, [id]: value }));
//         if (id === "WithDrawalAmount") {
//             getGSTDetails({
//                 AutoId: getLoaggedInUser.AutoID,
//                 LoginToken: getLoaggedInUser.LoginToken,
//                 DeviceType: "Web",
//                 AppVersion: getLoaggedInUser?.AppVersion,
//                 numWithdrawalAmt: value || 0
//             });
//         }
//     };

//     useEffect(() => {
//         getWithDrawDetails();
//     }, []);

//     useEffect(() => {
//         setReqData((pre) => ({
//             ...pre,
//             TDSAmount: gResponse?.TDSAmount || "",
//             PanNo: gResponse?.PanNo || "",
//             GSTAmount: gResponse?.GSTAmount || "",
//             GstNo: gResponse?.GSTNo || "",
//             RCM: gResponse?.IsRCM || "",
//             KycLinked: gResponse?.AdharPanLinked || "",
//             NetPayable: gResponse?.NetPayableAmount || "",
//             CreatedBy: wResponse?.AssociateId || "",
//             ExpectedRelaseCycleDateRange: wResponse?.ExpectedReleaseCycleDateRange || "",
//         }));
//     }, [wResponse, gResponse]);

//     useEffect(() => {
//         if (status === 0) navigate("/Withdrawal-list");
//     }, [status]);

//     const makeReq = () => {
//         if (!ReqData.WithDrawalAmount) {
//             toast.error("Please enter the amount", {
//                 toastId: "w"
//             });
//             return;
//         }
//         if (ReqData.WithDrawalAmount > parseInt(wResponse.Available)) {
//             toast.warning("Insufficient Amount");
//             return;
//         }
//         MRSendApiWRequest("POST", "/SendAssociateWithdrawalRequest", {
//             AutoId: getLoaggedInUser.AutoID,
//             LoginToken: getLoaggedInUser.LoginToken,
//             DeviceType: "Web",
//             AppVersion: getLoaggedInUser?.AppVersion,
//             ...ReqData
//         }, {
//             onSuccess: () => navigate("/Withdrawal-list")
//         });
//     };
//     return (
//         <div className="content">
//             {wResponse && (
//                 <div className=" my-4">
//                     <TitleSection text={"Withdrawal Request"} />
//                     <div className="text-center mb-4">
//                         <h3 className="">From Wallet to Bank</h3>
//                         <p className="text-success fw-bold ">Fast, Secure, Hassle-Free!</p>
//                     </div>
//                     <div className="row g-3 mb-4">
//                         <div className="col-sm-4">
//                             <div className="card shadow-sm border-0 rounded-3 text-center p-3">
//                                 <p className="text-muted mb-1">Total Available</p>
//                                 <span className="badge bg-dark  m-auto fs-8">{convertToINRFormat(wResponse?.TotalAvailable)}</span>
//                             </div>
//                         </div>
//                         <div className="col-sm-4">
//                             <div className="card shadow-sm border-0 rounded-3 text-center p-3">
//                                 <span className="text-muted mb-1">Total Pending</span>
//                                 <span className="badge bg-primary m-auto fs-8">{convertToINRFormat(wResponse?.TotalPending)}</span>
//                             </div>
//                         </div>
//                         <div className="col-sm-4">
//                             <div className="card shadow-sm border-0 rounded-3 text-center p-3">
//                                 <span className="text-muted mb-1">Available to Withdraw</span>
//                                 <span className="badge bg-success m-auto fs-8">{convertToINRFormat(wResponse?.Available)}</span>
//                             </div>
//                         </div>
//                     </div>
//                     {/* Withdrawal Form */}
//                     <div className="card shadow-sm border-0 rounded-3">
//                         <div className="card-body">
//                             <div className="row">
//                                 <div className="col-sm-6">
//                                     <div className="mb-3">
//                                         <InputBox
//                                             id="WithDrawalAmount"
//                                             value={ReqData.WithDrawalAmount}
//                                             onChange={handleOnChange}
//                                             type="number"
//                                             placeholder="Enter withdrawal amount"
//                                             label="Amount to Withdraw"
//                                             required
//                                         />
//                                     </div>
//                                 </div>
//                                 <div className="col-sm-6 mb-5">
//                                     <div className="  form-floating">

//                                         <textarea
//                                             id="Remarks"
//                                             rows="2"
//                                             className="form-control"
//                                             value={ReqData.Remarks}
//                                             onChange={handleOnChange}
//                                             placeholder="Enter any remarks"
//                                         ></textarea>
//                                         <label htmlFor="Remarks" className="form-label fw-bold">Remarks</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="row mb-3">
//                                 <div className="col-md-6 mb-1">
//                                     <div className=" d-flex flex-column">
//                                         <span>Aadhar No.and Pan No.</span>
//                                         <span><small>{wResponse?.AdharNo}</small> <small className=" ms-2">{wResponse?.PanNo
//                                         }</small></span>
//                                     </div>
//                                 </div>
//                                 <div className="col-md-6 mb-1">
//                                     <span className={`${wResponse?.AdharPanLinked === "Y" ? "" : ""}`}><strong className={`${wResponse?.AdharPanLinked === "Y" ? " text-success" : " text-danger"}`}></strong></span>{" "}
//                                     {wResponse?.AdharPanLinked == "Y" ? <><i class="bi bi-check-circle-fill"><FaCheckCircle color={"green"} /> </i>Linked</>
//                                         :
//                                         <><i style={{ color: "red" }} class="bi bi-x-circle"> <RxCross2 /> </i><i style={{ color: "red", fontStyle: "normal" }}>Not Verified</i></>
//                                     }
//                                 </div>
//                                 <div className="col-md-6">
//                                     <p className="mb-1 fw-bold">TDS Amount{""}
//                                     </p>
//                                     <small className="text-info">
//                                         {wResponse?.TDSMsg}</small>
//                                 </div>
//                                 <div className="col-md-6">
//                                     <span className=" text-danger fw-bold">{ReqData.TDSAmount && `${convertToINRFormat(ReqData?.TDSAmount)}`}</span>

//                                 </div>
//                                 <div className="col-md-6">
//                                     <p className="mb-1 fw-bold">GST Amount  {" "}
//                                     </p>
//                                     <small className="text-info">
//                                         If GST No. verified then payable in bank account </small>
//                                 </div>
//                                 <div className="col-md-6">
//                                     {(ReqData.GSTAmount && <span className="text-info">{
//                                         ReqData.GSTAmount && `${convertToINRFormat(ReqData?.GSTAmount)}`}</span>)}
//                                 </div>
//                                 <div className="col-md-6">
//                                     <div>
//                                         <strong>GST No.  ({wResponse.GSTNo})</strong>
//                                     </div>
//                                 </div>
//                                 <div className="col-md-6">
//                                     <p>
//                                         {ReqData?.GstVeryfied === "Y" ? <><i class="bi bi-check-circle-fill"><FaCheckCircle color={"green"} /> </i>Verified</>
//                                             :
//                                             <><i style={{ color: "red" }} class="bi bi-x-circle"> <RxCross2 /> </i><i style={{ color: "red", fontStyle: "normal" }}>Not Verified</i></>
//                                         }
//                                     </p>
//                                 </div>
//                                 <div className="col-md-6">
//                                     <p className="mb-1 fw-bold">Payable Amount In Bank</p>
//                                     <small> (Withdrawal -TDS + GST)  </small>{" "}
//                                 </div>
//                                 <div className="col-md-6">
//                                     <span className="badge fs-7 bg-success fw-bold">{ReqData.NetPayable && `${convertToINRFormat(ReqData?.NetPayable)}`}</span>
//                                 </div>
//                             </div>
//                             <div className="row my-2">
//                                 <div className="col-sm-6"> Withdrawal Request Process Cycle</div>
//                                 <div className="col-sm-6">{wResponse?.ExpectedReleaseCycleDateRange}</div>
//                             </div>
//                             <div className="text-center">
//                                 <Buttonbox removeIcon={true} text={"Make Withdrawal"} handleClick={makeReq} />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//             {(wLoading || MRLoading) && <Loader />}
//         </div>
//     );
// };

// export default WithdralReq;


import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import useApiRequest from "../../../../Hooks/apiReq";
import Loader from "../../../../CommonComponets/Loader";
import InputBox from "../../../../Shared/InputBox";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import { RxCross2 } from "react-icons/rx";
import { FaCheckCircle } from "react-icons/fa";
import Buttonbox from "../../../../Shared/ButtonBox/Buttonbox";
import Swal from "sweetalert2";
const WithdralReq = ({ setIsWithdrawRequest, setInitialKycData, getWithDrawalRequestList }) => {
    const navigate = useNavigate();
    const [ReqData, setReqData] = useState({
        WithDrawalAmount: "",
        TDSAmount: "",
        PanNo: "",
        GSTAmount: "",
        GstNo: "",
        RCM: "",
        KycLinked: "",
        NetPayable: "",
        Remarks: "",
        IP: "",
        CreatedBy: "",
        ExpectedRelaseCycleDateRange: "",
    });

    const getLoaggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const {
        error: wError,
        loading: wLoading,
        response: wResponse,
        sendApiRequest: sendApiWRequest,
    } = useApiRequest();
    const {
        loading: gLoading,
        response: gResponse,
        sendApiRequest: gSendApiWRequest,
    } = useApiRequest();
    const {
        loading: MRLoading,
        sendApiRequest: MRSendApiWRequest,
        status,
    } = useApiRequest();
    const getWithDrawDetails = useCallback(() => {
        const data = {
            AutoId: getLoaggedInUser.AutoID,
            LoginToken: getLoaggedInUser.LoginToken,
            DeviceType: "Web",
            AppVersion: getLoaggedInUser?.AppVersion,
        };
        sendApiWRequest(
            "POST",
            "/GetAssociateShowWithdrawalDetail",
            data,
            "",
            true
        );
    }, []);
    const getGSTDetails = (d) => {
        gSendApiWRequest("POST", "/AssociateWithdrawalAmountVerify", d, "", true);
    };

    const handleOnChange = (e) => {
        const { value, id } = e.target;
        if (id === "WithDrawalAmount") {
            const TOAST_ID = "amountError";
            if (value > parseInt(wResponse?.Available)) {
                toast.warning(
                    "Withdrawal amount should not exceed available balance!",
                    {
                        toastId: TOAST_ID,
                        autoClose: 5000,
                    }
                );
                return;
            }
        }

        setReqData((pre) => ({ ...pre, [id]: value }));
        if (id === "WithDrawalAmount") {
            getGSTDetails({
                AutoId: getLoaggedInUser.AutoID,
                LoginToken: getLoaggedInUser.LoginToken,
                DeviceType: "Web",
                AppVersion: getLoaggedInUser?.AppVersion,
                numWithdrawalAmt: value || 0,
            });
        }
    };

    useEffect(() => {
        getWithDrawDetails();
    }, []);

    useEffect(() => {
        setReqData((pre) => ({
            ...pre,
            TDSAmount: gResponse?.TDSAmount || "",
            PanNo: gResponse?.PanNo || "",
            GSTAmount: gResponse?.GSTAmount || "",
            GstNo: gResponse?.GSTNo || "",
            RCM: gResponse?.IsRCM || "",
            KycLinked: gResponse?.AdharPanLinked || "",
            NetPayable: gResponse?.NetPayableAmount || "",
            CreatedBy: wResponse?.AssociateId || "",
            ExpectedRelaseCycleDateRange:
                wResponse?.ExpectedReleaseCycleDateRange || "",
        }));
    }, [wResponse, gResponse]);


    useEffect(() => {
        if (status === 0) navigate("/Withdrawal-list");
    }, [status]);

    const makeReq = async () => {
        if (!ReqData.WithDrawalAmount) {
            toast.error("Please enter the amount", {
                toastId: "w",
            });
            return;
        }
        if (ReqData.WithDrawalAmount > parseInt(wResponse.Available)) {
            toast.warning("Insufficient Amount");
            return;
        }



        // confirmation before you proceduce


        const result = await Swal.fire({
            title: "Confirm Withdrawal Request?",
            text: "Are you sure you want to proceed with this withdrawal request? Once submitted, it cannot be cancelled.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, proceed",
            cancelButtonText: "No, cancel",
            confirmButtonColor: "green",
            cancelButtonColor: "red"
        });
        if (result.isConfirmed) {
            MRSendApiWRequest(
                "POST",
                "/SendAssociateWithdrawalRequest",
                {
                    AutoId: getLoaggedInUser.AutoID,
                    LoginToken: getLoaggedInUser.LoginToken,
                    DeviceType: "Web",
                    AppVersion: getLoaggedInUser?.AppVersion,
                    ...ReqData,
                },
                {
                    onSuccess: () => {
                        setIsWithdrawRequest(false);
                        setInitialKycData({});
                        getWithDrawalRequestList(new Date(), new Date(new Date().getFullYear(), new Date().getMonth(), 1));
                    },
                }
            );
        }



    };
    return (
        <div className="withdrawal-sidebar-content">
            {wResponse && (
                <div className="p-0">
                    {/* Header */}
                    <div className="text-center mb-4">
                        <h4 className="fw-bold text-color">From Wallet to Bank</h4>
                        <p className="text-success fw-semibold">
                            Fast, Secure, Hassle-Free!
                        </p>
                    </div>

                    {/* Amount Summary Cards */}
                    <div className="row g-2 mb-4">
                        <div className="col-4">
                            <div className="card border-2 border-end border-dark border-start shadow-sm border-0 rounded-3 text-center p-2 h-100">
                                <p className="text-muted mb-1 text-color small">Total Available</p>
                                <span className="badge bg-dark">
                                    {convertToINRFormat(wResponse?.TotalAvailable)}
                                </span>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="card border-2 border-end border-primary border-start shadow-sm border-0 rounded-3 text-center p-2 h-100">
                                <p className="text-muted mb-1 text-color small">Total Pending</p>
                                <span className="badge bg-primary">
                                    {convertToINRFormat(wResponse?.TotalPending)}
                                </span>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="card border-2 border-end border-success border-start shadow-sm border-0 rounded-3 text-center p-2 h-100">
                                <p className="text-muted mb-1 text-color small">Available</p>
                                <span className="badge bg-success">
                                    {convertToINRFormat(wResponse?.Available)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="  border-0 p-0 rounded-3 mb-3">
                        <div className="row g-3">
                            <div className="col-sm-12">
                                <InputBox
                                    id="WithDrawalAmount"
                                    value={ReqData.WithDrawalAmount}
                                    onChange={handleOnChange}
                                    type="number"
                                    placeholder="Enter withdrawal amount"
                                    label="Amount to Withdraw"
                                    required
                                />
                            </div>
                            <div className="col-sm-12">
                                <InputBox
                                    id="Remarks"
                                    value={ReqData.Remarks}
                                    onChange={handleOnChange}
                                    type="text"
                                    placeholder="Enter remarks"
                                    label="Remarks"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Verification Section */}
                    <div className="border rounded-3 p-3 bg-light mb-3">
                        <div className="d-flex justify-content-between">
                            <div>
                                <span className="fw-semibold">Aadhar No. & PAN No.</span>
                                <div>
                                    <small>{wResponse?.AdharNo}</small>{" "}
                                    <small className="ms-2">{wResponse?.PanNo}</small>
                                </div>
                            </div>
                            <div>
                                {wResponse?.AdharPanLinked === "Y" ? (
                                    <span className="text-success fw-bold">
                                        <FaCheckCircle className="me-1" /> Linked
                                    </span>
                                ) : (
                                    <span className="text-danger fw-bold">
                                        <RxCross2 className="me-1" /> Not Verified
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Tax Details */}
                    <div className=" g-3 my-3 border rounded p-3 bg-white shadow-sm">
                        {/* TDS */}
                        <div className="col-12 d-flex justify-content-between align-items-start pb-2 border-bottom">
                            <div>
                                <p className="fw-bold mb-1">TDS Amount</p>
                                <small className="textColor">{wResponse?.TDSMsg}</small>
                            </div>
                            <span className="text-danger fw-bold">
                                {ReqData.TDSAmount && convertToINRFormat(ReqData?.TDSAmount)}
                            </span>
                        </div>

                        {/* GST */}
                        <div className="col-12 d-flex justify-content-between align-items-start py-2 border-bottom">
                            <div>
                                <p className="fw-bold mb-1">GST Amount</p>
                                <small className=" textColor">
                                    If GST No. verified then payable in bank account
                                </small>
                            </div>
                            {ReqData.GSTAmount && (
                                <span className="text-info fw-bold">
                                    {convertToINRFormat(ReqData?.GSTAmount)}
                                </span>
                            )}
                        </div>

                        {/* GST No */}
                        <div className="col-12 d-flex justify-content-between align-items-center py-2 border-bottom">
                            <strong>GST No. ({wResponse.GSTNo})</strong>
                            {ReqData?.GstVeryfied === "Y" ? (
                                <span className="text-success fw-bold d-flex align-items-center">
                                    <FaCheckCircle className="me-1" /> Verified
                                </span>
                            ) : (
                                <span className="text-danger fw-bold d-flex align-items-center">
                                    <RxCross2 className="me-1" /> Not Verified
                                </span>
                            )}
                        </div>

                        {/* Payable Amount */}
                        <div className="col-12 d-flex justify-content-between align-items-start pt-2">
                            <div>
                                <p className="fw-bold mb-1">Payable Amount</p>
                                <small>(Withdrawal - TDS {ReqData?.GstVeryfied === "Y" && " + GST"} )</small>
                            </div>
                            <span style={{ minWidth: "150px" }} className="badge bg-success fs-8 px-3 py-2">
                                {ReqData.NetPayable && convertToINRFormat(ReqData?.NetPayable)}
                            </span>
                        </div>
                    </div>

                    {/* Process Cycle */}
                    <div className="d-flex justify-content-between align-items-center mb-3 border rounded p-3 bg-light">
                        <span className="fw-semibold fs-9">Withdrawal Process Cycle: </span>{" "}
                        <span className="  text-info small ">
                            {wResponse?.ExpectedReleaseCycleDateRange}
                        </span>
                    </div>

                    {/* Submit */}
                    <div className="text-center">
                        <Buttonbox
                            removeIcon={true}
                            text="Make Withdrawal"
                            handleClick={makeReq}
                        />
                    </div>
                </div>
            )}
            {(wLoading || MRLoading) && <Loader />}
        </div>
    );
};

export default WithdralReq;

