import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";
import { Link } from "react-router-dom";

const MyPayoutsByMonths = ({ monthPayouts, handleClose, ForMonth }) => {

  console.log("monthPayouts", monthPayouts);
  const calculateTotalCommision = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  const convertInMonthsFormat = (input) => {
    const [day, month, year] = input.split("-");
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return `${day}-${months[parseInt(month) - 1]}-${year}`
  }
  return (
    <>
      {(
        <div style={{ width: "max-content", }} className="py-4 px-2 position-absolute  z-2 payoutreporttable" >
          <div className="border rounded shadow-md mb-3 p-2 bg-white ">
            <i style={{ display: "inline-block", height: "20px", width: "20px", position: "absolute", top: "15px", backgroundColor: "white", left: "38px", transform: "rotate(45deg)", borderTop: "1px solid #c1c1c1", borderLeft: "1px solid #c1c1c1" }}></i>
            <div className="d-flex justify-content-between items-center bg-green-100 px-2 py-2 border-b">
              <span className="text-lg text-secondary">
                Payout List for Month : {ForMonth}
              </span>
              <i className="text-danger" onClick={handleClose}>
                <RxCross2 size={20} />
              </i>
            </div>
            <table className="table  table-bordered">
              <thead className="text-lg">
                <tr style={{ fontSize: "small" }}>
                  <th className="p-2  bg-secondary-subtle">Sr. No</th>
                  <th className="p-2 bg-secondary-subtle">Closing Date</th>
                  <th className="p-2 bg-secondary-subtle text-right">Self Business</th>
                  <th className="p-2 bg-secondary-subtle text-right">Team Business</th>
                  <th className="p-2 bg-secondary-subtle text-right">SBC</th>
                  <th className="p-2 bg-secondary-subtle text-right">TBC</th>
                  <th className="p-2 bg-secondary-subtle text-right">Total Commission</th>
                </tr>
              </thead>
              <tbody>
                {monthPayouts.map((item, idx) => (
                  <tr style={{ fontSize: "small" }} key={idx} className="border-t">
                    <td className="p-2">{idx + 1}</td>
                    <td className="p-2">
                      <Link
                        className=""
                        to="/MyPayoutDetail"
                        state={{ payoutNo: item.intPayoutNo, backLink: "/my-report/my-payout-report" }}
                        rel="noopener noreferrer"
                      >
                        <span className="text-primary"> {convertInMonthsFormat(item?.strClosingDate)}</span>
                      </Link>
                    </td>
                    <td className="p-2 text-right">
                      PV: {convertToINRFormat(item.numSBPV).replace("₹", "")}
                      <br />
                      {convertToINRFormat(item.numSBBV)}
                    </td>
                    <td className="p-2 text-right">
                      PV: {convertToINRFormat(item.numTBPV)?.replace("₹", "")}
                      <br />
                      {convertToINRFormat(item?.numTBBV)}
                    </td>
                    <td className="p-2 text-right">{convertToINRFormat(item?.numSBCIncome)}</td>
                    <td className="p-2 text-right">{convertToINRFormat(item?.numTBCIncome)}</td>
                    <td className="p-2 text-right">{convertToINRFormat(item?.numTotalIncome)}</td>
                  </tr>
                ))}
                <tr className="font-bold   border-1 bg-dark  text-white ">
                  <td colSpan={4} className="text-left p-2    text-white">
                    Total
                  </td>
                  <td className="text-right p-2  text-white">{convertToINRFormat(calculateTotalCommision(monthPayouts, "numSBCIncome"))}</td>
                  <td className="text-right p-2  text-white">{convertToINRFormat(calculateTotalCommision(monthPayouts, "numTBCIncome"))}</td>
                  <td className="text-right p-2   text-white">{convertToINRFormat(calculateTotalCommision(monthPayouts, "numTotalIncome"))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default MyPayoutsByMonths;
