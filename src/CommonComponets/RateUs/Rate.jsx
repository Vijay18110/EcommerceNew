import React, { useState } from 'react'
import './Rate.css'
import useApiRequest from '../../Hooks/apiReq';
import { toast } from 'react-toastify';
import { BiSend } from 'react-icons/bi';
import { BsFillSendArrowDownFill } from 'react-icons/bs';
const Rate = ({ ticketNo, handleCloseModal, fetchTickets }) => {
    const { error, loading, response, sendApiRequest, status } = useApiRequest();
    const [ticket, setTicketNo] = useState(ticketNo && ticketNo);
    const [rate, setRate] = useState(0);
    const [fMessage, setfMessage] = useState("");
    const handleRateReqAPI = async () => {
        if (!rate) {
            toast.error("Please Rate First!");
            return;
        }
        const getLoaggedInUser = await JSON.parse(sessionStorage.getItem("loggedInUser"));
        const ReqData = {
            TicketNo: ticket,
            RatingNumber: rate,
            Feedback: fMessage?.trim(),
            AutoId: getLoaggedInUser.AutoID,
            LoginToken: getLoaggedInUser.LoginToken,
            DeviceType: "Web",
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion
        }
        await sendApiRequest("POST", "/SaveSupportTicketfeedBack", ReqData, {
            onSuccess: () => {
                toast.success("Rating Sent Successfully");
                fetchTickets()
            }
        });
        handleCloseModal()
    };

    return (
        <div class="rating-card">
            <div class="text-wrapper">
                <p class="text-primary1">Please Rate Your Experience</p>
                <p class="text-secondary2 fs-9">to help us serve you better</p>
            </div>
            <div class="rating-stars-container">
                <input value="star-5" name="star" id="star-5" type="radio" />
                <label onClick={() => setRate(5)} for="star-5" class="star-label">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"
                            pathLength="360"
                        ></path>
                    </svg>
                </label>
                <input value="star-4" name="star" id="star-4" type="radio" />
                <label onClick={() => setRate(4)} for="star-4" class="star-label">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"
                            pathLength="360"
                        ></path>
                    </svg>
                </label>
                <input value="star-3" name="star" id="star-3" type="radio" />
                <label onClick={() => setRate(3)} for="star-3" class="star-label">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"
                            pathLength="360"
                        ></path>
                    </svg>
                </label>
                <input value="star-2" name="star" id="star-2" type="radio" />
                <label onClick={() => setRate(2)} for="star-2" class="star-label">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"
                            pathLength="360"
                        ></path>
                    </svg>
                </label>
                <input value="star-1" name="star" id="star-1" type="radio" />
                <label onClick={() => setRate(1)} for="star-1" class="star-label">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"
                            pathLength="360"
                        ></path>
                    </svg>
                </label>
            </div>
            <div class="form-floating w-100 " style={{ borderRadius: "0rem" }}>
                <textarea
                    class="form-control"
                    id="query"
                    type="text"
                    onChange={(e) => setfMessage(e.target.value)}
                    value={fMessage}
                    placeholder="Query"
                    style={{ height: "42px", scrollbarWidth: "none" }}
                ></textarea>
                <label for="query">Query</label>
            </div>
            <div class="">
                <button onClick={handleRateReqAPI} className='btn btn-success  rounded-pill shadow '>Send <BsFillSendArrowDownFill className=' text-light' /></button>
            </div>
        </div>
    )
}

export default Rate