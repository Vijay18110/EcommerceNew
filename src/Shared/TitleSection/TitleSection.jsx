import React from 'react'
import store from '../../Redux/Store';

const TitleSection = ({ text }) => {
    const { appType } = store.getState().uiReducers;

    return (
        // ${appType === "Business" ? "text-dark " : "text-org"}
        <div class={`mb-0  h3 headingColor `}>{text}</div>

    )
}
export default TitleSection

// import React from "react";
// import store from "../../Redux/Store";

// const TitleSection = ({ text }) => {
//     const { appType } = store.getState().uiReducers;

//     const titleClass =
//         appType === "Business"
//             ? "text-dark"
//             : "text-warning"; // orange for non-business

//     return (
//         <div className="mb-4">
//             <h2
//                 className={`fw-bold display-6 ${titleClass} position-relative d-inline-block`}
//             >
//                 {text}
//                 <span
//                     className="d-block position-absolute start-0 bottom-0 w-50 border-3 border-primary"
//                     style={{ borderBottom: "3px solid var(--bs-primary)", marginTop: "4px" }}
//                 ></span>
//             </h2>
//         </div>
//     );
// };

// export default TitleSection;
