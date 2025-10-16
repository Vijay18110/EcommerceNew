import React from 'react';
import './ToolTip.css';
import { convertToINRFormat } from '../../../../Utils/INRConvert';
const Tooltip = React.memo(({ text, children, isOpen, response }) => {
    const showChargesList = () => {
        const list = response?.OtherCherges;
        const res = list ? JSON.parse(list) : null
        return res && res?.map((item, index) => (
            <div key={index}>
                <span className="lbl">{item.strChargeType}:</span>
                <span class="valu">{convertToINRFormat(item.ChargeAmount)}</span>
            </div>
        ))
    }
    return <div className="tooltip-container">
        {children}
        <span className="tooltip-text">
            <i></i>
            {text}
        </span>
        <div className={isOpen ? "tooltip-text2" : "tooltip-text1"}>
            <div className="plot-find-plotno">
                <span class="lbl">Plot No:</span><span class="valu"> {(response?.PlotNo)}</span>
            </div>
            <div className='plot-find-ProjectName'>
                <span class="lbl">Project:</span><span class="valu"> {(response?.ProjectName)}</span>
            </div>
            <div className='plot-find-BlockName'>
                <span class="lbl">Block:</span><span class="valu"> {(response?.BlockName)}</span>
            </div>
            <div className='plot-find-PlotArea'>
                <span class="lbl">Area:</span><span class="valu">({response?.PlotArea}sqft)</span>
            </div>
            {/* <div>
                <span class="lbl">PLC Desc:</span><span class="valu"> {("")}</span>
            </div>
            <div>
                <span class="lbl">PLC Charges:</span><span class="valu"> {response?.PLCCharge}</span>
            </div> */}
            <div className='plot-find-ynBookedStatus'>
                <span class="lbl">Status:</span><span class="valu"> {(response?.ynBookedStatus === "N" ? "Aailable" : response?.ynBookedStatus === "Y" ? "Booked" : response?.ynBookedStatus === "S" ? "Sold" : response?.ynBookedStatus === "H" ? "Hold" : "")}</span>
            </div>
            <div className='plot-find-BookedBy'>
                <span class="lbl">Booked By:</span><span class="valu"> {response?.BookedBy ?? "No"}</span>
            </div>
            <div className='plot-find-RefBy'>
                <span class="lbl">Ref By:</span><span class="valu"> {response?.RefBy ?? "No"}</span>
            </div>
            {/* ynBookedStatus */}
            {/* <div>
                <span>PLC: {((response?.PLCCharge) * (response?.PlotCost)) / 100}% ({convertToINRFormat(response?.PLCCharge)})  </span>
            </div> */}
            {/* <div> <span>Other charges: {convertToINRFormat(response?.DevelopmentAmt)}</span></div> */}
            {showChargesList()}
            {/* <span class="lbl">Total:</span>   <span class="valu">{convertToINRFormat(parseInt(response.DevelopmentAmt) + parseInt(response.PlotCost) + parseInt(response.PLCCharge))}</span> */}
        </div>
    </div>
});
export default Tooltip;




