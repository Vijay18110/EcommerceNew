
import React, { useState, useEffect } from 'react';
import { toast } from "react-toastify";
import useApiRequest from '../../../../Hooks/apiReq';
import DatePicker1 from '../../../../ExternalLib/DatePicker/DatePicker';
import { convertToINRFormat } from '../../../../Utils/INRConvert';
import Loader from '../../../../CommonComponets/Loader';
import DateFilterBar from '../../../../CommonComponets/DateFilterBar/DateFilterBar';
import moment from 'moment';
import SpinnerLoader from '../../../../CommonComponets/SpinnerLoader';

const Business = () => {
    const { error, loading, response: res1, sendApiRequest } = useApiRequest();
    const now = new Date();
    const [response, setResponse] = useState({})
    const [FromDate, setFromDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
    const [ToDate, setToDate] = useState(new Date());
    const [previous, setPrevious] = useState({ fromdate: null, todate: null });
    const formatdate = (values) => {
        const day = String(values?.getDate()).padStart(2, "0");
        const month = String(values?.getMonth() + 1).padStart(2, "0");
        const year = values?.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const fetchBusiness = (from, to) => {
        if (JSON.stringify(previous) === JSON.stringify({ fromdate: from, todate: to })) {
            toast.info("There is no change in the date", { toastId: "business" });
            return;
        }
        if (!from || !to) {
            toast.warn("Please select date", { toastId: "business" });
            return
        }
        const formattedFromDate = from ? moment(from).format("DD-MM-YYYY") : ""
        const formattedToDate = to ? moment(to).format("DD-MM-YYYY") : ""
        // console.log(formattedFromDate)
        // console.log(formattedToDate)
        const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
        if (!loggedUser) {
            return
        }
        sendApiRequest(
            "POST",
            "/GetAssociateBusinessDetails",
            {
                AutoId: loggedUser?.AutoID,
                FromDate: formattedFromDate,
                ToDate: formattedToDate,
                DeviceType: "Web",
                AppVersion: loggedUser?.AppVersion,
                LoginToken: loggedUser?.LoginToken,
            },
            {
                onSuccess: (res) => {
                    // console.log(res)
                    setResponse(res?.Response)
                }
            }
        );

        setPrevious({ fromdate: from, todate: to });
    };
    return (
        <div className='col-12 col-xl-6 col-xxl-6' style={{ position: "relative" }}>
            {loading && <SpinnerLoader />}
            <div className='card border h-100 w-100 overflow-hidden'>
                <div className='card-body p-2  ucbd-head'>
                    {/* Header */}
                    <div className='row'>
                        <div className="col-lg-3">
                            <h4 className='mt-2 fs-8'><span className='fas fa-building textColor'></span> Business</h4>
                        </div>
                        <div className="col-lg-9 col-sm-auto">
                            <div className="row g-2">
                                <DateFilterBar onGo={fetchBusiness} />
                            </div>
                        </div>
                    </div>
                    {/* Business Summary */}
                    <div className="ucb-details mt-3">
                        <div className="ucb-current">
                            <div className="ucb-left">
                                <b>{convertToINRFormat(parseInt(response?.AssoTotalBusiness) ?? 0)}</b>
                                <span >Total Business</span>
                            </div>
                            <div className="ucb-right">
                                <b>{response?.AssociateRank || "--"}</b>
                                <span >Current Rank</span>
                            </div>
                        </div>
                        <div className="ucb-duration textColor">Business in Duration</div>
                        <div className="ucb-list">
                            <b className='textColor'>Self Business (S.B.)</b>
                            <span className='textColor'>{convertToINRFormat(parseInt(response?.TotalSelfBusiness) ?? 0)}</span>
                        </div>
                        <div className="ucb-list">
                            <b className='textColor'>Team Business (T.B.)</b>
                            <span className='textColor'>{convertToINRFormat(parseInt(response?.TotalTeamBusiness) ?? 0)}</span>
                        </div>
                        <div className="ucb-list">
                            <b className='textColor'>Total Business</b>
                            <span className='textColor'>{convertToINRFormat(parseInt(response?.TotalBusiness) ?? 0)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Business;






// import React, { useState } from "react";
// import { toast } from "react-toastify";
// import useApiRequest from "../../../../Hooks/apiReq";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import DateFilterBar from "../../../../CommonComponets/DateFilterBar/DateFilterBar";
// import SpinnerLoader from "../../../../CommonComponets/SpinnerLoader";
// import moment from "moment";

// // Recharts
// import {
//     ResponsiveContainer,
//     ComposedChart,
//     Bar,
//     Line,
//     XAxis,
//     YAxis,
//     Tooltip,
//     Legend,
//     CartesianGrid,
// } from "recharts";

// const Business = () => {
//     const { loading, sendApiRequest } = useApiRequest();
//     const now = new Date();
//     const [response, setResponse] = useState({});
//     const [previous, setPrevious] = useState({ fromdate: null, todate: null });

//     const fetchBusiness = (from, to) => {
//         if (JSON.stringify(previous) === JSON.stringify({ fromdate: from, todate: to })) {
//             toast.info("There is no change in the date", { toastId: "business" });
//             return;
//         }
//         if (!from || !to) {
//             toast.warn("Please select date", { toastId: "business" });
//             return;
//         }

//         const formattedFromDate = moment(from).format("DD-MM-YYYY");
//         const formattedToDate = moment(to).format("DD-MM-YYYY");
//         const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//         if (!loggedUser) return;

//         sendApiRequest(
//             "POST",
//             "/GetAssociateBusinessDetails",
//             {
//                 AutoId: loggedUser?.AutoID,
//                 FromDate: formattedFromDate,
//                 ToDate: formattedToDate,
//                 DeviceType: "Web",
//                 AppVersion: loggedUser?.AppVersion,
//                 LoginToken: loggedUser?.LoginToken,
//             },
//             {
//                 onSuccess: (res) => {
//                     setResponse(res?.Response);
//                 },
//             }
//         );

//         setPrevious({ fromdate: from, todate: to });
//     };

//     // Chart data
//     const chartData = [
//         {
//             name: "Business",
//             self: parseInt(response?.TotalSelfBusiness) || 0,
//             team: parseInt(response?.TotalTeamBusiness) || 0,
//             total: parseInt(response?.TotalBusiness) || 0,
//         },
//     ];

//     return (
//         <div className="col-12 col-xl-6 col-xxl-6" style={{ position: "relative" }}>
//             {loading && <SpinnerLoader />}

//             <div className="card border h-100 w-100 overflow-hidden shadow-sm rounded-3">
//                 <div className="card-body p-3 ucbd-head">
//                     {/* Header */}
//                     <div className="d-flex justify-content-between align-items-center mb-3">
//                         <h4 className="m-0 fs-6 fw-bold text-dark me-1">
//                             <i className="fas fa-building "></i> Business
//                         </h4>
//                         <DateFilterBar onGo={fetchBusiness} />
//                     </div>

//                     {/* Business Summary */}
//                     <div className="ucb-details mb-3">
//                         <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
//                             <div>
//                                 <b>{convertToINRFormat(parseInt(response?.AssoTotalBusiness) ?? 0)}</b>
//                                 <div className="small text-muted">Total Business</div>
//                             </div>
//                             <div>
//                                 <b>{response?.AssociateRank || "--"}</b>
//                                 <div className="small text-muted">Current Rank</div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Combo Chart */}
//                     <div style={{ width: "100%", height: 250 }}>
//                         <ResponsiveContainer>
//                             <ComposedChart
//                                 data={chartData}
//                                 margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
//                             >
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="name" />
//                                 <YAxis />
//                                 <Tooltip formatter={(val) => convertToINRFormat(val)} />
//                                 <Legend />

//                                 {/* Bars */}
//                                 <Bar dataKey="self" fill="#36b9cc" name="Self Business" radius={[6, 6, 0, 0]} />
//                                 <Bar dataKey="team" fill="#f6c23e" name="Team Business" radius={[6, 6, 0, 0]} />

//                                 {/* Line */}
//                                 <Line
//                                     type="monotone"
//                                     dataKey="total"
//                                     stroke="#4e73df"
//                                     strokeWidth={3}
//                                     dot={{ r: 5 }}
//                                     name="Total Business"
//                                 />
//                             </ComposedChart>
//                         </ResponsiveContainer>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Business;

// import React, { useState } from "react";
// import { toast } from "react-toastify";
// import useApiRequest from "../../../../Hooks/apiReq";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import DateFilterBar from "../../../../CommonComponets/DateFilterBar/DateFilterBar";
// import SpinnerLoader from "../../../../CommonComponets/SpinnerLoader";
// import moment from "moment";

// // Recharts
// import {
//     ResponsiveContainer,
//     ComposedChart,
//     Bar,
//     Line,
//     XAxis,
//     YAxis,
//     Tooltip,
//     Legend,
//     CartesianGrid,
// } from "recharts";

// const Business = () => {
//     const { loading, sendApiRequest } = useApiRequest();
//     const [response, setResponse] = useState([]);
//     const [previous, setPrevious] = useState({ fromdate: null, todate: null });

//     const fetchBusiness = (from, to) => {
//         if (JSON.stringify(previous) === JSON.stringify({ fromdate: from, todate: to })) {
//             toast.info("There is no change in the date", { toastId: "business" });
//             return;
//         }
//         if (!from || !to) {
//             toast.warn("Please select date", { toastId: "business" });
//             return;
//         }

//         const formattedFromDate = moment(from).format("DD-MM-YYYY");
//         const formattedToDate = moment(to).format("DD-MM-YYYY");
//         const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//         if (!loggedUser) return;

//         sendApiRequest(
//             "POST",
//             "/GetAssociateBusinessDetails",
//             {
//                 AutoId: loggedUser?.AutoID,
//                 FromDate: formattedFromDate,
//                 ToDate: formattedToDate,
//                 DeviceType: "Web",
//                 AppVersion: loggedUser?.AppVersion,
//                 LoginToken: loggedUser?.LoginToken,
//             },
//             {
//                 onSuccess: (res) => {
//                     // Assume API returns an array like [{Date:"01-09-2025", Self:1000, Team:2000, Total:3000}, ...]
//                     setResponse(res?.Response || []);
//                 },
//             }
//         );

//         setPrevious({ fromdate: from, todate: to });
//     };

//     // Chart data mapping
//     const chartData = response?.map((item) => ({
//         name: item.Date || "N/A",
//         self: parseInt(item.SelfBusiness) || 0,
//         team: parseInt(item.TeamBusiness) || 0,
//         total: parseInt(item.TotalBusiness) || 0,
//     }));

//     return (
//         <div className="col-12 col-xl-12" style={{ position: "relative" }}>
//             {loading && <SpinnerLoader />}

//             <div className="card border h-100 w-100 overflow-hidden shadow-sm rounded-3">
//                 <div className="card-body p-3 ucbd-head">
//                     {/* Header */}
//                     <div className="d-flex justify-content-between align-items-center mb-3">
//                         <h4 className="m-0 fs-6 fw-bold text-primary">
//                             <i className="fas fa-building me-2"></i> Business Overview
//                         </h4>
//                         <DateFilterBar onGo={fetchBusiness} />
//                     </div>

//                     {/* Multi-period Chart */}
//                     <div style={{ width: "100%", height: 300 }}>
//                         <ResponsiveContainer>
//                             <ComposedChart
//                                 data={chartData}
//                                 margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
//                             >
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="name" />
//                                 <YAxis />
//                                 <Tooltip formatter={(val) => convertToINRFormat(val)} />
//                                 <Legend />

//                                 {/* Bars */}
//                                 <Bar dataKey="self" fill="#36b9cc" name="Self Business" radius={[6, 6, 0, 0]} />
//                                 <Bar dataKey="team" fill="#f6c23e" name="Team Business" radius={[6, 6, 0, 0]} />

//                                 {/* Line for trend */}
//                                 <Line
//                                     type="monotone"
//                                     dataKey="total"
//                                     stroke="#4e73df"
//                                     strokeWidth={3}
//                                     dot={{ r: 4 }}
//                                     name="Total Business"
//                                 />
//                             </ComposedChart>
//                         </ResponsiveContainer>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Business;
