

// import React, { useEffect, useState } from 'react';
// import useApiRequest from '../../../../../Hooks/apiReq';
// import SelectBox from '../../../../../Shared/SelectBox';
// import SupportTicketCard from './SupportTicketCard';
// import Loader from '../../../../../CommonComponets/Loader';
// import { useNavigate } from 'react-router-dom';
// import Buttonbox from '../../../../../Shared/ButtonBox/Buttonbox';
// import TitleSection from '../../../../../Shared/TitleSection/TitleSection';
// import InputBox from '../../../../../Shared/InputBox';
// import { useTransition } from 'react';
// import SpinnerLoader from '../../../../../CommonComponets/SpinnerLoader';
// import Sidebar from '../../../../../CommonComponets/SideBar';
// import CreateSupportTicketSlider from '../CreateSupportTicketSlider/CreateSupportSlider';
// const statusOptions = [
//     { Name: "All", Id: "" },
//     { Name: "Closed", Id: "Closed" },
//     { Name: "Answered", Id: "Answered" },
//     { Name: "Opened", Id: "Opened" },
// ];
// const SupportTicketList = () => {
//     const [search, setSearch] = useState("");
//     const [isFiltering, startTransition] = useTransition();
//     const navigate = useNavigate()
//     const [ticketList, setTicketList] = useState([]);
//     const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest();
//     const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//     const fetchTickets = () => {
//         const requestData = {
//             AssoId: loggedInUser.AutoID,
//             PAGESIZE: "",
//             LoginToken: loggedInUser.LoginToken,
//             bigintCreatedBy: loggedInUser.AutoID,
//             DeviceType: "Web",
//             AppVersion: loggedInUser?.AppVersion,
//         };
//         sendApiRequest("POST", "/GetSupportTicketList", requestData, {
//             onSuccess: (res) => {
//                 setTicketList(res?.Response?.SupportTicketListData || []);
//                 console.log(res);
//             }
//         }, true);
//     };
//     useEffect(() => {
//         fetchTickets();
//     }, []);
//     const [selectedOpton, setSelectedOption] = useState("");
//     const handleStatusChange = (e) => {
//         startTransition(() => {
//             const selectedStatus = e.target.value;
//             setSelectedOption(selectedStatus)
//             if (!selectedStatus) {
//                 setTicketList(response.SupportTicketListData || []);
//                 return;
//             }
//             const filtered = (response?.SupportTicketListData || []).filter(
//                 (ticket) => ticket?.Status?.toLowerCase()?.trim() === selectedStatus.toLowerCase()?.trim()
//             );
//             setTicketList(filtered);
//         })
//     };
//     const handleSearching = (value, name) => {
//         startTransition(() => {
//             setSearch(value)
//             if (!value.trim()) {
//                 setTicketList(response?.SupportTicketListData);
//                 return;
//             }
//             const filterdata = response?.SupportTicketListData.filter((item) => {
//                 return (
//                     item?.TicketNo?.toLowerCase()?.includes(value.toLowerCase())
//                 );
//             });
//             // console.log(filterdata)
//             setTicketList(filterdata);
//         })
//     };

//     const [isCreateTicket, setIsCreateTicket] = useState(false)
//     return (
//         <div className="content">
//             <div className="mb-9">
//                 <div className="row g-2 mb-4">
//                     <div className="col-auto">
//                         <TitleSection text="My Support Ticket(s)" />

//                     </div>
//                 </div>
//                 <ul className="nav nav-links mb-3 mb-lg-2 mx-n3">
//                     <li className="nav-item">
//                         <a className="nav-link active" aria-current="page">
//                             <span>All </span>
//                             <span className="text-body-tertiary fw-semibold">({ticketList?.length})</span>
//                         </a>
//                     </li>
//                 </ul>
//                 <div className="mb-4">
//                     <div className="row d-flex justify-content-between g-3">
//                         <div className="col-sm-6 col-lg-4">
//                             <InputBox
//                                 id="subject"
//                                 type="search"
//                                 onChange={(e) => handleSearching(e.target.value, "")}
//                                 value={search}
//                                 placeholder="Search by Support Ticket"
//                                 label="Search by Support Ticket"
//                             />
//                         </div>
//                         <div className="col-lg-3 col-sm-6">
//                             <SelectBox
//                                 id="ticket-status-filter"
//                                 label="Filter"
//                                 options={statusOptions}
//                                 value={selectedOpton}
//                                 onChange={handleStatusChange}
//                             />
//                         </div>
//                         <div className="col-md-5 col-6 text-lg-end">
//                             <Buttonbox text={"Add SupportTicket"} handleClick={() => setIsCreateTicket(!isCreateTicket)} />
//                         </div>
//                     </div>
//                 </div>

//                 {/* create support ticket slider */}

//                 {isCreateTicket && <Sidebar heading="Create Support Ticket" setIsFilter={() => setIsCreateTicket(false)} >
//                     <CreateSupportTicketSlider fetchTickets={fetchTickets} setIsCreateTicket={setIsCreateTicket} />
//                 </Sidebar>}

//                 <div className="row">
//                     <div className="col-12">
//                         <div className="card">
//                             {isFiltering && <SpinnerLoader />}
//                             <div className="row my-3 px-2">
//                                 {ticketList.length > 0 ? (
//                                     ticketList.map((ticket, index) => (
//                                         <SupportTicketCard fetchTickets={fetchTickets} key={index} ticket={ticket} />
//                                     ))
//                                 ) : (!loading &&
//                                     <p className="text-danger text-center fs-4">
//                                         No support tickets found :)
//                                     </p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             {loading && <Loader />}
//         </div>
//     );
// };

