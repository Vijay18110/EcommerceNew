// import avatar1 from "../../../../../assets/img/noImg.png";
// const SiteVisitCard = ({ visit }) => {
//   return (
//     <div className="col-12 mb-1">
//       <div
//         className={`${visit?.Status === "Waiting for approval"
//           ? "border border-warning-subtle card my-2"
//           : visit?.Status === "Cancelled" || visit?.Status === "Expired"
//             ? "border border-danger-subtle card my-2"
//             : visit?.Status === "Completed"
//               ? "border border-success-subtle card my-2"
//               : "border border-primary-subtle card my-2"
//           }`}
//       >
//         <div className="card-body translate-site">
//           <div className="position-absolute top-0 translate-middle">
//             <span
//               className={`${visit?.Status === "Waiting for approval"
//                 ? "btn btn-subtle-warning"
//                 : visit?.Status === "Cancelled" || visit?.Status === "Expired"
//                   ? "btn btn-subtle-danger"
//                   : visit?.Status === "Completed"
//                     ? "btn btn-subtle-success"
//                     : "btn btn-subtle-primary"
//                 }`}
//             >
//               {visit?.Status}{" "}
//             </span>
//           </div>
//           <div className="row">
//             <div className="col-md-6">
//               <div className="d-flex align-items-center">
//                 <div className="flex-shrink-0">
//                   <img alt="" className="thumb-lg rounded-circle" />
//                 </div>
//                 <div className="flex-grow-1 text-truncate">
//                   <h4 className="m-0 fw-semibold headingColor fs-16">
//                     {visit?.ProjectName}
//                   </h4>
//                   <p className="text-muted text-color mb-0 fs-13">
//                     <span className="text-primary">Client : </span>
//                     {visit?.CustomerName}
//                   </p>
//                   <p className="text-muted text-color mb-0 fs-13">
//                     <span className="text-primary">AGM : </span>
//                     {visit?.AGM}
//                   </p>
//                   <p className="text-muted text-color mb-0 fs-13">
//                     <span className="text-primary">Team : </span>
//                     {visit?.Team}
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 text-lg-end">
//               <h6 className="fw-semibold m-0">
//                 <span className="text-primary"> Visit :</span>{" "}
//                 <span className="text-muted text-color fw-normal">
//                   {visit?.SiteVisitDate}
//                 </span>
//               </h6>
//               <h6 className="fw-semibold  mb-0 mt-2">
//                 <span className="text-primary"> Time :</span>{" "}
//                 <span className="text-muted text-color fw-normal">{visit?.TimeSlot}</span>
//               </h6>
//             </div>
//           </div>

//           <div className="mt-1">
//             <div className="d-flex justify-content-between">
//               <p className="text-muted text-color text-end mb-1">
//                 <span className="text-primary">Created:</span>{" "}
//                 {visit?.CreatedDate}
//               </p>
//               {/* <h6 className="fw-semibold m-0 align-self-center">
//                                 Status : <span className="text-muted fw-normal">{visit?.Status}</span>
//                             </h6> */}
//             </div>
//             <p className="text-muted text-color mb-1">
//               {" "}
//               <span className="text-primary">Driver Name:</span>{" "}
//               {visit?.DriverName ? visit?.DriverName : "----"}
//             </p>
//             <p className="text-muted text-color mb-1">
//               {" "}
//               <span className="text-primary">Driver Contact:</span>{" "}
//               {visit?.DriverContact ? visit?.DriverContact : "----"}
//             </p>
//             <p className="text-muted text-color mb-1">
//               {" "}
//               <span className="text-primary">Pickup:</span>{" "}
//               {visit?.PickupLocation}
//             </p>
//             <p className="text-muted text-color mb-1">
//               {" "}
//               <span className="text-primary">Vehicle Name:</span>{" "}
//               {visit?.VehicleName ? visit?.VehicleName : "----"}
//             </p>
//             {/* <p className="text-muted mb-1"><span className="text-primary">Associate:</span>   {visit?.AssociateName} ({visit?.AssociateCode})</p> */}
//             <div className="d-flex justify-content-between">
//               <div className="img-group d-flex justify-content-center align-items-center">
//                 <p className="  mb-1">
//                   <span className="text-primary"> Persons :</span>{" "}
//                   <strong className="text-muted text-color fw-normal ms-3">
//                     {visit?.NoofPerson}
//                   </strong>
//                 </p>
//                 <a className="user-avatar position-relative d-inline-block">
//                   {Array.from({ length: visit?.NoofPerson }, (_, i) => i).map(
//                     (item, idx) => (
//                       <img
//                         style={{ width: "25px", marginLeft: -14 + "px" }}
//                         src={avatar1}
//                         alt="avatar"
//                         className="thumb-md shadow-sm rounded-circle"
//                       />
//                     )
//                   )}
//                 </a>
//               </div>

