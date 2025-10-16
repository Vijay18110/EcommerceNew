import React from "react";
import { RxCross2 } from "react-icons/rx";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";

const DuplicateFounderDetail = ({ setValue, details }) => {
  console.log("details", details)

  const calculateTotal = (Arr = [], key) => {
    return Arr?.reduce((crr, item, arr) => crr + (Number(item?.WorkingFP) > 0 ? 0.5 : 0), 0)
  }
  return (
    <>
      <div
        class="card duplicatefounderdetails"
        id="dv-dfp-log"

        style={{ display: "block", position: "absolute", top: "35%", right: "0%", zIndex: "8", width: "max-content" }}
      >
        <div className="card-body p-2" >
          <div class="card-header p-2 d-flex justify-content-between" style={{ textAlign: "left" }}>
            <strong class="busi-detail">
              {" "}
              Duplicate Founder Point Details
            </strong>
            <a onClick={() => setValue("")} style={{ cursor: "pointer" }}>
              <i>
                <RxCross2 color="red" size={20} />
              </i>
            </a>
          </div>
          <table class="table mb-0 table-bordered">
            <thead className="table-dark fw-medium">
              <tr>
                <th style={{ textAlign: "left" }}>Sr. No,</th>
                <th style={{ textAlign: "left" }}>Associate</th>
                <th style={{ textAlign: "right" }}>Working F.P.</th>
                <th style={{ textAlign: "right" }}>Duplicate F.P.</th>
              </tr>
            </thead>
            <tbody>
              {details?.[0].length > 0 ?
                details[0]?.details?.filter((item) => (item?.WorkingFP > 0))?.map((item, index) => (
                  <>
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td style={{ textAlign: "left" }}>
                        <span>{item?.strAssociateName}</span> To <b> {item?.
                          strAssociateCode}</b>
                      </td>
                      <td>{item?.WorkingFP}</td>
                      <td>{item?.WorkingFP > 0 ? 0.5 : 0}</td>


                    </tr>
                    {details[0]?.details?.length > 0 && details[0]?.details.length === index + 1 && <tr style={{ fontWeight: "bold", backgroundColor: "#222834" }}>
                      <td colspan="3" class="text-right text-white ">
                        Total
                      </td>
                      <td class="text-right text-white">{calculateTotal(details[0]?.details, "WorkingFP")}</td>
                    </tr>
                    }
                  </>
                )) : <tr>
                  <td colSpan={4} className="text-center text-danger fw-bold fs-8">No Data Found:)</td>
                </tr>
              }

            </tbody>



          </table>
        </div>
      </div>
    </>
  );
};

export default DuplicateFounderDetail;