// export default SupportTicketList;






import React, { useEffect, useState } from 'react';
import useApiRequest from '../../../../../Hooks/apiReq';
import SelectBox from '../../../../../Shared/SelectBox';
import SupportTicketCard from './SupportTicketCard';
import Loader from '../../../../../CommonComponets/Loader';
import { useNavigate } from 'react-router-dom';
import Buttonbox from '../../../../../Shared/ButtonBox/Buttonbox';
import TitleSection from '../../../../../Shared/TitleSection/TitleSection';
import InputBox from '../../../../../Shared/InputBox';
import { useTransition } from 'react';
import SpinnerLoader from '../../../../../CommonComponets/SpinnerLoader';
import Sidebar from '../../../../../CommonComponets/SideBar';
import CreateSupportTicketSlider from '../CreateSupportTicketSlider/CreateSupportSlider';
const statusOptions = [
    { Name: "All", Id: "" },
    { Name: "Closed", Id: "Closed" },
    { Name: "Answered", Id: "Answered" },
    { Name: "Opened", Id: "Opened" },
];
const SupportTicketList = () => {
    const [search, setSearch] = useState("");
    const [isFiltering, startTransition] = useTransition();
    const navigate = useNavigate()
    const [ticketList, setTicketList] = useState([]);
    const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest();
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const fetchTickets = () => {
        const requestData = {
            AssoId: loggedInUser.AutoID,
            PAGESIZE: "",
            LoginToken: loggedInUser.LoginToken,
            bigintCreatedBy: loggedInUser.AutoID,
            DeviceType: "Web",
            AppVersion: loggedInUser?.AppVersion,
        };
        sendApiRequest("POST", "/GetSupportTicketList", requestData, {
            onSuccess: (res) => {
                setTicketList(res?.Response?.SupportTicketListData || []);
                console.log(res);
            }
        }, true);
    };
    useEffect(() => {
        fetchTickets();
    }, []);
    const [selectedOpton, setSelectedOption] = useState("");
    const handleStatusChange = (e) => {
        startTransition(() => {
            const selectedStatus = e.target.value;
            setSelectedOption(selectedStatus)
            if (!selectedStatus) {
                setTicketList(response.SupportTicketListData || []);
                return;
            }
            const filtered = (response?.SupportTicketListData || []).filter(
                (ticket) => ticket?.Status?.toLowerCase()?.trim() === selectedStatus.toLowerCase()?.trim()
            );
            setTicketList(filtered);
        })
    };
    const handleSearching = (value, name) => {
        startTransition(() => {
            setSearch(value)
            if (!value.trim()) {
                setTicketList(response?.SupportTicketListData);
                return;
            }
            const filterdata = response?.SupportTicketListData.filter((item) => {
                return (
                    item?.TicketNo?.toLowerCase()?.includes(value.toLowerCase())
                );
            });
            // console.log(filterdata)
            setTicketList(filterdata);
        })
    };

    const [isCreateTicket, setIsCreateTicket] = useState(false)
    return (
        <div className="content">
            <div className="mb-9">
                <div className="row g-2 mb-4">
                    <div className="col-auto">
                        <TitleSection text="My Support Ticket(s)" />

                    </div>
                </div>
                <ul className="nav nav-links mb-3 mb-lg-2 mx-n3">
                    <li className="nav-item">
                        <a className="nav-link text-color active" aria-current="page">
                            <span>All </span>
                            <span className=" fw-semibold">({ticketList?.length})</span>
                        </a>
                    </li>
                </ul>
                <div className="mb-4">
                    <div className="row d-flex justify-content-between g-3">
                        <div className="col-sm-6 col-lg-4">
                            <InputBox
                                id="subject"
                                type="search"
                                onChange={(e) => handleSearching(e.target.value, "")}
                                value={search}
                                placeholder="Search by Support Ticket"
                                label="Search by Support Ticket"
                            />
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <SelectBox
                                id="ticket-status-filter"
                                label="Filter"
                                options={statusOptions}
                                value={selectedOpton}
                                onChange={handleStatusChange}
                            />
                        </div>
                        <div className="col-md-5 col-6 text-lg-end">
                            <Buttonbox text={"Add SupportTicket"} handleClick={() => setIsCreateTicket(!isCreateTicket)} />
                        </div>
                    </div>
                </div>

                {/* create support ticket slider */}

                {isCreateTicket && <Sidebar heading="Create Support Ticket" setIsFilter={() => setIsCreateTicket(false)} >
                    <CreateSupportTicketSlider fetchTickets={fetchTickets} setIsCreateTicket={setIsCreateTicket} />
                </Sidebar>}




                {isFiltering && <SpinnerLoader />}
                <div className="row my-3  ">
                    {ticketList.length > 0 ? (
                        ticketList.map((ticket, index) => (
                            <SupportTicketCard fetchTickets={fetchTickets} key={index} ticket={ticket} />
                        ))
                    ) : (!loading &&
                        <p className="text-danger text-center fs-6">
                            No support tickets found :)
                        </p>
                    )}
                </div>


            </div>
            {loading && <Loader />}
        </div>
    );
};

export default SupportTicketList;