//             </div>
//           </div>

//           <hr className="hr-dashed" />

//           <div className="row mt-3">
//             <div className="col-lg">
//               <div className="d-flex">
//                 <i className="iconoir-headset align-self-center text-secondary fs-24"></i>
//                 <div className="d-block align-self-center ms-2">
//                   <h6 className="m-0">
//                     {" "}
//                     <span className="text-primary">Mobile No</span>{" "}
//                   </h6>
//                   <p className="mb-0 text-color text-muted">{visit?.MobileNo}</p>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-auto">
//               <div className="d-flex">
//                 <i className="iconoir-headset align-self-center text-secondary fs-24"></i>
//                 <div className="d-block align-self-center ms-2">
//                   <h6 className="m-0">
//                     {" "}
//                     <span className="text-primary">Email</span>{" "}
//                   </h6>
//                   <p className="mb-0 text-color text-muted">
//                     {visit?.EmailId.toLowerCase()}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SiteVisitCard;


// import { motion } from "framer-motion";
// import avatar1 from "../../../../../assets/img/noImg.png";

// const SiteVisitCard = ({ visit, index, length }) => {
//   const getStatusClass = () => {
//     switch (visit?.Status) {
//       case "Waiting for approval":
//         return "warning";
//       case "Cancelled":
//       case "Expired":
//         return "danger";
//       case "Completed":
//         return "success";
//       default:
//         return "primary";
//     }
//   };

//   const statusClass = getStatusClass();

//   return (

