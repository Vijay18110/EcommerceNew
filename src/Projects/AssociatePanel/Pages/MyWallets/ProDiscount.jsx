// import React, { useEffect } from "react";
// import useApiRequest from "../../../../Hooks/apiReq";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import { ImInfo } from "react-icons/im";

// const ProDiscount = ({ proDiscountResponse, lastFilter, loading }) => {
//   return (
//     <div class="col-lg-12">
//       {proDiscountResponse?.lstTransactions?.length < 1 ? !loading && (lastFilter ?
//         <p className="text-danger text-center">No Record Found:)</p> :
//         <p className="text-info text-center "><ImInfo className="mb-1" /><span> Select a filter and click on Go to view Transactions.</span></p>
//       ) : (
//         <div class="table-responsive scrollbar">
//           <table class="table table-sm fs-9 mb-0">
//             <thead>
//               <tr>
//                 <th style={{ width: "80%" }}><strong>ProDiscount Ledger Transactions</strong></th>
//                 <th style={{ width: "20%", textAlign: "right" }}><strong>Amount</strong></th>
//               </tr>
//             </thead>
//             <tbody>
//               {proDiscountResponse?.lstTransactions?.length > 0 &&
//                 proDiscountResponse?.lstTransactions?.map((item, index) => {
//                   return (
//                     <tr key={index}>
//                       <td>
//                         <span class="text-info fs-8">{item?.TransactionDate}</span>
//                         <p class="mb-0">{item?.TransactionDesc}</p>
//                         <p style={{ display: "inline-flex", fontSize: "12px" }}>{item?.TransactionCode}</p>
//                       </td>
//                       <td
//                         style={{
//                           textAlign: "right",
//                           paddingRight: "5px",
//                         }}
//                       >
//                         {parseInt(item?.amtCr) != 0 ? (
//                           <>
//                             <span class="text-success fs-7">
//                               {convertToINRFormat(item?.Cr)}
//                             </span>
//                             <span class="text-secondary fs-12">Cr</span>
//                           </>
//                         ) : parseInt(item?.Dr) != 0 ? (
//                           <>
//                             <span class="text-danger fs-7">
//                               {convertToINRFormat(item?.Dr)}
//                             </span>
//                             <span class="text-danger fs-12">Dr</span>
//                           </>
//                         ) : parseInt(item?.Dr) == 0 &&
//                           parseInt(item?.Cr) == 0 ? (
//                           <>
//                             <span class="text-secondary fs-7">
//                               {convertToINRFormat(0)}
//                             </span>
//                             <span class="text-success fs-12"></span>
//                           </>
//                         ) : (
//                           ""
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };
// export default ProDiscount;
import React from "react";
import { ImInfo } from "react-icons/im";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import TransactionList from "./TransactionList";

const ProDiscount = ({ proDiscountResponse, lastFilter, loading }) => {
  if (!proDiscountResponse?.lstTransactions?.length) {
    return !loading ? (
      lastFilter ? (
        <p className="text-danger text-center">No Record Found :)</p>
      ) : (
        <p className="text-info text-center">
          <ImInfo className="mb-1" />
          <span> Select a filter and click on Go to view ProDiscount Transactions.</span>
        </p>
      )
    ) : null;
  }

  return (
    // <div className="transaction-list">
    //   {proDiscountResponse.lstTransactions.map((item, index) => {
    //     const isCredit = parseInt(item?.Cr) !== 0;
    //     const isDebit = parseInt(item?.Dr) !== 0;

    //     return (
    //       <div
    //         key={index}
    //         // className="transaction-card mb-2 p-2 shadow-sm rounded d-flex justify-content-between align-items-center"
    //         className={`transaction-card shadow   border-start ${(parseInt(item?.Dr) === 0 && parseInt(item?.Cr) === 0) ? "border-gray" : parseInt(item?.Cr) !== 0 ? "border-success" : "border-danger"}  border-3 accordion mb-3 p-3 d-flex justify-content-between align-items-center flex-row`}
    //       >
    //         {/* Left Side */}
    //         <div className="transaction-info">
    //           <span className="transaction-date text-info fs-8">
    //             {item?.TransactionDate}
    //           </span>
    //           <p className="transaction-desc mb-1">{item?.TransactionDesc}</p>
    //           <small className="transaction-code text-muted">{item?.TransactionCode}</small>
    //         </div>

    //         {/* Right Side */}
    //         <div className="transaction-amount text-end">
    //           {isCredit ? (
    //             <>
    //               <span className="amount-credit fw-bold">
    //                 {convertToINRFormat(item?.Cr)}
    //               </span>
    //               <div className="">
    //                 <sub className="badge bg-success-subtle text-success mb-0">
    //                   Cr
    //                 </sub>
    //               </div>
    //             </>
    //           ) : isDebit ? (
    //             <>
    //               <span className="amount-debit fw-bold">
    //                 {convertToINRFormat(item?.Dr)}
    //               </span>
    //               <div className="">
    //                 <sub className="badge bg-danger-subtle text-danger">
    //                   Dr
    //                 </sub>
    //               </div>
    //             </>
    //           ) : (
    //             <span className="amount-neutral text-secondary">
    //               {convertToINRFormat(0)}
    //             </span>
    //           )}
    //         </div>
    //       </div>
    //     );
    //   })}
    // </div>
    <TransactionList lstTransactions={proDiscountResponse?.lstTransactions} />

  );
};

export default ProDiscount;
