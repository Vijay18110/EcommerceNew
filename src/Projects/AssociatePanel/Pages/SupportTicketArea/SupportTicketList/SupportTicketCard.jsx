// import { useState } from "react";
// import { MdOutlineStarPurple500 } from "react-icons/md";
// import { toast } from "react-toastify";
// import { BsFillChatLeftTextFill } from "react-icons/bs";
// import Rate from "../../../../../CommonComponets/RateUs/Rate";
// import MainPortal from "../../../../../CommonComponets/MainPortal/MainPortal";
// import { useNavigate } from "react-router-dom";
// const SupportTicketCard = ({ ticket, fetchTickets }) => {
//     const rateNo = [1, 2, 3, 4, 5];
//     const [ticketNo, setTicketNo] = useState("")
//     const [isOpen, setOpenModal] = useState(false)
//     const handleRateModal = (TicketNo) => {
//         setTicketNo(TicketNo)
//         setOpenModal(true)
//     }
//     const navigate = useNavigate()
//     const handleNavigateToChatBox = (status, t) => {
//         if (status === "Closed") {
//             toast.error("Ticket is closed, you can't chat with the support agent.", {
//                 toastId: "ticketClosed"
//             })
//             return
//         }
//         navigate("/support-ticket-list/chat", {
//             state: { ticket: t }
//         })
//     }
//     return (
//         <div className="col-12 mb-1">
//             <div
//                 className={`${ticket?.Status === "Opened" ? " border border-success-subtle card my-2 mb-4" : (ticket?.Status === "Closed") ? " border border-danger-subtle card my-2 mb-4" : ticket?.Status === "Completed" ? "border border-success-subtle card my-2 mb-4" : " card my-2 mb-4 border border-warning-subtle"}`}
//             >
//                 <div className="card translate-site">
//                     <div className="position-absolute top-0 translate-middle">
//                         <span className={`${ticket?.Status === "Opened" ? "btn btn-subtle-success" : (ticket?.Status === "Closed" || ticket?.Status === "Expired") ? "btn btn-subtle-danger" : ticket?.Status === "Completed" ? "btn btn-subtle-success" : "btn btn-subtle-warning"}`}>
//                             {ticket.Status}</span>
//                     </div>
//                     <div className="row">
//                         <div className="col-md-8 d-flex align-items-center">
//                             <div>
//                                 <p className="mb-1 fw-semibold"><span className="text-primary">Subject:</span><strong class="text-dark fw-bold ms-2">{ticket.Subject}</strong></p>
//                                 <p className="mb-0 text-muted">
//                                     <span className="text-primary" > Ticket No: </span> <strong className="ticketHover badge bg-dark" style={{ cursor: "pointer" }} onClick={() => handleNavigateToChatBox(ticket?.Status, ticket.TicketNo)}>{ticket.TicketNo} <BsFillChatLeftTextFill /></strong>
//                                 </p>
//                                 <p className="mb-0 text-muted">
//                                     <span className="text-primary">Support For:</span>  <strong>{ticket.SupportFor}</strong> | Type:{" "}
//                                     <strong>{ticket.SupportType}</strong>
//                                 </p>
//                             </div>
//                         </div>
//                         <div className="col-md-4 text-md-end mt-3 mt-md-0">
//                             <p className="mb-0"><span className="text-primary">Created On:</span> {ticket.CreatedOn}</p>
//                             <p className="mb-0"><span className="text-primary">Last Updated: </span> {ticket.LastUpdated}</p>
//                         </div>
//                     </div>
//                     <hr className="my-3" />
//                     <div className="row">
//                         <div className="col-md-6">
//                             <p className="mb-1 text-muted"><span className="text-primary">Created By:</span> {ticket.CreatedBy}</p>
//                             <p className="mb-1 text-muted"><span className="text-primary">Associate:</span> {ticket.AssociateName}</p>
//                         </div>
//                         <div className="col-md-6 text-md-end">
//                             {ticket.HasGivenFeedback === "1" ? (
//                                 <>
//                                     <p className="mb-1 text-muted">
//                                         <span className="text-primary"> Rating:</span>{rateNo.map((rateNo, index) => (index + 1 <= Number(ticket?.starRating) ? <MdOutlineStarPurple500 key={index} style={(ticket?.starRating) > index ? { color: "gold" } : {}}></MdOutlineStarPurple500> : <MdOutlineStarPurple500 key={index} style={(ticket?.starRating) > index ? {} : {}}></MdOutlineStarPurple500>))}
//                                     </p>
//                                 </>
//                             ) : ticket?.Status === "Closed" && <p style={{ cursor: "pointer" }}
//                                 className="text-warning d-flex align-items-center justify-content-end fs-12 fw-bold"
//                                 onClick={() => handleRateModal(ticket.TicketNo)}> <MdOutlineStarPurple500 color="gold" /><span>Please rate your experience with us !</span></p>}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             {isOpen && <MainPortal
//                 handleCloseModal={() => setOpenModal(false)}
//             ><Rate fetchTickets={fetchTickets} handleCloseModal={() => setOpenModal(false)} ticketNo={ticketNo} /></MainPortal>}
//         </div>
//     );
// };

