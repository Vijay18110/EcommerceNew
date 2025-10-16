import { useState } from "react";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { toast } from "react-toastify";
import { BsFillChatLeftTextFill } from "react-icons/bs";
import Rate from "../../../../../CommonComponets/RateUs/Rate";
import MainPortal from "../../../../../CommonComponets/MainPortal/MainPortal";
import { useNavigate } from "react-router-dom";
const SupportTicketCard = ({ ticket, fetchTickets }) => {
    const rateNo = [1, 2, 3, 4, 5];
    const [ticketNo, setTicketNo] = useState("")
    const [isOpen, setOpenModal] = useState(false)
    const handleRateModal = (TicketNo) => {
        setTicketNo(TicketNo)
        setOpenModal(true)
    }
    const navigate = useNavigate()
    const handleNavigateToChatBox = (status, t) => {
        if (status === "Closed") {
            toast.error("Ticket is closed, you can't chat with the support agent.", {
                toastId: "ticketClosed"
            })
            return
        }
        navigate("/chat", {
            state: { ticket: t }
        })
    }
    return (
        <div className="col-12">
            <div
                className={`${ticket?.Status === "Opened" ? " border border-success-subtle card my-2 mb-4" : (ticket?.Status === "Closed") ? " border border-danger-subtle card my-2 mb-4" : ticket?.Status === "Completed" ? "border border-success-subtle card my-2 mb-4" : " card my-2 mb-4 border border-warning-subtle"}`}
            >
                <div className="card-body translate-site">
                    <div className="position-absolute top-0 translate-middle">
                        <span className={`${ticket?.Status === "Opened" ? "btn btn-subtle-success" : (ticket?.Status === "Closed" || ticket?.Status === "Expired") ? "btn btn-subtle-danger" : ticket?.Status === "Completed" ? "btn btn-subtle-success" : "btn btn-subtle-warning"}`}>
                            {ticket.Status}</span>
                    </div>
                    <div className="row">
                        <div className="col-md-8 d-flex align-items-center">
                            <div>
                                <p className="mb-1 fw-semibold"><span className="text-primary">Subject:</span><strong class="text-dark fw-bold ms-2">{ticket.Subject}</strong></p>
                                <p className="mb-0 text-muted">
                                    <span className="text-primary" > Ticket No: </span> <strong className="ticketHover badge bg-org" style={{ cursor: "pointer" }} onClick={() => handleNavigateToChatBox(ticket?.Status, ticket.TicketNo)}>{ticket.TicketNo} <BsFillChatLeftTextFill /></strong>
                                </p>
                                <p className="mb-0 text-muted">
                                    <span className="text-primary">Support For:</span>  <strong>{ticket.SupportFor}</strong> | Type:{" "}
                                    <strong>{ticket.SupportType}</strong>
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4 text-md-end mt-3 mt-md-0">
                            <p className="mb-0"><span className="text-primary">Created On:</span> {ticket.CreatedOn}</p>
                            <p className="mb-0"><span className="text-primary">Last Updated: </span> {ticket.LastUpdated}</p>
                        </div>
                    </div>
                    <hr className="my-3" />
                    <div className="row">
                        <div className="col-md-6">
                            <p className="mb-1 text-muted"><span className="text-primary">Created By:</span> {ticket.CreatedBy}</p>
                            <p className="mb-1 text-muted"><span className="text-primary">Associate:</span> {ticket.AssociateName}</p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            {ticket.HasGivenFeedback === "1" ? (
                                <>
                                    <p className="mb-1 text-muted">
                                        <span className="text-primary"> Rating:</span>{rateNo.map((rateNo, index) => (index + 1 <= Number(ticket?.starRating) ? <MdOutlineStarPurple500 key={index} style={(ticket?.starRating) > index ? { color: "gold" } : {}}></MdOutlineStarPurple500> : <MdOutlineStarPurple500 key={index} style={(ticket?.starRating) > index ? {} : {}}></MdOutlineStarPurple500>))}
                                    </p>
                                </>
                            ) : ticket?.Status === "Closed" && <p style={{ cursor: "pointer" }}
                                className="text-warning d-flex align-items-center justify-content-end fs-12 fw-bold"
                                onClick={() => handleRateModal(ticket.TicketNo)}> <MdOutlineStarPurple500 color="gold" /><span>Please rate your experience with us !</span></p>}
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <MainPortal
                handleCloseModal={() => setOpenModal(false)}
            ><Rate fetchTickets={fetchTickets} handleCloseModal={() => setOpenModal(false)} ticketNo={ticketNo} /></MainPortal>}
        </div>
    );
};

export default SupportTicketCard;
