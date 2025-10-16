import React from "react";
import "./SponsorDirect.css";
import { convertToINRFormat } from "../../../../../../Utils/INRConvert";
const SponsorDeirect = ({
  rootdata,
  childdata,
  handleClick,
  renderRecursiveTable,
  expandedData,
  depth,
}) => {
  // console.log(childdata)
  return (
    <>
      <div class="col-12">
        <div
          class="accordion"
          id="dv-accordion"
          style={{
            maxHeight: "100vh",
            overflow: "scroll",
            scrollbarWidth: "thin",
            overflowX: "visible",
            padding: "0px",
            marginTop: "5px",

          }}
        >
          {rootdata && (
            <button class="accordion-btn active">
              <span>
                {" "}
                {rootdata?.assoName} #{rootdata?.strAssociateCode}{" "}
              </span>
              <span class="assorank">As{rootdata?.Level}</span>
              <div
                style={{ scrollbarWidth: "thin" }}
                class="table-responsive2  overflow-auto  "
              >
                <table className="w-100">
                  <tbody>
                    <tr className="onHovertable">
                      <td>
                        Self Business{" "}
                        <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                          {convertToINRFormat(rootdata?.SelfBusiness)}
                        </strong>
                      </td>
                      <td>
                        Team Business{" "}
                        <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                          {convertToINRFormat(
                            rootdata?.TotalBusiness - rootdata?.SelfBusiness
                          )}
                        </strong>
                      </td>
                      <td>
                        Total Business{" "}
                        <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                          {convertToINRFormat(rootdata?.TotalBusiness)}
                        </strong>
                      </td>
                      <td>
                        Direct Team Count{" "}
                        <strong
                          style={{ fontSize: "14px" }}
                          className={
                            rootdata?.TeamCount == 0
                              ? "teamcnt amount"
                              : " teamcnt green amount"
                          }
                        >
                          {rootdata?.TeamCount}
                        </strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </button>
          )}
          {childdata && childdata.length > 1 ? (
            childdata?.slice(1).map((it, i) => {
              return (
                <div class="panel show" key={i} >
                  <button
                    className={
                      it.TeamCount == 0
                        ? `accordion-btn active   inner-accord`
                        : `accordion-btn ${expandedData[it.assoAutoID]?.visible ? "active1  bg-active" : ""}   inner-accord`
                    }
                    id="accordionbtn_56228359"
                    onClick={() =>
                      it.TeamCount > 0 && handleClick(it?.assoAutoID)
                    }
                    style={expandedData[it.assoAutoID]?.visible ? { backgroundColor: "hsl(0, 29%, 97%)" } : {}}
                  >
                    <span className={it.TeamCount != 0 && "green"}>
                      {it.assoName} #{it.strAssociateCode}
                    </span>
                    <span class="assorank">{it.Level}</span>
                    <div
                      style={{ scrollbarWidth: "thin" }}
                      class="table-responsive2  overflow-auto"
                    >
                      <table className=" fs-small w-100 ">
                        <tbody>
                          <tr className="onHovertable">
                            <td className="w-25 text-start">
                              Self Business{" "}
                              <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                                {convertToINRFormat(it.SelfBusiness)}
                              </strong>
                            </td>
                            <td className="w-25 text-start">
                              Team Business{" "}
                              <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                                {convertToINRFormat(
                                  it?.TotalBusiness - it?.SelfBusiness
                                )}
                              </strong>
                            </td>
                            <td className="w-25 text-start">
                              Total Business{" "}
                              <strong className="amount ms-2" style={{ fontSize: "14px" }}>
                                {convertToINRFormat(it.TotalBusiness)}
                              </strong>
                            </td>
                            <td className="w-25 text-start">
                              Direct Team Count
                              <strong
                                style={{ fontSize: "14px" }}
                                className={
                                  it.TeamCount == 0
                                    ? "teamcnt amount"
                                    : " teamcnt green amount"
                                }
                              >
                                {it.TeamCount}
                              </strong>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </button>
                  <div className="ps-2 xxxx">
                    {expandedData &&
                      expandedData[it?.assoAutoID]?.data &&
                      expandedData[it.assoAutoID]?.visible &&
                      renderRecursiveTable(
                        "",
                        expandedData[it?.assoAutoID]?.data,
                        depth + 1
                      )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="p fs-4 text-danger text-center">No Record Found :)</p>
          )}
        </div>
      </div>
    </>
  );
};

export default SponsorDeirect;