// export default SupportTicketCard;


// import { useState } from "react";
// import { MdOutlineStarPurple500 } from "react-icons/md";
// import { toast } from "react-toastify";
// import { BsFillChatLeftTextFill } from "react-icons/bs";
// import Rate from "../../../../../CommonComponets/RateUs/Rate";
// import MainPortal from "../../../../../CommonComponets/MainPortal/MainPortal";
// import { useNavigate } from "react-router-dom";
// const SupportTicketCard = ({ ticket, fetchTickets }) => {
//     const rateNo = [1, 2, 3, 4, 5];
//     const [ticketNo, setTicketNo] = useState("");
//     const [isOpen, setOpenModal] = useState(false);
//     const handleRateModal = (TicketNo) => {
//         setTicketNo(TicketNo);
//         setOpenModal(true);
//     };
//     const navigate = useNavigate();
//     const handleNavigateToChatBox = (status, t) => {
//         if (status === "Closed") {
//             toast.error("Ticket is closed, you can't chat with the support agent.", {
//                 toastId: "ticketClosed",
//             });
//             return;

//         }
//         navigate("/support-ticket-list/chat", {
//             state: { ticket: t },
//         });
//     };
//     return (
//         <div className="col-12 mb-1">
//             <div
//                 className={`${ticket?.Status === "Opened"
//                     ? " border border-success-subtle card my-2 mb-4"
//                     : ticket?.Status === "Closed"
//                         ? " border border-danger-subtle card my-2 mb-4"
//                         : ticket?.Status === "Completed"
//                             ? "border border-success-subtle card my-2 mb-4"
//                             : " card my-2 mb-4 border border-warning-subtle"
//                     }`}
//             >
//                 <div className="card translate-site">
//                     <div className="position-absolute top-0 translate-middle">
//                         <span
//                             className={`${ticket?.Status === "Opened"
//                                 ? "btn btn-subtle-success"
//                                 : ticket?.Status === "Closed" || ticket?.Status === "Expired"
//                                     ? "btn btn-subtle-danger"
//                                     : ticket?.Status === "Completed"
//                                         ? "btn btn-subtle-success"
//                                         : "btn btn-subtle-warning"
//                                 }`}
//                         >
//                             {ticket.Status}
//                         </span>
//                     </div>
//                     <div className="row">
//                         <div className="col-md-8 d-flex align-items-center">
//                             <div>
//                                 <p className="mb-1 fw-semibold">
//                                     <span className="text-primary">Subject:</span>
//                                     <strong class="headingColor fw-bold ms-2">
//                                         {ticket.Subject}
//                                     </strong>
//                                 </p>
//                                 <p className="mb-0 text-muted">
//                                     <span className="text-primary"> Ticket No: </span>{" "}
//                                     <strong
//                                         className="ticketHover badge bg-dark"
//                                         style={{ cursor: "pointer" }}
//                                         onClick={() =>
//                                             handleNavigateToChatBox(ticket?.Status, ticket.TicketNo)
//                                         }
//                                     >
//                                         {ticket.TicketNo} <BsFillChatLeftTextFill />
//                                     </strong>
//                                 </p>
//                                 <p className="mb-0 text-color text-muted">
//                                     <span className="text-primary">Support For:</span>{" "}
//                                     <strong>{ticket.SupportFor}</strong> | Type:{" "}
//                                     <strong>{ticket.SupportType}</strong>
//                                 </p>
//                             </div>
//                         </div>
//                         <div className="col-md-4 text-md-end mt-3 text-color mt-md-0">
//                             <p className="mb-0">
//                                 <span className="text-primary">Created On:</span>{" "}
//                                 {ticket.CreatedOn}
//                             </p>
//                             <p className="mb-0">
//                                 <span className="text-primary">Last Updated: </span>{" "}
//                                 {ticket.LastUpdated}
//                             </p>
//                         </div>
//                     </div>
//                     <hr className="my-3" />
//                     <div className="row">
//                         <div className="col-md-6  ">
//                             <p className="mb-1 text-color text-muted">
//                                 <span className="text-primary">Created By:</span>{" "}
//                                 {ticket.CreatedBy}
//                             </p>
//                             <p className="mb-1 text-color text-muted">
//                                 <span className="text-primary">Associate:</span>{" "}
//                                 {ticket.AssociateName}
//                             </p>
//                         </div>
//                         <div className="col-md-6 text-md-end">
//                             {ticket.HasGivenFeedback === "1" ? (
//                                 <>
//                                     <p className="mb-1 text-muted">
//                                         <span className="text-primary"> Rating:</span>
//                                         {rateNo.map((rateNo, index) =>
//                                             index + 1 <= Number(ticket?.starRating) ? (
//                                                 <MdOutlineStarPurple500
//                                                     key={index}
//                                                     style={
//                                                         ticket?.starRating > index ? { color: "gold" } : {}
//                                                     }
//                                                 ></MdOutlineStarPurple500>
//                                             ) : (
//                                                 <MdOutlineStarPurple500
//                                                     key={index}
//                                                     style={ticket?.starRating > index ? {} : {}}
//                                                 ></MdOutlineStarPurple500>
//                                             )
//                                         )}
//                                     </p>
//                                 </>
//                             ) : (
//                                 ticket?.Status === "Closed" && (
//                                     <p
//                                         style={{ cursor: "pointer" }}
//                                         className="text-warning d-flex align-items-center justify-content-end fs-12 fw-bold"
//                                         onClick={() => handleRateModal(ticket.TicketNo)}
//                                     >
//                                         {" "}
//                                         <MdOutlineStarPurple500 color="gold" />
//                                         <span>Please rate your experience with us !</span>
//                                     </p>
//                                 )
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             {isOpen && (
//                 <MainPortal handleCloseModal={() => setOpenModal(false)}>
//                     <Rate
//                         fetchTickets={fetchTickets}
//                         handleCloseModal={() => setOpenModal(false)}
//                         ticketNo={ticketNo}
//                     />
//                 </MainPortal>
//             )}
//         </div>
//     );
// };

// export default SupportTicketCard;

import { useState } from "react";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { toast } from "react-toastify";
import { BsFillChatLeftTextFill } from "react-icons/bs";
import Rate from "../../../../../CommonComponets/RateUs/Rate";
import MainPortal from "../../../../../CommonComponets/MainPortal/MainPortal";
import { useNavigate } from "react-router-dom";
const SupportTicketCard = ({ ticket, fetchTickets }) => {

    const rateNo = [1, 2, 3, 4, 5];
    const [ticketNo, setTicketNo] = useState("");
    const [isOpen, setOpenModal] = useState(false);
    const handleRateModal = (TicketNo) => {
        setTicketNo(TicketNo);
        setOpenModal(true);
    };
    const navigate = useNavigate();
    const handleNavigateToChatBox = (status, t) => {
        if (status === "Closed") {
            toast.error("Ticket is closed, you can't chat with the support agent.", {
                toastId: "ticketClosed",
            });
            return;
        }
        navigate("/support-ticket-list/chat", {
            state: { ticket: t },
        });
    };
    return (
        <>
            <div className="col-12 col-md-6 col-lg-4 mb-4 support">
                <div className={`card ticket-card border-0 shadow-sm h-100 ${ticket?.Status === "Opened" ? "border-start border-end border-success bg-gradient border-4" : ticket?.Status === "Closed" || ticket?.Status === "Expired" ? "border-start border-end border-danger bg-gradient border-4" : ticket?.Status === "Completed" ? "border-start border-end border-success bg-gradient border-4" : "border-start border-end border-warning bg-gradient border-4"}`}>
                    {/* Header */}
                    <div className={`px-3 py-2 d-flex justify-content-between rounded-top  shadow`}>
                        <span className={`${ticket?.Status === "Opened" ? "    text-success" : ticket?.Status === "Closed" || ticket?.Status === "Expired" ? " text-danger" : ticket?.Status === "Completed" ? "text-success" : " text-warning"}`} style={{ cursor: "pointer", }} onClick={() => handleNavigateToChatBox(ticket?.Status, ticket.TicketNo)}><span className="label">Ticket No: </span> {ticket.TicketNo} <BsFillChatLeftTextFill className="ms-1" /></span>

                        <span className={`headingColor text-uppercase ${ticket?.Status === "Opened" ? "badge bg-success " : ticket?.Status === "Closed" || ticket?.Status === "Expired" ? "badge bg-danger text-white" : ticket?.Status === "Completed" ? "bg-success text-white" : "badge bg-warning text-dark"}`}>{ticket.Status}</span>
                        <small className="value d-flex align-items-center"><i className="bi bi-clock me-1"></i>{ticket.LastUpdated}</small>
                    </div>
                    {/* Body */}
                    <div className="px-3 py-2">
                        <div><span className="label">Subject:</span> <span className="value">{ticket.Subject}</span></div>

                        <div><span className="label">Support For:</span> <span className="value">{ticket.SupportFor}</span> | <span className="label">Type:</span> <span className="value">{ticket.SupportType}</span></div>
                        <div className="d-flex justify-content-between mt-1">
                            <div className="label">Last Updated: <span className="value">{ticket.LastUpdated}</span></div>
                            <div className="label fs-10">Created By: <span className="value fs-9">{ticket.CreatedBy}</span></div>
                        </div>
                    </div>
                    {/* Footer */}
                    {ticket?.Status === "Closed" && (
                        <div className="px-3 py-2 d-flex justify-content-between align-items-center">
                            <div>
                                {ticket.HasGivenFeedback === "1" ? (
                                    <div className="d-flex align-items-center gap-1">
                                        <span className="label">Rating:</span>
                                        {rateNo.map((_, i) => (
                                            <MdOutlineStarPurple500 key={i} size={18} style={{ color: i + 1 <= Number(ticket?.starRating) ? "gold" : "#d1d1d1" }} />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="label" style={{ cursor: "pointer" }} onClick={() => handleRateModal(ticket.TicketNo)}>
                                        <MdOutlineStarPurple500 color="gold" className="me-1" size={18} /> <span className="value">Rate your experience</span>
                                    </div>
                                )}
                            </div>
                            <div><span className="label">Created On:</span> <span className="value">{ticket.CreatedOn}</span></div>
                        </div>
                    )}
                    {/* Modal */}
                    {isOpen && (
                        <MainPortal handleCloseModal={() => setOpenModal(false)}>
                            <Rate fetchTickets={fetchTickets} handleCloseModal={() => setOpenModal(false)} ticketNo={ticketNo} />
                        </MainPortal>
                    )}
                </div>
            </div>

        </>
    );
};

export default SupportTicketCard;
