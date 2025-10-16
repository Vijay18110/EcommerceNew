import React from "react";
import { RxCross2 } from "react-icons/rx";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";

const WorkingFounderDetail = ({ setValue, details }) => {
  console.log(details, "working details")
  const calculateTotal = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + Number(item?.[key]), 0)
  }
  return (
    <>
      <div
        class="card workingfounderdetail"
        id="dv-wfp-log"
        style={{
          display: "block",
          position: "absolute",
          top: "35%",
          left: "-5%",
          zIndex: "10",
          width: "max-content",
        }}
      >
        <div className="card-body  p-2" >
          <div class="card-header d-flex justify-content-between p-2" style={{ textAlign: "left" }}>
            <strong class="busi-detail"> Working Founder Point Details</strong>
            <a onClick={() => setValue("")} style={{ cursor: "pointer" }}>
              <i>
                <RxCross2 color="red" size={20} />
              </i>
            </a>
          </div>
          <div className="table-responsive-md">
            <table class="table mb-0 table-bordered">
              <thead className="table-dark fw-medium">
                <tr>
                  <th style={{ textAlign: "left" }}>Sr. No,</th>
                  <th style={{ textAlign: "left" }}>Rolling 90 Days</th>
                  <th style={{ textAlign: "right" }}>Total PV</th>
                  <th style={{ textAlign: "right" }}>Working F.P.</th>
                  <th style={{ textAlign: "right" }}>Carry Forward PV</th>
                </tr>
              </thead>
              <tbody>
                {details?.length > 0 ? details?.map((item, index) => (<tr key={index}>
                  <td>{index + 1}</td>
                  <td style={{ textAlign: "left" }}>
                    {item?.WindowStart} To {item?.WindowEnd}
                  </td>
                  <td>{convertToINRFormat(item?.TotalBusiness)?.replace("₹", "")}</td>
                  <td>{item?.Points}</td>
                  <td>{convertToINRFormat(item?.
                    CarryForward)?.replace("₹", "")}</td>
                </tr>)) : <tr>
                  <td colSpan={5} className="text-center text-danger fw-bold fs-8">No Data Found</td>
                </tr>
                }
                {details.length > 0 && <tr className="bg-dark ">
                  <td colspan="3" class="text-right text-white">
                    Total
                  </td>
                  <td className="text-white">{calculateTotal(details, "Points")}</td>
                  <td></td>
                </tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default WorkingFounderDetail;
