import React, { useEffect } from "react";
import useApiRequest from "../../../../Hooks/apiReq";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import { ImInfo } from "react-icons/im";

const AddvancedWallet = ({ advanceResponse, lastFilter }) => {
  console.log(lastFilter)
  console.log(advanceResponse)
  return (
    <div class="col-lg-12">
      {advanceResponse?.lstTransactions?.length < 1 ? (lastFilter ?
        <p className="text-danger text-center">No Record Found:)</p> :
        <p className="text-info text-center "><ImInfo className="mb-1" /><span> Select a filter and click on Go to view Transactions.</span></p>
      ) : (
        <div class="table-responsive scrollbar">
          <table class="table table-sm fs-9 mb-0">
            <thead>
              <tr>

                <th style={{ width: "80%" }}><strong>Advance Ledger Transactions</strong></th>
                <th style={{ width: "20%", textAlign: "right" }}><strong>Amount</strong></th>
              </tr>
            </thead>
            <tbody>
              {advanceResponse?.lstTransactions?.length > 0 &&
                advanceResponse?.lstTransactions?.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td>
                        <span class="text-info fs-8">{item?.TransactionDate}</span>
                        <p class="mb-0">{item?.TransactionDesc}</p>
                        <p style={{ display: "inline-flex", fontSize: "12px" }}>{item?.TransactionCode}</p>
                      </td>
                      <td
                        style={{
                          textAlign: "right",
                          paddingRight: "5px",
                        }}
                      >
                        {parseInt(item?.amtCr) != 0 ? (
                          <>
                            <span class="text-success fs-7">
                              {convertToINRFormat(item?.Cr)}
                            </span>
                            <span class="text-secondary fs-12">Cr</span>
                          </>
                        ) : parseInt(item?.Dr) != 0 ? (
                          <>
                            <span class="text-danger fs-7">
                              {convertToINRFormat(item?.Dr)}
                            </span>
                            <span class="text-danger fs-12">Dr</span>
                          </>
                        ) : parseInt(item?.Dr) == 0 &&
                          parseInt(item?.Cr) == 0 ? (
                          <>
                            <span class="text-secondary fs-7">
                              {convertToINRFormat(0)}
                            </span>
                            <span class="text-success fs-12"></span>
                          </>
                        ) : (
                          ""
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AddvancedWallet;
