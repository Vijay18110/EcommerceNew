import React from "react";
import { convertToINRFormat } from "../../../../../Utils/INRConvert";
import { RxCross2 } from "react-icons/rx";
const IDetails = ({ details, fromDate, toDate, handleclose }) => {
  return (
    <>
      <div style={{ position: "absolute", left: "0px", overflow: "visible", zIndex: "99", width: "max-content" }} className="downline-info-container  ">
        <div className="card">
          <i style={{ position: "absolute", top: "-10px", left: "60px", height: "15px", width: "15px", backgroundColor: "white", transform: "rotate(45deg) ", borderTop: '1px solid lightgray', borderLeft: '1px solid lightgray' }} className="d-d-inline-block " ></i>
          <div className="pt-2 px-2 d-flex justify-content-between">
            <strong >
              {" "}
              Business Details of :{" "}
              {details?.SponsorRptPlotPaymentList[0]?.AssociateCode ?? 0} For
              Duration :&nbsp;{toDate && toDate} To &nbsp;
              {fromDate && fromDate}
            </strong>
            <a style={{ cursor: "pointer" }} onClick={handleclose}>
              <i>
                <RxCross2 color="red" size={20} />
              </i>
            </a>
          </div>
          {details ? (
            details.SponsorRptPlotPaymentList.map((it) => {
              return (
                <div style={{ border: "1px dashed gray" }} className="plt-detail p-1 m-2">
                  <div style={{ borderBottom: "1px dashed gray" }} className="qualification-list-downline">
                    <div className="row">
                      <div className="col-lg-6">
                        <strong className="text-start mb-0 d-flex badge bg-dark" style={{ color: '#ffffff', fontSize: 'small' }}>{it?.PlotNo}</strong>
                        <span className="text-start d-flex fw-bold" style={{ fontSize: "x-small" }}>
                          Booked On: {it?.BookedOn}&nbsp;|&nbsp; Area:{" "}
                          {it?.Area} Sqft
                        </span>
                      </div>
                      <div className="col-lg-6 text-right">
                        <strong className="justify-content-end mb-0 d-flex fw-bolder"  >{it?.CustomerName}</strong>
                        <span className="justify-content-end    d-flex "  ><strong className="  badge bg-dark fs-10 my-1">{it?.CustomerCode}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="table-responsive3">
                    <table style={{ fontSize: "x-small" }} className=" table-responsive-sm table-sm table-responsive w-100 table-bordered border-2 text-center">
                      <thead style={{ backgroundColor: "#F4E9DF" }} >
                        <tr>
                          <th>Sr. No.</th>
                          <th>Payment Date</th>
                          <th>Amount</th>
                          <th>PV Value</th>
                          <th>PV %</th>
                          <th>Mode</th>
                        </tr>
                      </thead>
                      <tbody>
                        {it?.PaymentJson.map((item, i) => {
                          console.log("PaymentJson", item)
                          return (
                            <tr>
                              <td style={{ padding: "0px" }}>{i + 1}</td>
                              <td style={{ padding: "0px" }}>{item?.dtCreatedOn?.slice(0, 10)}</td>
                              <td style={{ padding: "0px" }}>{convertToINRFormat(item?.numPaidAmount)}</td>
                              <td style={{ padding: "0px" }}>{convertToINRFormat((parseInt(item?.LevelPV) * parseInt(item?.numPaidAmount)) / 100).replace("₹", "")} </td>
                              <td style={{ padding: "0px" }}>
                                <span>Direct:{parseInt(item?.DirectPV)}%</span><br />
                                <span>Level:{parseInt(item?.LevelPV)}%</span>
                              </td>
                              <td style={{ paddingRight: "2px" }}>{item?.strMode} </td>
                            </tr>
                          );
                        })}
                        <tr style={{ backgroundColor: "#222834" }} className="table-dark">
                          <td colspan="2">Total</td>

                          <td style={{ padding: "0px" }}>{convertToINRFormat(it?.PaymentJson.reduce(
                            (sum, it) => sum + parseInt(it?.numPaidAmount),
                            0
                          ))}</td>
                          <td style={{ padding: "0px" }}>
                            {convertToINRFormat(it?.PaymentJson.reduce(
                              (sum, it) => sum + (parseInt(it?.LevelPV) * parseInt(it?.numPaidAmount)) / 100,
                              0
                            )).replace("₹", "")}
                          </td>
                          <td style={{ padding: "0px" }}></td>
                          <td style={{ padding: "0px" }}></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          ) : (
            <p>no record found</p>
          )}
        </div>
      </div>
    </>
  );
};

export default IDetails;