//     <div className={`${length === 1 ? "col-12 mb-3" : "col-12 col-md-6 col-lg-4 mb-3"}`}>
//       <motion.div
//         className={`card border-0 shadow-sm border-top border-${statusClass} border-4`}
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         whileHover={{
//           y: -5,
//           boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
//           transition: { duration: 0.3 },
//         }}
//         transition={{ duration: 0.4, ease: "easeOut" }}
//       >
//         {/* Header */}
//         <div
//           className={`px-3 py-2 d-flex justify-content-between rounded-top bg-${statusClass} ${statusClass === "warning" ? "text-dark" : "text-white"}`}
//         >
//           <span className="textColor text-uppercase">{visit?.Status}</span>
//           <small className="value d-flex align-items-center">
//             <i className="bi bi-calendar-event me-1"></i>{visit?.SiteVisitDate}
//           </small>
//         </div>

//         {/* Body */}
//         <div className="px-3 py-2">
//           <div>
//             <span className="label">Project:</span> <span className="value">{visit?.ProjectName}</span>
//           </div>
//           <div>
//             <span className="label">Client:</span> <span className="value">{visit?.CustomerName}</span>
//           </div>
//           <div>
//             <span className="label">AGM:</span> <span className="value">{visit?.AGM}</span> |
//             <span className="label">Team:</span> <span className="value">{visit?.Team}</span>
//           </div>
//           <div className="d-flex justify-content-between mt-1">
//             <div className="label">Time Slot: <span className="value d-flex align-items-center"><i className="bi bi-clock me-1"></i>{visit?.TimeSlot}</span></div>
//             <div className="label">Created: <span className="value d-flex align-items-center"><i className="bi bi-calendar-plus me-1"></i>{visit?.CreatedDate}</span></div>
//           </div>

//           <hr className="my-1" />

//           <div>
//             <span className="label">Driver:</span> <span className="value">{visit?.DriverName || "----"} {visit?.DriverContact || ""}</span>
//           </div>
//           <div>
//             <span className="label">Pickup:</span> <span className="value">{visit?.PickupLocation || "----"}</span>
//           </div>
//           <div>
//             <span className="label">Vehicle:</span> <span className="value">{visit?.VehicleName || "----"}</span>
//           </div>

//           <div className="d-flex align-items-center mt-1">
//             <div className="label ">Persons: <span className="value">{visit?.NoofPerson}</span></div>
//             <div className="d-flex align-items-center">
//               {Array.from({ length: visit?.NoofPerson || 0 }).map((_, idx) => (
//                 <motion.img
//                   key={idx}
//                   src={avatar1}
//                   alt="avatar"
//                   className="rounded-circle shadow-sm"
//                   whileHover={{ scale: 1.08 }}
//                   transition={{ type: "spring", stiffness: 200, damping: 10 }}
//                   style={{ width: "25px", height: "25px", marginLeft: idx > 0 ? "-10px" : 0, border: "2px solid #fff" }}
//                 />
//               ))}
//             </div>
//           </div>

//           <hr className="my-1" />

//           <div className="d-flex justify-content-between">
//             <div className="d-flex align-items-center">
//               <i className="bi bi-telephone  "></i>
//               <div>
//                 <div className="label">Mobile No</div>
//                 <div className="value">{visit?.MobileNo}</div>
//               </div>
//             </div>
//             <div className="d-flex align-items-center">
//               <i className="bi bi-envelope me-2"></i>
//               <div>
//                 <div className="label">Email</div>
//                 <div className="value">{visit?.EmailId?.toLowerCase()}</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>




//   );
// };

// export default SiteVisitCard;




import { motion } from "framer-motion";
import avatar1 from "../../../../../assets/img/noImg.png";
const SiteVisitCard = ({ visit, index, length }) => {
  const getStatusClass = () => {
    switch (visit?.Status) {
      case "Waiting for approval":
        return "warning";
      case "Cancelled":
      case "Expired":
        return "danger";
      case "Completed":
        return "success";
      default:
        return "primary";
    }
  };

  const statusClass = getStatusClass();

  return (
    <div
      className={`${length === 1 ? "col-12 mb-3" : "col-12 col-md-6 col-lg-4 mb-3"
        }`}
    >
      <motion.div
        className={`card  border-start border-end shadow-sm   border-${statusClass} border-4 rounded-4`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          y: -5,
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          transition: { duration: 0.3 },
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Header */}
        <div
          className={`px-3 py-2 rounded-top shadow   d-flex justify-content-between align-items-center`}
        >

          <span className={` badge bg-${statusClass} `}>{visit?.Status}</span>
          <small className="value d-flex align-items-center">
            <i className="bi bi-calendar-event me-1"></i>
            {visit?.SiteVisitDate}
            <div className="level">
              <i className="bi bi-clock me-1"></i>
              <span className="value">{visit?.TimeSlot}</span>
            </div>
          </small>
        </div>

        {/* Body */}
        <div className="px-3 py-2 ">
          <div className="mb-1 d-flex justify-content-between">
            <span className="level">Client:
              <span className="value text-uppercase fw-bolder">{visit?.CustomerName}</span>
            </span>{" "}
            <span className="level">Project:<span className="value fw-bolder">{visit?.ProjectName}</span></span>{" "}
          </div>
          <div className="mb-1 d-flex justify-content-between">
            <span className="level">
              AGM: <span className="value">{visit?.AGM}</span>
            </span>
            <span className="level">
              Team: <span className="value">{visit?.Team}</span>
            </span>
          </div>
          <div className="d-flex justify-content-between align-items-center mb-1">
            <div className="level">
              <i className="bi bi-calendar-plus me-1"></i>
              <span className="value">{visit?.CreatedDate}</span>
            </div>
          </div>
          <hr className="my-2" />
          <div className="mb-1 d-flex justify-content-between">
            <div  >
              <span className="level">Driver:</span>{" "}
              <span className="value">
                {visit?.DriverName || "----"} {visit?.DriverContact || ""}
              </span>
            </div>
            <div >
              <span className="level">Pickup:</span>{" "}
              <span className="value">{visit?.PickupLocation || "----"}</span>
            </div>
          </div>
          <div className="mb-2">
            <span className="level">Vehicle:</span>{" "}
            <span className="value">{visit?.VehicleName || "----"}</span>
          </div>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <div className="level">
              Persons: <span className="value">{visit?.NoofPerson}</span>
            </div>
            <div className="d-flex align-items-center">
              {Array.from({ length: visit?.NoofPerson || 0 }).map((_, idx) => (
                <motion.img
                  key={idx}
                  src={avatar1}
                  alt="avatar"
                  className="rounded-circle shadow-sm"
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  style={{
                    width: "22px",
                    height: "22px",
                    marginLeft: idx > 0 ? "-8px" : 0,
                    border: "2px solid #fff",
                  }}
                />
              ))}
            </div>
          </div>
          <hr className="my-2" />
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-telephone"></i>
              <div>
                <div className="value">{visit?.MobileNo}</div>
              </div>
            </div>
            <div className="d-flex align-items-center   column-gap-2">
              <div className="value text-truncate" style={{ maxWidth: 120 }}>
                <i className="bi bi-envelope me-2"></i>
                {visit?.EmailId?.toLowerCase()}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SiteVisitCard;
