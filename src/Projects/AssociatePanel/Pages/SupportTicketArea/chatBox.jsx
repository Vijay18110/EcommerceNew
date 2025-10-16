import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import demo from "../../../../assets/img/noImg.png";
import useWindowWidth from "../../../../Hooks/useWindow";
import useApiRequest from "../../../../Hooks/apiReq";
import { useLocation, useNavigate } from "react-router-dom";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
import { BiArrowFromRight } from "react-icons/bi";
import useFormDataApiRequest from "../../../../Hooks/formDataApiRequest.js";
import { toast } from "react-toastify";
import { validateFileType } from "../../../../Utils/CheckFileValidation.jsx";
import { GrAttachment } from "react-icons/gr";
import SpinnerLoader from "../../../../CommonComponets/SpinnerLoader.jsx";
const ChatBox = () => {
    const width = useWindowWidth();
    const chatEndRef = useRef();
    const chatContainerRef = useRef();
    const { state } = useLocation();
    const [ticketDetails, setTicketDetails] = useState({});
    const [ticketChatDetails, setTicketChatDetails] = useState([]);
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const {
        error: chaterror,
        loading: chatLoading,
        response: SupportTicketChatDetails,
        sendApiRequest: SupportTicketChatDetailsApiReq,
    } = useApiRequest();
    const {
        error,
        loading,
        response: SupportTicketDetails,
        sendApiRequest: SupportTicketDetailsApiReq,
    } = useApiRequest();
    const getLoaggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"))
    const GetSupportTicketChatDetails = useCallback(() => {
        if (getLoaggedInUser) {
            const ReqData = {
                TicketNo: state.ticket,
                AutoId: getLoaggedInUser.AutoID,
                DeviceType: "Web",
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
                LoginToken: getLoaggedInUser.LoginToken,
            };
            SupportTicketChatDetailsApiReq(
                "POST",
                "/GetSupportTicketChatDetail",
                ReqData,
                {
                    onSuccess: (res) => {
                        console.log("chatDetails", res)
                        setTicketChatDetails(res?.Response?.SupportTicketChatData?.reverse())
                    }
                }
            );
        }
    }, []);
    const GetSupportTicketDetails = useCallback(() => {
        if (getLoaggedInUser) {
            const ReqData = {
                TicketNo: state.ticket,
                AutoId: getLoaggedInUser.AutoID,
                DeviceType: "Web",
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
                LoginToken: getLoaggedInUser.LoginToken,
            };

            SupportTicketDetailsApiReq(
                "POST",
                "/GetSupportTicketDetail",
                ReqData,
                {
                    onSuccess: (res) => {
                        console.log("Details", res)
                        setTicketDetails(res?.Response)
                    }
                }
            );

        }
    }, []);
    useEffect(() => {
        GetSupportTicketChatDetails();
        GetSupportTicketDetails()
    }, []);
    const isUserNearBottom = () => {
        const threshold = 100; // px
        const position =
            chatContainerRef.current.scrollTop +
            chatContainerRef.current.clientHeight;
        const height = chatContainerRef.current.scrollHeight;
        return height - position < threshold;
    };
    useLayoutEffect(() => {
        if (isUserNearBottom()) {
            chatEndRef.current?.scrollIntoView();
        }
    }, [ticketChatDetails]);
    return (
        <div className="content">
            <div className="container-fluid">
                <div className="row">
                    <div className={`col-lg-4 col-md-5 col-12 col-xl-3 mb-sm-2`} style={width > 767 ? { height: "80vh" } : { height: "65vh" }} >
                        <div
                            className="scrollbar overflow-auto position-sticky"
                            style={{ top: 0, height: "100%" }}
                        >
                            <div className="card d-flex flex-column" style={width > 767 ? { height: "80vh" } : { height: "80vh" }}  >
                                <div className="card-body">
                                    <h4 className=" border-bottom pb-5">Ticket Details</h4>
                                    <div className=" d-flex flex-column  gap-5">
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Ticket No</strong>
                                            <span className="badge  bg-dark fw-bold"> {ticketDetails?.TicketNo}</span>
                                        </div>
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Support For</strong>
                                            <span> {ticketDetails?.SupportFor}</span>
                                        </div>
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Support Type</strong>
                                            <span> {ticketDetails?.SupportType}</span>
                                        </div>
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Priority</strong>
                                            <span> {ticketDetails?.Priority}</span>
                                        </div>
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Status</strong>
                                            <span className={`${ticketDetails?.Status === "Opened" ? " badge  bg-success" : ticketDetails?.Status === "Answered" ? " badge  bg-warning" : "badge  bg-danger"}`}> {ticketDetails?.Status}</span>
                                        </div>
                                        <div className=" d-flex justify-content-between align-items-center">
                                            <strong>Create On </strong>
                                            <span className=" fs-9"> {ticketDetails?.CreateDate}</span>
                                        </div>
                                        <div className="d-flex flex-column">
                                            <strong>Attachment</strong>
                                            <div style={{maxWidth:"100%",overflowX:"scroll",scrollbarWidth:"thin"}} className=" d-flex gap-1">
                                                {ticketDetails?.Attachment?.split(',').filter(name => name.trim() !== '').map((url, index) => (
                                                    <PreviewImage key={index} imgwithUrl={url}
                                                        filetype={url?.includes(".pdf")}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-7 col-12 col-lg-8 col-xl-9 ">
                        <div className="card d-flex flex-column" style={{ height: "80vh" }}  >
                            <div className="  p-2 bg-white " style={{ position: "sticky", top: 0, zIndex: 10 }}>
                                <ChatHeader name={ticketDetails?.CreatedBy} img={loggedInUser?.ProfilePic} />
                            </div>
                            <div className="flex-grow-1 overflow-auto p-3 removeSidebar" ref={chatContainerRef}>
                                {
                                    ticketChatDetails?.length > 0 ?
                                        ticketChatDetails?.map((chat, index) => (
                                            <Message sending={chat?.sending} Attachments={chat?.Attachments} key={index} text={chat?.Message} time={chat?.CreatedDate} isSent={chat?.MessageBy === "Employee"} userImage={chat?.ProfileImage} />))
                                        : loading && <SpinnerLoader />
                                }
                                {!loading && !chatLoading && (ticketChatDetails?.length < 1 ||
                                    (ticketChatDetails?.length < 2 && ticketChatDetails?.[0]["Attachments"] === "https://erp.ravbiz.in/UploadFile_Test/SupportAttachments_Test/no-img.png" && ticketChatDetails?.[0]["Message"] === ""))
                                    && <p className=" text-danger fs-8 text-center">There is No Chat For This ticket:)</p>}
                                <div ref={chatEndRef} />
                            </div>
                            <div className="  p-2 bg-white" style={{ position: "sticky", bottom: 0, zIndex: 10 }}>
                                <ChatFooter GetSupportTicketChatDetails={GetSupportTicketChatDetails} ticket={state?.ticket} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ChatBox;
const ChatHeader = ({ name, img }) => {
    const navigate = useNavigate();
    return (
        <div className="card-header p-3 p-md-4 d-flex flex-between-center">
            <div className="d-flex align-items-center">
                <div className="d-flex flex-column flex-md-row align-items-md-center g-2">
                    <PreviewImage imgwithUrl={img} style={{ width: "80px", height: "80px", borderRadius: "50%" }} />
                    <span className="me-2">{name}</span>
                </div>
            </div>
            <button onClick={() => navigate("/support-ticket-list")} className="btn  btn-dark me-1 px-2">
                <BiArrowFromRight className=" fw-bolder me-1 fs-8" />Back
            </button>
        </div>
    );
};
const Message = ({ text, time, isSent, userImage, Attachments, sending }) => {
    const [isError, setError] = useState(false)
    return ((text || Attachments) &&
        <div className="">
            <div className={`d-flex mb-3 ${isSent ? "justify-content-start" : "justify-content-end"}`}>
                {text && (
                    <img
                        src={isError ? demo : userImage}
                        alt="user"
                        className="rounded-circle me-2"
                        width="40"
                        height="40"
                        onError={() => setError(true)}
                    />
                )}
                {text && <div
                    className={`p-2 rounded position-relative message-bubble ${!isSent ? "sent-msg text-white" : "received-msg"
                        }`}
                    style={{ maxWidth: "60%" }}
                >
                    <div>
                        {text}
                    </div>
                    <small className={`${isSent ? "text-muted" : " text-white"} d-block mt-1`} style={{ fontSize: "0.75rem" }}>
                        {time}
                    </small>
                </div>}

            </div>
            {Attachments !== "https://erp.ravbiz.in/UploadFile_Test/SupportAttachments_Test/no-img.png" && <div className={`d-flex flex-column mb-3 ${isSent ? " align-items-start" : "align-items-end"}`}>
                <div className=" d-flex column-gap-1 imgCont flex-wrap" style={{ maxWidth: "60%" }}>
                    {Attachments?.split(',').filter(name => name.trim() !== '').map((url, index) => (
                        <PreviewImage key={index} imgwithUrl={url}
                            filetype={url?.includes(".pdf")}
                        />
                    ))}
                </div>
                {!text && <small className={`${isSent ? "text-dark" : " text-muted"} d-block mt-1`} style={{ fontSize: "0.75rem" }}>
                    {time}
                </small>}
            </div>}
        </div>
    );
};
const ChatFooter = ({ ticket, GetSupportTicketChatDetails }) => {
    const { error, loading, recallRequest, response, sendApiRequest } = useFormDataApiRequest();
    const [files, setFiles] = useState({});
    const [message, setMessage] = useState("");
    const handleSendChat = async (e) => {
        e.preventDefault();
        try {
            const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"));
            const data = {
                TicketNo: ticket,
                Message: message,
                Attachments: "",
                AutoId: loggeduserdata?.AutoID,
                LoginToken: loggeduserdata?.LoginToken,
                DeviceType: "Web",
                AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
            };
            sendApiRequest("POST", "/SendAssociateSupportMessage", data, files, "File", {
                onSuccess: (res) => {
                    GetSupportTicketChatDetails()
                    setFiles({})
                    setMessage("")
                },
                onStatus3: (res) => {
                }
            })
        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }
        finally {
        }
    };
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const allValid = files.every((item) => validateFileType(item));
        if (allValid) {
            setFiles(files);
        } else {
            console.warn("One or more files are invalid!");
        }
    };
    const handleRemoveReivew = (idx) => {
        const filterdata = Array.from(files).filter((file1, index) => index != idx)
        setFiles(filterdata);
    }
    return (
        <div className="card-footer">
            {/* Editable chat input */}

            <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-100 border-0 p-3" name="message" id="message" placeholder="Type your message..."></textarea>

            <div className="d-flex justify-content-between align-items-end">
                <div>
                    <label
                        className="btn btn-link py-0 px-2 text-body fs-9"
                        htmlFor="chatAttachment-0"
                    >
                        <GrAttachment className=" fw-bold fs-8" />

                    </label>
                    <input multiple onChange={handleFileChange} className="d-none" type="file" id="chatAttachment-0" />
                </div>
                {(message?.trim() || Object.entries(files)).length > 0 && <div onClick={handleSendChat}>
                    <button className="btn btn-dark fs-10" type="button">
                        {loading ? "Sending..." : "Send"}<i className="fa-solid fa-paper-plane ms-1"></i>
                    </button>
                </div>}
            </div>
            <div className='d-flex  mw-100 flex-wrap g-4 '>
                {Array.from(files).map((file1, index) => (<div className=' m-2'>
                    <PreviewImage
                        handleRemoveReivew={() => handleRemoveReivew(index)}
                        isPreview={URL.createObjectURL(file1)}
                        key={index}
                        imgwithUrl={URL.createObjectURL(file1)}
                        filetype={file1?.type}
                        pdfHeight={100}
                    /></div>))}

            </div>

        </div>
    );
};


