import React, { useEffect, useState } from 'react'
import DateFilterBar from '../../../../CommonComponets/DateFilterBar/DateFilterBar'
import moment from 'moment';
import useApiRequest from '../../../../Hooks/apiReq';
import { convertToINRFormat } from '../../../../Utils/INRConvert';
import Loader from '../../../../CommonComponets/Loader';
import { toast } from 'react-toastify';
import SpinnerLoader from '../../../../CommonComponets/SpinnerLoader';

const Commision = () => {
    const { error, loading, response: res1, sendApiRequest } = useApiRequest();
    const [response, setResponse] = useState({})
    const now = new Date();
    const [FromDate, setFromDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
    const [previous, setPrevious] = useState({ fromdate: null, todate: null });

    const [ToDate, setToDate] = useState(new Date());
    const fetchComissionDetails = (from, to) => {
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
            "/GetAssociateCommissionDetails",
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
                <div className='card-body p-2 ucbd-head'>
                    <div className='row'>
                        <div class="col-lg-3">
                            <h4 className='mt-2 fs-8'><span className='fas fa-building'></span> Commission</h4>
                        </div>
                        <div class="col-lg-9 col-sm-auto">
                            <div class="row g-2">
                                <DateFilterBar onGo={fetchComissionDetails} />
                            </div>
                        </div>
                    </div>
                    {<div class="ucb-details">
                        <div class="ucb-current">
                            <div class="ucb-left">
                                <b>{convertToINRFormat(response?.AssoTotalCommission)}</b>
                                <span>Total Commission</span>
                            </div>
                            <div class="ucb-right">
                                <b>{response?.AssociateRank}</b>
                                <span>Current Rank</span>
                            </div>
                        </div>
                        <div class="ucb-duration textColor">
                            Commission in Duration
                        </div>
                        <div class="ucb-list">
                            <b className='textColor'> Self Business Commission (S.B.C.)</b>
                            <span className='textColor'>{convertToINRFormat(response?.TotalSelfBusinessCommission)}</span>
                        </div>
                        <div class="ucb-list">
                            <b className='textColor'>Team Business Commission (T.B.C.)</b>
                            <span className='textColor'>{convertToINRFormat(response?.TotalTeamBusinessCommission)}</span>
                        </div>
                        <div class="ucb-list">
                            <b className='textColor'>Total Commission</b>
                            <span className='textColor'>{convertToINRFormat(response?.TotalCommission)}</span>
                        </div>
                    </div>}
                </div>
            </div>


        </div>
    )
}

export default Commision