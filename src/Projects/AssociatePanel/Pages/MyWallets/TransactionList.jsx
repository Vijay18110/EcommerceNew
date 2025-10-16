import React from 'react'
import { convertToINRFormat } from '../../../../Utils/INRConvert';

const TransactionList = ({ lstTransactions = [] }) => {
    return (
        <div className="transaction-list mt-2 p-0">
            <ul className="list-group shadow-sm rounded border-0">
                {lstTransactions?.map((item, index) => {
                    const isCredit = parseInt(item?.Cr) !== 0;
                    const isDebit = parseInt(item?.Dr) !== 0;

                    let itemClass = `list-group-item d-flex justify-content-between align-items-center mb-2 border-0 ${index + 1 === lstTransactions.length ? "" : "shadow-sm"}`;
                    // if (isCredit) itemClass += " list-group-item-success";
                    // else if (isDebit) itemClass += " list-group-item-danger";
                    // else itemClass += " list-group-item-secondary";
                    return (
                        <li key={index} className={itemClass}  >
                            {/* Left Side: Info */}
                            <div>
                                <span className="fw-bold d-block  headingColor">{item?.TransactionDate}<small className=" textColor ">({item?.TransactionCode})</small></span>
                                <small className="text-muted d-block textColor ">{item?.TransactionDesc}</small>

                            </div>
                            {/* Right Side: Amount */}
                            <div className="text-end">
                                {isCredit ? (
                                    <>
                                        <span className="fw-bold text-success">+ {convertToINRFormat(item?.Cr)}</span>
                                        {/* <div><span className="badge bg-success-subtle text-success">Cr</span></div> */}
                                    </>
                                ) : isDebit ? (
                                    <>
                                        <span className="fw-bold text-danger">-{convertToINRFormat(item?.Dr)}</span>
                                        {/* <div><span className="badge bg-danger-subtle text-danger">Dr</span></div> */}
                                    </>
                                ) : (
                                    <span className="fw-bold textColor">{convertToINRFormat(0)}</span>
                                )}
                                <div className=" text-end fs-9  "><span className='textColor'>Bal: </span><span className='fs-9 fw-bold headingColor'>{convertToINRFormat(item?.Balance)}</span></div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}

export default TransactionList