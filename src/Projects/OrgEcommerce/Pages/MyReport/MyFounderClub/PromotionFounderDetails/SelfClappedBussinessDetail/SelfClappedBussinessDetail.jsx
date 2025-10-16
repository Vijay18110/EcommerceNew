import React from "react";
import { RxCross2 } from "react-icons/rx";
import { convertToINRFormat } from "../../../../../../../Utils/INRConvert";

const SelfClappedBussinessDetail = ({ setActive, selfCappedBusiness }) => {
  return (
    <>
      <div
        class="card selfclappedbussinessdetails bg-white"
        id="dv-pfp-cappedbiz_Jun-2025"
        style={{
          display: "block",
          position: "absolute",
          top: "50%",
          right: "0%",
          zIndex: "8",
          width: "max-content",
        }}
      >
        <div className="card-body p-1" style={{ marginBottom: "5px" }}>
          <div class="card-header p-2 d-flex justify-content-between" style={{ textAlign: "left" }}>
            <strong class="busi-detail"> Self Capped Business Details</strong>
            <i onClick={() => setActive(false)}>
              <RxCross2 color="red" size={20} />
            </i>
          </div>
          <div >
            <table class="table mb-0 table-bordered">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Plot</th>
                  <th style={{ textAlign: "center" }}>Total PV</th>
                  <th style={{ textAlign: "center" }}>Capped PV</th>
                </tr>
              </thead>
              <tbody>

                {selfCappedBusiness?.length > 0 ? selfCappedBusiness?.map((item, index) => (<tr key={index}>
                  <td>{item?.CustomerName}</td>
                  <td>{item?.PlotNo}</td>
                  <td style={{ textAlign: "center" }}>{convertToINRFormat(item?.TotalBusiness)?.replace("₹", "")}</td>
                  <td style={{ textAlign: "center" }}>{convertToINRFormat(item?.CappedBusiness)?.replace("₹", "")}</td>
                </tr>)) :
                  <tr>
                    <td colSpan={4} className="text-center text-danger fw-bold fs-8">No Data Found</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelfClappedBussinessDetail;
