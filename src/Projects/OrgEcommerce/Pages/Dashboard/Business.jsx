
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
    const [FromDate, setFromDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
    const [ToDate, setToDate] = useState(new Date());
    const [previous, setPrevious] = useState({ fromdate: null, todate: null });
    const formatdate = (values) => {
        const day = String(values?.getDate()).padStart(2, "0");
        const month = String(values?.getMonth() + 1).padStart(2, "0");
        const year = values?.getFullYear();
        return `${day}-${month}-${year}`;
    };
    const [response, setResponse] = useState({});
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
                    <div className='row'>
                        <div className="col-lg-3">
                            <h4 className='mt-2 fs-8'><span className='fas fa-building'></span> Business</h4>
                        </div>
                        <div className="col-lg-9 col-sm-auto">
                            <div className="row g-2">
                                <DateFilterBar onGo={fetchBusiness} />
                            </div>
                        </div>
                    </div>
                    <div className="ucb-details mt-3">
                        <div className="ucb-current org">
                            <div className="ucb-left">
                                <b>{convertToINRFormat(parseInt(response?.AssoTotalBusiness) ?? 0)}</b>
                                <span>Total Business</span>
                            </div>
                            <div className="ucb-right">
                                <b>{response?.AssociateRank || "--"}</b>
                                <span>Current Rank</span>
                            </div>
                        </div>
                        <div className="ucb-duration">Business in Duration</div>
                        <div className="ucb-list  ">
                            <b>Self Business (S.B.)</b>
                            <span>{convertToINRFormat(parseInt(response?.TotalSelfBusiness) ?? 0)}</span>
                        </div>
                        <div className="ucb-list  ">
                            <b>Team Business (T.B.)</b>
                            <span>{convertToINRFormat(parseInt(response?.TotalTeamBusiness) ?? 0)}</span>
                        </div>
                        <div className="ucb-list  ">
                            <b>Total Business</b>
                            <span>{convertToINRFormat(parseInt(response?.TotalBusiness) ?? 0)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Business;
