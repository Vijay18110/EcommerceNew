import React, { useEffect } from 'react'
import EventImg from "../../../../assets/img/event.jpg"
import useApiRequest from '../../../../Hooks/apiReq'
import { useNavigate } from 'react-router-dom'
import TitleSection from '../../../../Shared/TitleSection/TitleSection'

const UpdatedNews = () => {
    const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest()
    const [data, setData] = React.useState([{
        CreatedOn: "2025-09-08",
        EventImg: EventImg,
        News: "Film Festival 2025",
        Link: "/events/film-festival-2025",
        StartTime: "12:30 PM",
        EndTime: "10:00 PM",
        Organizer: "IAFM - International Academy of Film and Media",
        OrganizerLink: "/organizers/iafm",
        Location: "Tavern on the Green, New York"
    }, {
        CreatedOn: "2025-09-08",
        EventImg: EventImg,
        News: "Film Festival 2025",
        Link: "/events/film-festival-2025",
        StartTime: "12:30 PM",
        EndTime: "10:00 PM",
        Organizer: "IAFM - International Academy of Film and Media",
        OrganizerLink: "/organizers/iafm",
        Location: "Tavern on the Green, New York"
    }
    ])
    const navigate = useNavigate()
    const getUpdatedNewslist = () => {
        const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"))
        const payload = {
            AutoId: loggedUser?.AutoID,
            DeviceType: "Web",
            AppVersion: loggedUser?.AppVersion,
            LoginToken: loggedUser?.LoginToken,
        }
        sendApiRequest("POST", "/GetNewsList", payload, {
            onSuccess: (res) => {
                setData(res?.Response?.NewsListData)
                console.log(res)
            },
            onStatus3: () => {
                navigate("/login")
            }
        })
    }
    // useEffect(() => {
    //     getUpdatedNewslist()
    // }, [])
    return (
        <div className='col-12 col-xl-6 col-xxl-3'>
            <div className="card border h-100 w-100 overflow-hidden">
                <div className='card-body p-3'>
                    <div class="row g-0 pb-2 border-bottom border-dashed align-items-end justify-content-between">
                        <div class="col-auto">
                            <h4 class="flex-1 mb-0 text-nowrap p-1">Update News</h4>
                        </div>
                        <div class="col-auto"><a class="fw-bold fs-9 me-2">See more</a></div>
                    </div>
                    {/* {data?.length > 0 && data?.map((item, index) => (<div key={index} class="p-3 border-bottom border-translucent border-dashed">
                        <div className='row g-2'>
                            <div className='col-lg-3'>
                                <img className='rounded w-100 object-fit-cover' src={EventImg} alt="" />
                            </div>
                            <div className='col-lg-9'>
                                <div className='d-flex flex-between-center'>
                                    <p class="text-warning fs-10 mb-0 fw-bold mb-1">{item?.CreatedOn}</p>
                                    <p class="fs-9 text-body-tertiary fw-bold mb-1"><span class="fa-solid fa-clock text-body-secondary me-1"></span>12.30PM - 10PM</p>
                                    <div class="btn-reveal-trigger">
                                        <button class="btn btn-sm dropdown-toggle dropdown-caret-none transition-none d-flex btn-reveal" type="button" data-bs-toggle="dropdown" data-boundary="window" aria-haspopup="true" aria-expanded="false" data-bs-reference="parent"><span class="fas fa-ellipsis-h"></span></button>
                                        <div class="dropdown-menu dropdown-menu-end py-2"><a class="dropdown-item" href="#!">Edit</a><a class="dropdown-item text-danger" href="#!">Delete</a><a class="dropdown-item" href="#!">Download</a><a class="dropdown-item" href="#!">Report abuse</a></div>
                                    </div>
                                </div>
                                <a class="text-primary-hover text-body-highlight fw-bold line-clamp-1 lh-base" href="#!">{item?.News}</a>
                                <p class="text-body-secondary fs-9 mb-2">Organized by <br /><a class="fw-bold text-primary" href="#!">IAFM- International Academy of Film and Media</a></p>
                                <p class="fs-9 text-body-tertiary fw-bold mb-0"><span class="fa-solid fa-map-marker-alt text-body-secondary me-1"></span>Tavern on the Greend, New York</p>
                            </div>
                        </div>
                    </div>))} */}
                    {data?.length > 0 &&
                        data.map((item, index) => (
                            <div
                                key={index}
                                className="p-3 border-bottom border-translucent border-dashed"
                            >
                                <div className="row g-2">
                                    {/* Event Image */}
                                    <div className="col-lg-3">
                                        <img
                                            className="rounded w-100 object-fit-cover"
                                            src={item?.EventImg || EventImg} // fallback if no image
                                            alt={item?.News || "Event"}
                                        />
                                    </div>

                                    <div className="col-lg-9">
                                        <div className="d-flex flex-between-center">
                                            {/* Created Date */}
                                            <p className="text-warning fs-10 mb-0 fw-bold mb-1">
                                                {item?.CreatedOn}
                                            </p>

                                            {/* Time */}
                                            <p className="fs-9 text-body-tertiary fw-bold mb-1">
                                                <span className="fa-solid fa-clock text-body-secondary me-1"></span>
                                                {item?.StartTime} - {item?.EndTime}
                                            </p>

                                            {/* Dropdown */}
                                            <div className="btn-reveal-trigger">
                                                {/* <button
                                                    className="btn btn-sm dropdown-toggle dropdown-caret-none transition-none d-flex btn-reveal"
                                                    type="button"
                                                    data-bs-toggle="dropdown"
                                                    data-boundary="window"
                                                    aria-haspopup="true"
                                                    aria-expanded="false"
                                                    data-bs-reference="parent"
                                                >
                                                    <span className="fas fa-ellipsis-h"></span>
                                                </button> */}
                                                <div className="dropdown-menu dropdown-menu-end py-2">
                                                    <a className="dropdown-item" href="#!">Edit</a>
                                                    <a className="dropdown-item text-danger" href="#!">Delete</a>
                                                    <a className="dropdown-item" href="#!">Download</a>
                                                    <a className="dropdown-item" href="#!">Report abuse</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Event Title */}
                                        <a
                                            className="text-primary-hover text-body-highlight fw-bold line-clamp-1 lh-base"
                                            href={item?.Link || "#!"}
                                        >
                                            {item?.News}
                                        </a>

                                        {/* Organizer */}
                                        <p className="text-body-secondary fs-9 mb-2">
                                            Organized by <br />
                                            <a
                                                className="fw-bold text-primary"
                                                href={item?.OrganizerLink || "#!"}
                                            >
                                                {item?.Organizer}
                                            </a>
                                        </p>

                                        {/* Location */}
                                        <p className="fs-9 text-body-tertiary fw-bold mb-0">
                                            <span className="fa-solid fa-map-marker-alt text-body-secondary  "></span>
                                            {item?.Location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}

                </div>
            </div>
        </div>
    )
}

export default UpdatedNews