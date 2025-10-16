// import React, { useEffect } from "react";
// import useApiRequest from "../../../../Hooks/apiReq";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import { ImInfo } from "react-icons/im";

// const MainWallet = ({ response, lastFilter }) => {
//   return (
//     <div class="col-lg-12">
//       {response?.lstTransactions?.length < 1 ? (lastFilter ?
//         <p className="text-danger text-center">No Record Found:)</p> :
//         <p className="text-info text-center "><ImInfo className="mb-1" /><span>Select a filter and click on Go to view Transactions.</span></p>
//       ) : (
//         <div class="table-responsive scrollbar">
//           <table class="table table-sm fs-9 mb-0">
//             <thead>
//               <tr>
//                 <th style={{ width: "80%" }}><strong>Main Ledger Transactions</strong></th>
//                 <th style={{ width: "20%", textAlign: "right" }}><strong>Amount</strong></th>
//               </tr>
//             </thead>
//             <tbody>
//               {response?.lstTransactions?.length > 0 &&
//                 response?.lstTransactions?.map((item, index) => {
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

// export default MainWallet;

import React from "react";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import { ImInfo } from "react-icons/im";
import TransactionList from "./TransactionList";
const MainWallet = ({ response, lastFilter }) => {
  console.log(response);
  return (
    <div className="col-lg-12 p-0">
      {response?.lstTransactions?.length < 1 ? (
        lastFilter ? (
          <p className="text-danger text-center">No Record Found :)</p>
        ) : (
          <p className="text-info text-center">
            <ImInfo className="mb-1" />
            <span> Select a filter and click on Go to view Transactions.</span>
          </p>
        )
      ) : (
        // <div className="transaction-list ">
        //   {response?.lstTransactions?.map((item, index) => (
        //     <div key={index} className={`transaction-card shadow   border-start ${(parseInt(item?.Dr) === 0 && parseInt(item?.Cr) === 0) ? "border-gray" : parseInt(item?.Cr) !== 0 ? "border-success" : "border-danger"}  border-3 accordion mb-3 p-3 d-flex justify-content-between align-items-center flex-row`}>
        //       {/* Left Side: Transaction Info */}
        //       <div className="transaction-info">
        //         <span className="transaction-date">{item?.TransactionDate}</span>
        //         <p className="transaction-desc mb-1">{item?.TransactionDesc}</p>
        //         <small className="transaction-code">
        //           {item?.TransactionCode}
        //         </small>
        //       </div>
        //       {/* Right Side: Amount */}
        //       <div className="transaction-amount text-end">
        //         {parseInt(item?.Cr) !== 0 ? (
        //           <>
        //             <span className="amount-credit">
        //               {convertToINRFormat(item?.Cr)}
        //             </span>
        //             <div className="">
        //               <sub className="badge bg-success-subtle text-success mb-0">
        //                 Cr
        //               </sub>
        //             </div>
        //           </>
        //         ) : parseInt(item?.Dr) !== 0 ? (
        //           <>
        //             <span className="amount-debit">
        //               {convertToINRFormat(item?.Dr)}
        //             </span>
        //             <div className="">
        //               <sub className="badge bg-danger-subtle text-danger">
        //                 Dr
        //               </sub>
        //             </div>
        //           </>
        //         ) : (
        //           <span className="amount-neutral">
        //             {convertToINRFormat(0)}
        //           </span>
        //         )}
        //       </div>
        //     </div>
        //   ))}
        // </div>
        // <div className="transaction-list">
        //   <ul className="list-group shadow-sm rounded border-0">
        //     {response?.lstTransactions?.map((item, index) => {
        //       const isCredit = parseInt(item?.Cr) !== 0;
        //       const isDebit = parseInt(item?.Dr) !== 0;

        //       let itemClass = "list-group-item d-flex justify-content-between align-items-center";
        //       if (isCredit) itemClass += " list-group-item-success";
        //       else if (isDebit) itemClass += " list-group-item-danger";
        //       else itemClass += " list-group-item-secondary";
        //       return (
        //         <li key={index} className={itemClass}>
        //           {/* Left Side: Info */}
        //           <div>
        //             <span className="fw-bold d-block text-black">{item?.TransactionDate}</span>
        //             <small className="  text-black  ">{item?.TransactionCode}</small>
        //             <small className="text-muted d-block ">{item?.TransactionDesc}</small>
        //           </div>

        //           {/* Right Side: Amount */}
        //           <div className="text-end">
        //             {isCredit ? (
        //               <>
        //                 <span className="fw-bold text-success">{convertToINRFormat(item?.Cr)}</span>
        //                 {/* <div><span className="badge bg-success-subtle text-success">Cr</span></div> */}
        //               </>
        //             ) : isDebit ? (
        //               <>
        //                 <span className="fw-bold text-danger">{convertToINRFormat(item?.Dr)}</span>
        //                 {/* <div><span className="badge bg-danger-subtle text-danger">Dr</span></div> */}
        //               </>
        //             ) : (
        //               <span className="fw-bold text-muted">{convertToINRFormat(0)}</span>
        //             )}
        //           </div>
        //         </li>
        //       );
        //     })}
        //   </ul>
        //   </div>
        <TransactionList lstTransactions={response?.lstTransactions} />
      )}
    </div>
  );
};

export default MainWallet;

