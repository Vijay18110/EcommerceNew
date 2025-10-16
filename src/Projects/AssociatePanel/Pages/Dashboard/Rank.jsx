import React, { useEffect } from 'react'
import Iconroad from "../../../../assets/img/icon-road1.gif"
import UcrkIcon2 from "../../../../assets/img/ucrk-icon2.png"
import useApiRequest from '../../../../Hooks/apiReq';
import { convertToINRFormat } from '../../../../Utils/INRConvert';
const Rank = () => {
    const { error, loading, response, sendApiRequest } = useApiRequest();
    useEffect(() => {
        const getloggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"))
        if (!getloggeduserdata) {
            return
        }
        sendApiRequest("POST", "/GetAssociateRankEligibilityDetail", {
            AssoCode: getloggeduserdata?.AssociateCode,
            DeviceType: "Web",
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
            LoginToken: getloggeduserdata?.LoginToken,
        }, {
            onSuccess: (res) => {
                // console.log(res)
            }
        });
    }, [])
    return (
        <div className='col-12 col-xl-6  '>
            <div className='card border'>
                <div className='card-body p-2'>
                    <div className='row'>
                        <div class="col-lg-3">
                            <h4 className='mt-2 fs-8'><span className='fas fa-chart-line'></span> Rank Details</h4>
                        </div>
                    </div>
                </div>
                <div className='ucrk_detail-main'>
                    <div className='ucrk-qualifier'>
                        <div class="ucb-left">
                            <b>{response?.CurrentRank}</b>
                            <span >Current Rank</span>
                        </div>
                        <div class="ucb-right">
                            <div >
                                <b>{response?.NextRank}</b>
                            </div>
                            <span>Next Rank</span>
                        </div>
                        <div class="progress-1">
                            <div class="boy-icon">
                                <img style={{ marginLeft: Number(response?.MaxLegPerc) + "%" }} src={Iconroad} alt="" /></div>
                            <div class="progress">
                                <div class={response?.MaxLegPerc ? "bar" : ""} style={{ width: Number(response?.MaxLegPerc) + "%" }}>
                                    <p class="percent">{Number(response?.MaxLegPerc || 0)}%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="ucrk-list " className='textColor'>
                        <b >Self Business</b>
                        <span>{convertToINRFormat(response?.SelfBusinessAmount)}</span>
                    </div>
                    <div class="" className='textColor ucrk-team'>
                        <b className='textColor' >Team Business Total <span >{convertToINRFormat(response?.TeamTotalBusiness)}</span></b>
                        <strong className='textColor'>Valid <span>{convertToINRFormat(response?.TeamValidBusiness)}</span></strong>
                        <p className='textColor'>Maximum amount can consider from single team is:<span>{convertToINRFormat(response?.MaxLegAmount)} ({Number(response?.MaxLegPerc)} %)</span></p>
                    </div>
                    <div class="ucrk-list" className='textColor'>
                        <b>Qualification For New Rank</b>
                        <span class="green" style={{ color: "#c18824" }}>{convertToINRFormat(response?.TargetAmount)}</span>
                    </div>
                    <div className='textColor '>
                        Required More Business To Upgrade
                    </div>
                    <div className='textColor ucrk-list'>
                        <b className='textColor'>Using Self Business</b>
                        <span className='textColor'>{convertToINRFormat(response?.RequiredAmount)}</span>
                    </div>
                    <div class="ucrk-or">
                        <img src={UcrkIcon2} alt="" />
                    </div>
                    <div class="ucrk-list textColor">
                        <b>Valid Team Business</b>
                        <span className='textColor'>{convertToINRFormat(response?.RequiredAmount)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Rank