import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import useApiRequest from '../../../../../Hooks/apiReq';
import Loader from '../../../../../CommonComponets/Loader';
import SelectBoxWithSeach from '../../../../../Shared/SelectBoxWithSearch';
import { useGetDropDownDataOFPLOT } from '../../../../../Hooks/PlotDRop';
import InputBox from '../../../../../Shared/InputBox';
import noImg from "../../../../../assets/img/rav-group.png";
import { BiArrowToBottom, BiArrowToTop, BiSolidArrowToBottom, BiSolidArrowToTop } from 'react-icons/bi';
import { convertToINRFormat } from '../../../../../Utils/INRConvert';
import TitleSection from '../../../../../Shared/TitleSection/TitleSection';
import { motion, AnimatePresence, useInView } from "framer-motion";

import { useTransition } from 'react';
import SpinnerLoader from '../../../../../CommonComponets/SpinnerLoader';
import { FcScatterPlot } from 'react-icons/fc';
import { SiPlotly } from 'react-icons/si';
import PreviewImage from '../../../../../ExternalLib/PreviewImage/PreviewImage.jsx';
const BookedPlotList = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        margin: "-50px",   // trigger slightly before
        once: false,       // allow re-trigger on scroll
    });
    const [isOpenBookingId, setIsOpenBookingId] = useState(null);
    const { dropData: ddlProjectData, loading: ddlProjectLoading } =
        useGetDropDownDataOFPLOT("ddlProject");
    const [sitesData, setSitesData] = useState([]);
    const [isFiltering, startTransition] = useTransition()
    const navigate = useNavigate();
    const { error, loading, response, sendApiRequest } = useApiRequest();
    const [isOpen, setIsopen] = useState(false);
    const [plotsData, setPlotsData] = useState([]);
    const [selectedProject, setSelectedProject] = useState("");
    const getMyBookingList = () => {
        const getLoggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
        const data = {
            AssoCode: getLoggedInUser?.AssociateCode,
            ProjectID: getLoggedInUser ? getLoggedInUser.ProjectID : "",
            CustName: getLoggedInUser ? getLoggedInUser.Name : "",
            LoginToken: getLoggedInUser ? getLoggedInUser.LoginToken : "",
            DeviceType: "Web",
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
        };
        if (!loading) sendApiRequest("POST", "/GetBookingPlotList", data, {
            onSuccess: (res) => {
                setPlotsData(res?.Response?.AssoBookedPlotListData)
            }
        });
    }
    useLayoutEffect(() => {
        getMyBookingList();
    }, [])
    const handleSearch = (customerName) => {
        startTransition(() => {
            if (!customerName.trim()) {
                setPlotsData(response?.AssoBookedPlotListData)
                return
            }
            const filteredData = response?.AssoBookedPlotListData?.filter((item) => item?.CustomerName?.toLowerCase().includes(customerName.toLowerCase()))
            setPlotsData(filteredData)
        })
    }
    const handleChange = (e) => {
        startTransition(() => {
            if (e.target.value === "0") {
                setPlotsData(response?.AssoBookedPlotListData)
                setSelectedProject(e.target.value)
                return;
            }
            setSelectedProject(e.target.value)
            const filteredData = response?.AssoBookedPlotListData?.filter((item) => item?.ProjectID === e.target.value)
            setPlotsData(filteredData)
        })
    }
    const showOtherChargeDesc = (changes) => {
        const otherChargeDesc = changes ? JSON.parse(changes) : []
        if (otherChargeDesc.length > 0) {
            return otherChargeDesc.map((item, index) => {
                console.log(otherChargeDesc)
                return <small className='fw-bold fs-10'>{item?.OtherCharges}{index < otherChargeDesc?.length - 1 && ","}</small>;
            }
            )
        }
    }
    const showPaymentList = (paymentDetail) => {
        const paymentList = paymentDetail ? JSON.parse(paymentDetail) : []
        if (paymentList.length > 0) {
            return paymentList.map((item, index) => {
                return <tr>
                    <td className='text-center'>{index + 1}.</td>
                    <td>
                        {new Date(item.dtPaymentDate).toLocaleDateString("en-GB").replace(/\//g, "-")}
                    </td>
                    <td>{convertToINRFormat(item.numPaidAmount)}</td>
                    <td>{item.strType}</td>
                    <td className='ps-2'>{item.strMode}</td>
                    <td className='ps-2'>{item.strDesc}</td>
                </tr>
            }
            )
        }
    }
    console.log("ddlProjectData", ddlProjectData);
    useEffect(() => {
        if (ddlProjectData && plotsData) {
            const filteredData = plotsData
                .map(item => ddlProjectData.find(it => it?.Name === item?.ProjectNm))
                .filter(Boolean)
                .filter((value, index, self) =>
                    index === self.findIndex(v => v.Name === value.Name)
                )
            setSitesData(filteredData)
        }
    }, [response, ddlProjectData])
    console.log(isInView)
    const handleSearchClick = (e) => {
        handleSearch(e.target.value)
        setSelectedProject("0")
    }
    return (
        // <div class="content">
        //     <div className="row gy-3 mb-6 pt-3 justify-content-between">
        //         <div class="col-md-3 col-auto">
        //             <TitleSection text=" Booked Plot List" />
        //         </div>
        //         <div className="col-lg-12">
        //             <div class="mb-4">
        //                 <div class="row g-3">
        //                     <div class="col-sm-6">
        //                         <InputBox
        //                             id=""
        //                             type="search"
        //                             placeholder="Search by Customer Name"
        //                             label="Search by Customer Name..."
        //                             onChange={handleSearchClick}
        //                         />
        //                     </div>
        //                     <div className="col-sm-6">
        //                         <SelectBoxWithSeach
        //                             id="site"
        //                             label="Filter  by Project Name"
        //                             options={[{ Name: "All", Id: "0" }, ...sitesData]}
        //                             value={selectedProject || "0"}
        //                             onChange={handleChange}
        //                         />
        //                     </div>
        //                 </div>
        //             </div>
        //             <div className="row">
        //                 <div className="col-12">
        //                     <div className="card">
        //                         {isFiltering && <SpinnerLoader />}
        //                         <div className="mybookings">
        //                             <div className="container-fluid my-4">
        //                                 <div className="row">
        //                                     {plotsData.length > 0
        //                                         ? plotsData.map((plot, index) => {
        //                                             const totalCost =
        //                                                 parseInt(plot.PlotCost || 0) +
        //                                                 parseInt(plot.PLC || 0) +
        //                                                 parseInt(plot.Development || 0);
        //                                             const netPayable =
        //                                                 totalCost - parseInt(plot.TotaDiscountlAmt || 0);
        //                                             const balance =
        //                                                 netPayable - parseInt(plot.TotalPaidPlotCost || 0);
        //                                             const payments = plot.PaymentList
        //                                                 ? JSON.parse(plot.PaymentList)
        //                                                 : [];
        //                                             return (

        //                                                 <div
        //                                                     className={`${plotsData?.length === 1 ||
        //                                                         ((index + 1 === plotsData?.length) && plotsData?.length % 2)
        //                                                         ? "col-md-12"
        //                                                         : "col-md-6"
        //                                                         }`}
        //                                                 >
        //                                                     <motion.div
        //                                                         key={index}
        //                                                         className="card modern-card shadow-sm border-0 mb-4"
        //                                                         initial={{ opacity: 0, y: 30 }}
        //                                                         animate={{ opacity: 1, y: 0 }}
        //                                                         transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
        //                                                     >
        //                                                         {/* Header */}
        //                                                         <div
        //                                                             style={{ background: "linear-gradient(90deg, #1f2937, #111827)" }}
        //                                                             className="py-2 px-3 card-header bg-gradient bg-black text-white d-flex justify-content-between align-items-center rounded-top"
        //                                                         >
        //                                                             <div>
        //                                                                 <h5 className="mb-0 fw-bold text-white">
        //                                                                     {plot.PlotNo}{" "}
        //                                                                     <span className="fs-9 fw-normal text-light">({plot.ProjectNm})</span>
        //                                                                 </h5>
        //                                                                 <small className="text-light opacity-75">
        //                                                                     Area: {plot.Area} Sqft
        //                                                                 </small>
        //                                                             </div>
        //                                                             <div className="text-end">
        //                                                                 <span className="badge rounded-pill bg-warning text-dark">
        //                                                                     {plot?.BookingOn}
        //                                                                 </span>
        //                                                                 <span className="d-block text-light fw-semibold mt-1">
        //                                                                     {plot?.PlanType}
        //                                                                 </span>
        //                                                             </div>
        //                                                         </div>
        //                                                         {/* Body */}
        //                                                         <div className="card-body row g-3">
        //                                                             {/* Left: Customer & Associate */}
        //                                                             <div className="col-md-6 border-end">
        //                                                                 <h6 className="text-muted fw-bold fs-7">
        //                                                                     <i className="bi bi-person-fill me-1 "></i> Customer
        //                                                                 </h6>
        //                                                                 <div className="d-flex mb-3">
        //                                                                     <PreviewImage />
        //                                                                     <div className="ms-2">
        //                                                                         <p className="mb-0 fw-bold">{plot.CustomerName}</p>
        //                                                                         <Link
        //                                                                             state={{ customerId: plot?.CustomerID }}
        //                                                                             to={`/customers/customer-details`}
        //                                                                             className="small text-primary fw-semibold"
        //                                                                         >
        //                                                                             ({plot.CustomerCode})
        //                                                                         </Link>
        //                                                                     </div>
        //                                                                 </div>

        //                                                                 <h6 className="text-muted fw-bold mt-3 fs-7">
        //                                                                     <i className="bi bi-person-lines-fill me-1"></i> Associate
        //                                                                 </h6>
        //                                                                 <div className="d-flex ">
        //                                                                     <PreviewImage />
        //                                                                     <div className="ms-2">
        //                                                                         <p className="mb-0 fw-bold">{plot.AssoName}</p>
        //                                                                         <small className="text-primary">({plot.AssoCode})</small>
        //                                                                     </div>
        //                                                                 </div>
        //                                                             </div>
        //                                                             {/* Right: Cost */}
        //                                                             <div className="col-md-6">
        //                                                                 <h6 className="text-muted fw-bold mb-2 fs-7">
        //                                                                     <SiPlotly className="me-1" />Cost Detail
        //                                                                 </h6>
        //                                                                 <ul className="list-unstyled small fs-9">
        //                                                                     <li className="d-flex justify-content-between py-1">
        //                                                                         <span>Basic:</span>
        //                                                                         <strong>{convertToINRFormat(plot.PlotCost)}</strong>
        //                                                                     </li>
        //                                                                     <li className="d-flex justify-content-between py-1">
        //                                                                         <span>PLC:</span>
        //                                                                         <strong>{convertToINRFormat(plot.PLC)}</strong>
        //                                                                     </li>
        //                                                                     <li className="d-flex justify-content-between py-1">
        //                                                                         <span>Other Charges:</span>
        //                                                                         <strong>
        //                                                                             {convertToINRFormat(plot.Development)}
        //                                                                             {plot?.OtherCharges && (
        //                                                                                 <span className="text-muted small">
        //                                                                                     ({showOtherChargeDesc(plot?.OtherCharges)})
        //                                                                                 </span>
        //                                                                             )}
        //                                                                         </strong>
        //                                                                     </li>
        //                                                                     <li className="d-flex justify-content-between py-1 border-top fw-bold">
        //                                                                         <span>Total:</span>
        //                                                                         <span>₹{totalCost.toLocaleString()}</span>
        //                                                                     </li>
        //                                                                 </ul>

        //                                                                 {/* Highlighted Rows */}
        //                                                                 <div className="p-2 rounded bg-primary-subtle d-flex justify-content-between fw-bold my-1">
        //                                                                     <span>Net Payable:</span>
        //                                                                     <span className="text-primary">
        //                                                                         {convertToINRFormat(netPayable)}
        //                                                                     </span>
        //                                                                 </div>
        //                                                                 <div className="p-2 rounded bg-success-subtle d-flex justify-content-between fw-bold my-1">
        //                                                                     <span>
        //                                                                         Paid: {convertToINRFormat(plot.TotalPaidPlotCost)}{" "}
        //                                                                         {Number(plot.TotalPaidPlotCost) > 0 &&
        //                                                                             (isOpenBookingId === plot?.BookingID ? (
        //                                                                                 <span
        //                                                                                     style={{ cursor: "pointer" }}
        //                                                                                     onClick={() => setIsOpenBookingId("")}
        //                                                                                     className="badge text-bg-dark ms-1 p-1"
        //                                                                                 >
        //                                                                                     <BiSolidArrowToTop size={16} />
        //                                                                                 </span>
        //                                                                             ) : (
        //                                                                                 <span
        //                                                                                     style={{ cursor: "pointer" }}
        //                                                                                     onClick={() =>
        //                                                                                         setIsOpenBookingId(
        //                                                                                             isOpenBookingId === plot.BookingID
        //                                                                                                 ? null
        //                                                                                                 : plot.BookingID
        //                                                                                         )
        //                                                                                     }
        //                                                                                     className="badge text-bg-dark ms-1 p-1"
        //                                                                                 >
        //                                                                                     <BiSolidArrowToBottom size={16} />
        //                                                                                 </span>
        //                                                                             ))}
        //                                                                     </span>
        //                                                                     <span className="text-success">
        //                                                                         {convertToINRFormat(plot?.TotalPaidPlotCost)}
        //                                                                     </span>
        //                                                                 </div>
        //                                                                 <div className="p-2 rounded bg-warning-subtle d-flex justify-content-between fw-bold my-1">
        //                                                                     <span>Balance:</span>
        //                                                                     <span className="text-danger">{convertToINRFormat(balance)}</span>
        //                                                                 </div>
        //                                                             </div>
        //                                                         </div>

        //                                                         {/* Footer (Payments Table with animation) */}
        //                                                         <AnimatePresence>
        //                                                             {plot.TotalPaidPlotCost > 0 &&
        //                                                                 isOpenBookingId === plot.BookingID && (
        //                                                                     <motion.div
        //                                                                         className="card-footer bg-white border-top"
        //                                                                         initial={{ opacity: 0, height: 0 }}
        //                                                                         animate={{ opacity: 1, height: "auto" }}
        //                                                                         exit={{ opacity: 0, height: 0 }}
        //                                                                         transition={{ duration: 0.4, ease: "easeInOut" }}
        //                                                                         style={{ overflow: "hidden" }}
        //                                                                     >
        //                                                                         {payments.length > 0 ? (
        //                                                                             <div className="mt-2 table-responsive">
        //                                                                                 <table className="table table-sm table-hover align-middle mb-0">
        //                                                                                     <thead className="table-dark">
        //                                                                                         <tr>
        //                                                                                             <th>Sr No.</th>
        //                                                                                             <th>Date</th>
        //                                                                                             <th>Amount</th>
        //                                                                                             <th>Type</th>
        //                                                                                             <th>Mode</th>
        //                                                                                             <th>Description</th>
        //                                                                                         </tr>
        //                                                                                     </thead>
        //                                                                                     <tbody>
        //                                                                                         {payments.map((p, i) => (
        //                                                                                             <tr key={i}>
        //                                                                                                 <td>{i + 1}</td>
        //                                                                                                 <td>
        //                                                                                                     {(() => {
        //                                                                                                         const d = new Date(p.dtPaymentDate);
        //                                                                                                         return `${String(d.getDate()).padStart(
        //                                                                                                             2,
        //                                                                                                             "0"
        //                                                                                                         )}-${String(d.getMonth() + 1).padStart(
        //                                                                                                             2,
        //                                                                                                             "0"
        //                                                                                                         )}-${d.getFullYear()}`;
        //                                                                                                     })()}
        //                                                                                                 </td>
        //                                                                                                 <td className="fw-bold text-success">
        //                                                                                                     ₹{p.numPaidAmount.toLocaleString()}
        //                                                                                                 </td>
        //                                                                                                 <td>
        //                                                                                                     <span className="badge rounded-pill bg-secondary">
        //                                                                                                         {p.strType}
        //                                                                                                     </span>
        //                                                                                                 </td>
        //                                                                                                 <td>
        //                                                                                                     <span className="badge rounded-pill bg-info">
        //                                                                                                         {p.strMode}
        //                                                                                                     </span>
        //                                                                                                 </td>
        //                                                                                                 <td className="small">{p.strDesc}</td>
        //                                                                                             </tr>
        //                                                                                         ))}
        //                                                                                     </tbody>
        //                                                                                 </table>
        //                                                                             </div>
        //                                                                         ) : (
        //                                                                             <p className="text-muted mb-0">No payments recorded yet.</p>
        //                                                                         )}
        //                                                                     </motion.div>
        //                                                                 )}
        //                                                         </AnimatePresence>
        //                                                     </motion.div>
        //                                                 </div>

        //                                             );
        //                                         })
        //                                         : !loading && (
        //                                             <p className="text-center text-danger fs-7">
        //                                                 No Booked plots :)
        //                                             </p>
        //                                         )}
        //                                 </div>
        //                             </div>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        //     {loading && <Loader />}
        // </div>
        <div class="content">
            <div className="row gy-3 mb-6 pt-3 justify-content-between">
                <div class="col-md-3 col-auto">
                    <TitleSection text=" Booked Plot List" />
                </div>
                <div className="col-lg-12">
                    <div class="mb-4">
                        <div class="row g-3">
                            <div class="col-sm-6">
                                <InputBox
                                    id=""
                                    type="search"
                                    placeholder="Search by Customer Name"
                                    label="Search by Customer Name..."
                                    onChange={handleSearchClick}
                                />
                            </div>
                            <div className="col-sm-6">
                                <SelectBoxWithSeach
                                    id="site"
                                    label="Filter  by Project Name"
                                    options={[{ Name: "All", Id: "0" }, ...sitesData]}
                                    value={selectedProject || "0"}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                {isFiltering && <SpinnerLoader />}
                                <div className="mybookings">
                                    <div className="container-fluid my-4">
                                        <div className="row">
                                            {plotsData.length > 0
                                                ? plotsData.map((plot, index) => {
                                                    const totalCost =
                                                        parseInt(plot.PlotCost || 0) +
                                                        parseInt(plot.PLC || 0) +
                                                        parseInt(plot.Development || 0);
                                                    const netPayable =
                                                        totalCost - parseInt(plot.TotaDiscountlAmt || 0);
                                                    const balance =
                                                        netPayable - parseInt(plot.TotalPaidPlotCost || 0);
                                                    const payments = plot.PaymentList
                                                        ? JSON.parse(plot.PaymentList)
                                                        : [];
                                                    return (

                                                        <div
                                                            className={`${plotsData?.length === 1 ||
                                                                ((index + 1 === plotsData?.length) && plotsData?.length % 2)
                                                                ? "col-md-12"
                                                                : "col-md-6"
                                                                }`}
                                                        >
                                                            <motion.div
                                                                key={index}
                                                                className="card modern-card shadow-sm border-0 mb-4"
                                                                initial={{ opacity: 0, y: 30 }}
                                                                animate={{ opacity: 1, y: 0 }}
                                                                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
                                                            >
                                                                {/* Header */}
                                                                <div
                                                                    style={{ background: "linear-gradient(90deg, #1f2937, #111827)" }}
                                                                    className="py-2 px-3 card-header bg-gradient bg-black text-white d-flex justify-content-between align-items-center rounded-top"
                                                                >
                                                                    <div>
                                                                        <h5 className="mb-0 fw-bold text-white">
                                                                            {plot.PlotNo}{" "}
                                                                            <span className="fs-9 fw-normal text-light">({plot.ProjectNm})</span>
                                                                        </h5>
                                                                        <small className="text-light opacity-75">
                                                                            Area: {plot.Area} Sqft
                                                                        </small>
                                                                    </div>
                                                                    <div className="text-end">
                                                                        <span className="badge rounded-pill bg-warning text-dark">
                                                                            {plot?.BookingOn}
                                                                        </span>
                                                                        <span className="d-block text-light fw-semibold mt-1">
                                                                            {plot?.PlanType}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                                {/* Body */}
                                                                <div className="card-body row g-3">
                                                                    {/* Left: Customer & Associate */}
                                                                    <div className="col-md-6 border-end">
                                                                        <h6 className="text-muted text-color fw-bold fs-7">
                                                                            <i className="bi  bi-person-fill me-1 "></i> Customer
                                                                        </h6>
                                                                        <div className="d-flex mb-3">
                                                                            <PreviewImage />
                                                                            <div className="ms-2">
                                                                                <p className="mb-0 fw-bold">{plot.CustomerName}</p>
                                                                                <Link
                                                                                    state={{ customerId: plot?.CustomerID }}
                                                                                    to={`/customers/customer-details`}
                                                                                    className="small text-primary fw-semibold"
                                                                                >
                                                                                    ({plot.CustomerCode})
                                                                                </Link>
                                                                            </div>
                                                                        </div>

                                                                        <h6 className="text-muted text-color fw-bold mt-3 fs-7">
                                                                            <i className="bi bi-person-lines-fill me-1"></i> Associate
                                                                        </h6>
                                                                        <div className="d-flex ">
                                                                            <PreviewImage />
                                                                            <div className="ms-2">
                                                                                <p className="mb-0 fw-bold">{plot.AssoName}</p>
                                                                                <small className="text-primary">({plot.AssoCode})</small>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    {/* Right: Cost */}
                                                                    <div className="col-md-6">
                                                                        <h6 className="text-muted text-color fw-bold mb-2 fs-7">
                                                                            <SiPlotly color='' className="me-1 " />Cost Detail
                                                                        </h6>
                                                                        <ul className="list-unstyled small fs-9">
                                                                            <li className="d-flex justify-content-between py-1">
                                                                                <span>Basic:</span>
                                                                                <strong>{convertToINRFormat(plot.PlotCost)}</strong>
                                                                            </li>
                                                                            <li className="d-flex justify-content-between py-1">
                                                                                <span>PLC:</span>
                                                                                <strong>{convertToINRFormat(plot.PLC)}</strong>
                                                                            </li>
                                                                            <li className="d-flex justify-content-between py-1">
                                                                                <span>Other Charges:</span>
                                                                                <strong>
                                                                                    {convertToINRFormat(plot.Development)}
                                                                                    {plot?.OtherCharges && (
                                                                                        <span className="text-muted small">
                                                                                            ({showOtherChargeDesc(plot?.OtherCharges)})
                                                                                        </span>
                                                                                    )}
                                                                                </strong>
                                                                            </li>
                                                                            <li className="d-flex justify-content-between py-1 border-top fw-bold">
                                                                                <span>Total:</span>
                                                                                <span>₹{totalCost.toLocaleString()}</span>
                                                                            </li>
                                                                        </ul>

                                                                        {/* Highlighted Rows */}
                                                                        <div className="p-2 rounded bg-primary-subtle d-flex justify-content-between fw-bold my-1">
                                                                            <span className='text-primary'>Net Payable:</span>
                                                                            <span className="text-primary ">
                                                                                {convertToINRFormat(netPayable)}
                                                                            </span>
                                                                        </div>
                                                                        <div className="p-2 rounded bg-success-subtle d-flex justify-content-between fw-bold my-1">
                                                                            <span className='text-success'>
                                                                                Paid: {convertToINRFormat(plot.TotalPaidPlotCost)}{" "}
                                                                                {Number(plot.TotalPaidPlotCost) > 0 &&
                                                                                    (isOpenBookingId === plot?.BookingID ? (
                                                                                        <span
                                                                                            style={{ cursor: "pointer" }}
                                                                                            onClick={() => setIsOpenBookingId("")}
                                                                                            className="badge text-bg-dark ms-1 p-1"
                                                                                        >
                                                                                            <BiSolidArrowToTop size={16} />
                                                                                        </span>
                                                                                    ) : (
                                                                                        <span
                                                                                            style={{ cursor: "pointer" }}
                                                                                            onClick={() =>
                                                                                                setIsOpenBookingId(
                                                                                                    isOpenBookingId === plot.BookingID
                                                                                                        ? null
                                                                                                        : plot.BookingID
                                                                                                )
                                                                                            }
                                                                                            className="badge text-bg-dark ms-1 p-1"
                                                                                        >
                                                                                            <BiSolidArrowToBottom size={16} />
                                                                                        </span>
                                                                                    ))}
                                                                            </span>
                                                                            <span className="text-success">
                                                                                {convertToINRFormat(plot?.TotalPaidPlotCost)}
                                                                            </span>
                                                                        </div>
                                                                        <div className="p-2 rounded bg-warning-subtle d-flex justify-content-between fw-bold my-1">
                                                                            <span className='text-danger'>Balance:</span>
                                                                            <span className="text-danger">{convertToINRFormat(balance)}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Footer (Payments Table with animation) */}
                                                                <AnimatePresence>
                                                                    {plot.TotalPaidPlotCost > 0 &&
                                                                        isOpenBookingId === plot.BookingID && (
                                                                            <motion.div
                                                                                className="card-footer bg-white border-top"
                                                                                initial={{ opacity: 0, height: 0 }}
                                                                                animate={{ opacity: 1, height: "auto" }}
                                                                                exit={{ opacity: 0, height: 0 }}
                                                                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                                                                style={{ overflow: "hidden" }}
                                                                            >
                                                                                {payments.length > 0 ? (
                                                                                    <div className="mt-2 table-responsive">
                                                                                        <table className="table table-sm table-hover align-middle mb-0">
                                                                                            <thead className="table-dark">
                                                                                                <tr>
                                                                                                    <th>Sr No.</th>
                                                                                                    <th>Date</th>
                                                                                                    <th>Amount</th>
                                                                                                    <th>Type</th>
                                                                                                    <th>Mode</th>
                                                                                                    <th>Description</th>
                                                                                                </tr>
                                                                                            </thead>
                                                                                            <tbody>
                                                                                                {payments.map((p, i) => (
                                                                                                    <tr key={i}>
                                                                                                        <td>{i + 1}</td>
                                                                                                        <td>
                                                                                                            {(() => {
                                                                                                                const d = new Date(p.dtPaymentDate);
                                                                                                                return `${String(d.getDate()).padStart(
                                                                                                                    2,
                                                                                                                    "0"
                                                                                                                )}-${String(d.getMonth() + 1).padStart(
                                                                                                                    2,
                                                                                                                    "0"
                                                                                                                )}-${d.getFullYear()}`;
                                                                                                            })()}
                                                                                                        </td>
                                                                                                        <td className="fw-bold text-success">
                                                                                                            ₹{p.numPaidAmount.toLocaleString()}
                                                                                                        </td>
                                                                                                        <td>
                                                                                                            <span className="badge rounded-pill bg-secondary">
                                                                                                                {p.strType}
                                                                                                            </span>
                                                                                                        </td>
                                                                                                        <td>
                                                                                                            <span className="badge rounded-pill bg-info">
                                                                                                                {p.strMode}
                                                                                                            </span>
                                                                                                        </td>
                                                                                                        <td className="small">{p.strDesc}</td>
                                                                                                    </tr>
                                                                                                ))}
                                                                                            </tbody>
                                                                                        </table>
                                                                                    </div>
                                                                                ) : (
                                                                                    <p className="text-muted mb-0">No payments recorded yet.</p>
                                                                                )}
                                                                            </motion.div>
                                                                        )}
                                                                </AnimatePresence>
                                                            </motion.div>
                                                        </div>

                                                    );
                                                })
                                                : !loading && (
                                                    <p className="text-center text-danger fs-7">
                                                        No Booked plots :)
                                                    </p>
                                                )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loading && <Loader />}
        </div>
    )
}

export default BookedPlotList
