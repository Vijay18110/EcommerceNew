import React from 'react'

const FounderCard = ({ card }) => {
    return (
        <div
            className="col-lg-4 col-sm-12 d-flex m-2 m-lg-0"

        >
            <div className="card flex-fill bg-dark
            text-white
            ">
                <div className="card-body">
                    <div className="d-sm-flex text-center align-items-center justify-content-between">
                        <span
                            style={{ height: "40px", width: "40px" }}
                            className={`avatar d-inline-flex justify-content-center align-items-center text-white avatar-md rounded ${card.bg} mb-3`}
                        >
                            {/* <i> */}
                            {card.icon}
                            {/* </i> */}
                        </span>
                        <div>
                            <h2 className={`mb-1 text-white`}>
                                {card.value}
                            </h2>
                            <p className="fs-13 mt-2">{card.label}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FounderCard