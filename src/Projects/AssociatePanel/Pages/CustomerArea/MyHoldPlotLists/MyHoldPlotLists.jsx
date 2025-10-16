// import React, { useEffect, useMemo, useState } from "react";
// import InputBox from "../../../../../Shared/InputBox";
// import SelectBox from "../../../../../Shared/SelectBox";
// import useApiRequest from "../../../../../Hooks/apiReq";
// import { useGetDropDownDataOFPLOT } from "../../../../../Hooks/PlotDRop";
// import Tooltip from "../../../componets/ToolTip/ToolTip";
// import { toast } from "react-toastify";
// import { Link } from "react-router-dom";
// import { BsInfoCircle } from "react-icons/bs";
// import { Pagination } from "../../../componets/Pagination/Pagination";
// import Loader from "../../../../../CommonComponets/Loader";
// import { convertToINRFormat } from "../../../../../Utils/INRConvert";
// import SelectBoxWithSeach from "../../../../../Shared/SelectBoxWithSearch";
// import { motion } from "framer-motion";

// import SpinnerLoader from "../../../../../CommonComponets/SpinnerLoader";
// import { SiPlotly } from "react-icons/si";
// const MyHoldPlotLists = () => {
// //-----------All states and function on onChange---------------
// const [lastFilters, setLastFilters] = useState(null);
// const [filteredData, setFilteredData] = useState([]);
// const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
// const [currentPage, setCurrentPage] = useState(1);
// const [openToolTip, setOpenToolTip] = useState("");
// const [sitesData, setSitesData] = useState([]);
// const [plot, setPlot] = useState({
//   site: "",
//   propertyNumber: "",
//   available: false,
//   booked: false,
//   sold: false,
//   hold: false,
//   Block: "",
// });
// const { dropData: ddlBlockData } = useGetDropDownDataOFPLOT("ddlBlock", plot?.site);
// // console.log("ddlBlockData", ddlBlockData);
// const handleChange = (e) => {
//   setPlot((prev) => ({ ...prev, Block: "" }));
//   const { id, value, checked } = e.target;
//   if ((id !== "site") && id !== "propertyNumber" && id !== "Block") {
//     setPlot((prev) => ({ ...prev, [id]: checked === true ? true : false }));
//   }
//   else {
//     setPlot((prev) => ({ ...prev, [id]: value }));
//   }
// };
// // console.log("plot", plot);
// //-----------dropdown data for plot finder---------------

// const { dropData: ddlProjectData, loading: ddlProjectLoading } =
//   useGetDropDownDataOFPLOT("ddlProject");

// const options = ddlProjectData?.map((item) => ({
//   Id: item?.Id,
//   Name: item?.Name,
// }));



// // console.log(options)
// //-----------find plot api request---------------

// const { error, loading, response, sendApiRequest } = useApiRequest();
// let currentFilters;
// const handleSubmitDetails = () => {
//   currentFilters = {
//     site: plot.site,
//     Block: plot?.Block,
//     propertyNumber: plot.propertyNumber,
//     status: [
//       plot.available == true ? "N" : "",
//       plot.booked == true ? "Y" : "",
//       plot.hold == true ? "H" : "",
//       plot.sold == true ? "S" : "",
//     ]
//       .filter(Boolean)
//       .join(","),
//   };
//   if (!currentFilters.site) {
//     toast.error("Site is required", {
//       toastId: "plot"
//     });
//     return;
//   }
//   if (JSON.stringify(currentFilters) === JSON.stringify(lastFilters)) {
//     toast.info("No changes in filters. Data already fetched.", {
//       toastId: "plot"
//     });
//     return;
//   }
//   setCurrentPage(1);
//   // If filters have changed, fetch new data
//   const filterData = response?.HoldPlotList?.filter((plot) => {
//     const matchesSite = currentFilters.site ? plot.Project === ddlProjectData.find(p => p.Id === currentFilters.site)?.Name : true;
//     const matchesBlock = currentFilters.Block ? plot.Block === ddlBlockData.find(b => b.Id === currentFilters.Block)?.Name : true;
//     const matchesPropertyNumber = currentFilters.propertyNumber ? plot.PlotNo.toLowerCase().includes(currentFilters.propertyNumber.toLowerCase()) : true;
//     // return matchesSite || matchesBlock || matchesPropertyNumber;
//     return matchesSite && matchesBlock && matchesPropertyNumber;
//   })
//   setFilteredData(filterData)

//   return
//   sendApiRequest(
//     "POST",
//     "/GetHoldPlotList",
//     {
//       // ProjectID: currentFilters.site,
//       AutoId: loggedInUser?.AutoID,
//       BlockID: "",
//       strPlotNo: currentFilters.propertyNumber,
//       ynBookedStatus: currentFilters.status,
//       numArea: "",
//       numMinArea: "",
//       numMaxArea: "",
//       BookingType: "",
//       DeviceType: "Web",
//       AppVersion: loggedInUser?.AppVersion,
//       LoginToken: loggedInUser?.LoginToken,
//       PlotID: ""
//     },
//     {
//       onSuccess: (res) => {
//         console.log(res);
//       },
//     }
//   );
//   setLastFilters(currentFilters);
// };
// //-----------reset data----------
// const handleReset = () => {
//   setFilteredData(response?.HoldPlotList || []);
//   setPlot({
//     site: "",
//     propertyNumber: "",
//     available: false,
//     booked: false,
//     sold: false,
//     hold: false,
//   });
//   setLastFilters(null); // Clear last filter state

// };
// const { previousPlots, preLength } =
//   JSON.parse(sessionStorage.getItem("PreviousFilter")) || {};
// const plotsPerPage = 100;
// const indexOfLastPlot = currentPage * plotsPerPage;
// const indexOfFirstPlot = indexOfLastPlot - plotsPerPage;
// let currentPlots = [];
// currentPlots = (response || previousPlots)?.PlotList?.slice(
//   indexOfFirstPlot,
//   indexOfLastPlot
// );
// const paginate = (pageNumber) => setCurrentPage(pageNumber);
// const [HoldPlot, setHolldPlot] = useState({});
// const handleCloseModal = (p) => {
//   setHolldPlot(p);
//   setOpenModal((pre) => !pre);
// };
// const handleResponce = () => {
//   sessionStorage.setItem(
//     "PreviousFilter",
//     JSON.stringify({
//       previousPlots: response || previousPlots,
//       preLength: response?.PlotList?.length || preLength,
//     })
//   );
// };
// // ✅ New logic: Auto-load previous filters if returning from HoldPlot
// useEffect(() => {
//   sendApiRequest(
//     "POST",
//     "/GetHoldPlotList",
//     {
//       ProjectID: "",
//       AutoId: loggedInUser?.AutoID,
//       BlockID: "",
//       strPlotNo: "",
//       ynBookedStatus: "",
//       numArea: "",
//       numMinArea: "",
//       numMaxArea: "",
//       BookingType: "",
//       DeviceType: "Web",
//       AppVersion: loggedInUser?.AppVersion,
//       LoginToken: loggedInUser?.LoginToken,
//     },
//     {
//       onSuccess: (res) => {
//         console.log("res", res);
//         setFilteredData(res?.Response?.HoldPlotList || []);
//         console.log(res)
//         currentFilters = {
//           site: plot.site,
//           Block: plot?.Block,
//           propertyNumber: plot.propertyNumber,
//           status: [
//             plot.available == true ? "N" : "",
//             plot.booked == true ? "Y" : "",
//             plot.hold == true ? "H" : "",
//             plot.sold == true ? "S" : "",
//           ]
//             .filter(Boolean)
//             .join(","),
//         };
//       },
//     }
//   );
// }, []);
// //-----------set site data when ddlProjectData and plotsData change---------------
// useEffect(() => {
//   if (ddlProjectData && response?.HoldPlotList) {
//     const filteredData = response?.HoldPlotList
//       .map(item => ddlProjectData.find(it => it?.Name === item?.Project))
//       .filter(Boolean)
//       .filter((value, index, self) =>
//         index === self.findIndex(v => v.Name === value.Name)
//       )
//     setSitesData(filteredData)
//   }
// }, [response, ddlProjectData])
//   return (
//     <>
//       <div className="content">
//         <div className="row d-flex justify-content-center">
//           <div className="container-fluid">
//             <div className="">
//               {/* <div className="h4 mb-3">Customer Area</div> */}
//               <div className="h4 mb-3">Hold Plots List</div>
//               <div className="row my-3">
//                 <div className="col-sm-4 col-md-3">
//                   <SelectBoxWithSeach
//                     id="site"
//                     label="Select Site "
//                     options={sitesData}
//                     value={plot?.site || 0}
//                     onChange={handleChange}
//                     required={true}
//                   />
//                 </div>
//                 <div className="col-sm-4 col-md-3">
//                   <SelectBoxWithSeach
//                     id="Block"
//                     label="Select Block"
//                     options={ddlBlockData}
//                     value={plot?.Block || 0}
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="col-sm-4 col-md-3">
//                   <InputBox
//                     id="propertyNumber"
//                     type="text"
//                     placeholder="Property number"
//                     label="Property No."
//                     onChange={handleChange}
//                     value={plot?.propertyNumber}
//                   />
//                 </div>
//                 <div className="col-sm-4 col-md-3">
//                   <div className="d-flex column-gap-2 justify-content-evenly">
//                     <button
//                       onClick={handleSubmitDetails}
//                       class="btn bg-light-subtle text-success border w-50 py-3"
//                     >
//                       Submit
//                     </button>
//                     <button
//                       onClick={handleReset}
//                       class="btn bg-light-subtle text-danger border w-50"
//                     >
//                       {" "}
//                       Reset{" "}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//               <div className="card">
//                 <div className="card-body">
//                   <div className="row g-3">
//                     {/* Full Name with Title */}
//                     <div className="form-icon-container  position-relative">
//                       <div className="row ">
//                         {/* <div className="col-sm-4 col-md-3">
//                           <SelectBoxWithSeach
//                             id="site"
//                             label="Select Site "
//                             options={options}
//                             value={plot?.site || 0}
//                             onChange={handleChange}
//                             required={true}
//                           />
//                         </div>
//                         <div className="col-sm-4 col-md-3">
//                           <SelectBoxWithSeach
//                             id="Block"
//                             label="Select Block"
//                             options={ddlBlockData}
//                             value={plot?.Block || 0}
//                             onChange={handleChange}
//                           />
//                         </div>
//                         <div className="col-sm-4 col-md-3">
//                           <InputBox
//                             id="propertyNumber"
//                             type="text"
//                             placeholder="Property number"
//                             label="Property No."
//                             onChange={handleChange}
//                             value={plot?.propertyNumber}
//                           />
//                         </div>

//                         <div className="col-sm-4 col-md-3">
//                           <div className="d-flex column-gap-2 justify-content-evenly">
//                             <button
//                               onClick={handleSubmitDetails}
//                               class="btn bg-light-subtle text-success border w-50 py-3"
//                             >
//                               Submit
//                             </button>
//                             <button
//                               onClick={handleReset}
//                               class="btn bg-light-subtle text-danger border w-50"
//                             >
//                               {" "}
//                               Reset{" "}
//                             </button>
//                           </div>
//                         </div> */}
//                         {/* <div className="col-sm-12 ">
//                           <div
//                             class="table-responsive"
//                           >
//                             <table className="table">
//                               <thead className="thead-light">
//                                 <tr>
//                                   <th style={{ width: '5%', textAlign: 'left' }}>Sr. No.</th>
//                                   <th style={{ width: '20%' }}>Plot</th>
//                                   <th style={{ width: '30%' }}>Charge Detail</th>
//                                   <th style={{ width: '20%' }}>Cost</th>
//                                   <th style={{ width: '20%' }}>Hold Detail</th>
//                                   <th style={{ width: '5%', textAlign: 'right' }}>Remaining Days</th>
//                                 </tr>
//                               </thead>
//                               <tbody>
//                                 {response?.HoldPlotList?.length > 0 ?
//                                   response?.HoldPlotList.map((plot, index) => (
//                                     <tr key={index}>
//                                       <td className=" fs-8" style={{ textAlign: 'left' }}>{index + 1}.</td>
//                                       <td>
//                                         <span className=" d-block"><strong className=" fw-bolder">{plot?.PlotNo}</strong></span>
//                                         <span className=" d-block"><strong>Dimension: </strong>{plot?.PlotSize}</span>
//                                         <span className=" d-block"><strong>Area: </strong>{plot?.Area}SQFT</span>
//                                         <span className=" d-block"><strong>Rate: </strong>{plot?.RatePerSQFT} Per SQFT.</span>
//                                       </td>
//                                       <td>
//                                         <span className=" d-block"><strong>PLC: </strong>--</span>
//                                         <span className=" d-block"><strong>Other Charges: </strong>--</span>
//                                       </td>
//                                       <td>
//                                         <span className=" d-block"><strong>Base Cost: </strong><span className=" text-success">{convertToINRFormat(plot?.PlotBaseCost)}</span></span>
//                                         <span className=" d-block"><strong>PLC Charges: </strong>--</span>
//                                         <span className=" d-block"><strong>Other Charges: </strong>--</span>
//                                         <span className=" d-block"><strong>Total: </strong>{convertToINRFormat(plot?.TotalPlotCost)} </span>
//                                       </td>
//                                       <td>
//                                         <span className=" d-block"><strong>Hold Amount: </strong><span className="">{convertToINRFormat(plot?.HoldingAmount)}</span></span>
//                                         <span className=" d-block"><strong>Hold On: </strong>{plot?.HoldOn}</span>
//                                       </td>
//                                       <td>
//                                         <span className=" d-block"><strong>Remaining Days: </strong>{plot?.DaysRemaining}</span>
//                                       </td>
//                                     </tr>
//                                   )) : !loading && <tr>
//                                     <td colSpan="6" style={{ textAlign: 'center', color: 'red' }}>
//                                       No Record Found:)
//                                     </td>
//                                   </tr>
//                                 }

//                               </tbody>

//                             </table>
//                           </div>
//                         </div> */}
//                         {/* <div className="container-fluid my-4">
//                           <div className="row"> */}
//                         {/* {isFiltering && <SpinnerLoader />} */}
//                         {filteredData?.length > 0 ? (
//                           filteredData.map((plot, index) => {
//                             const baseCost = parseInt(plot?.PlotBaseCost || 0);
//                             const totalCost = parseInt(plot?.TotalPlotCost || 0);
//                             const holdAmt = parseInt(plot?.HoldingAmount || 0);
//                             return (
//                               <div
//                                 key={index}
//                                 className={`${filteredData?.length === 1 ||
//                                   ((index + 1 === filteredData?.length) &&
//                                     filteredData?.length % 2)
//                                   ? "col-md-12"
//                                   : "col-md-6"
//                                   }`}
//                               >
//                                 <motion.div
//                                   className="card modern-card shadow-sm border-0 mb-4"
//                                   initial={{ opacity: 0, y: 30 }}
//                                   animate={{ opacity: 1, y: 0 }}
//                                   transition={{
//                                     duration: 0.5,
//                                     ease: "easeOut",
//                                     delay: index * 0.05,
//                                   }}
//                                 >
//                                   {/* Header */}
//                                   <div
//                                     style={{
//                                       background: "linear-gradient(90deg, #1f2937, #111827)",
//                                     }}
//                                     className="py-2 px-3 bg-gradient bg-black card-header text-white d-flex justify-content-between align-items-center rounded-top"
//                                   >
//                                     <div>
//                                       <h5 className="mb-0 fw-bold text-white">
//                                         {plot.PlotNo}
//                                         <span className="fs-9 fw-normal text-light">({plot.Project})</span>
//                                       </h5>
//                                       <small className="text-light opacity-75">
//                                         Dimension: {plot.PlotSize} | Area: {plot.Area} Sqft
//                                       </small>
//                                     </div>
//                                     <div className="text-end">
//                                       <span className="badge rounded-pill bg-gradient bg-warning text-dark">
//                                         <strong>  Hold On: </strong>{plot?.HoldOn}
//                                       </span>
//                                       <span className="d-block text-light fw-semibold mt-1">
//                                         {plot?.DaysRemaining} Days Left
//                                       </span>
//                                     </div>
//                                   </div>

//                                   {/* Body */}
//                                   <div className="card-body row g-3">
//                                     {/* Left: Plot Info */}
//                                     <div className="col-md-6 border-end">
//                                       <h6 className="text-muted fw-bold fs-8">
//                                         <i className="bi bi-map-fill"></i> Plot Detail
//                                       </h6>
//                                       <ul className="list-unstyled small fs-9">
//                                         <li className="d-block">
//                                           <strong>Rate: </strong>
//                                           {plot?.RatePerSQFT} Per SQFT
//                                         </li>
//                                         <li className="d-block">
//                                           <strong>Hold Amount: </strong>
//                                           {convertToINRFormat(holdAmt)}
//                                         </li>
//                                       </ul>
//                                     </div>
//                                     {/* Right: Cost Info */}
//                                     <div className="col-md-6">
//                                       <h6 className="text-muted fw-bold mb-2 fs-8">
//                                         <SiPlotly className="" /> Cost Detail
//                                       </h6>
//                                       <ul className="list-unstyled small fs-9">
//                                         <li className="d-flex justify-content-between py-1">
//                                           <span>Base Cost:</span>
//                                           <strong className="text-success">
//                                             {convertToINRFormat(baseCost)}
//                                           </strong>
//                                         </li>
//                                         <li className="d-flex justify-content-between py-1">
//                                           <span>PLC Charges:</span>
//                                           <strong>--</strong>
//                                         </li>
//                                         <li className="d-flex justify-content-between py-1">
//                                           <span>Other Charges:</span>
//                                           <strong>--</strong>
//                                         </li>
//                                         <li className="d-flex justify-content-between py-1 border-top fw-bold">
//                                           <span>Total:</span>
//                                           <span>{convertToINRFormat(totalCost)}</span>
//                                         </li>
//                                       </ul>
//                                     </div>
//                                   </div>
//                                 </motion.div>
//                               </div>
//                             );
//                           })
//                         ) : (
//                           !loading && (
//                             <p className="text-center text-danger fs-7">
//                               No Record Found :)
//                             </p>
//                           )
//                         )}
//                       </div>
//                     </div>

//                     {/* </div>
//                     </div> */}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         {(loading || ddlProjectLoading) && <Loader />}
//       </div>
//     </>
//   );
// };

// export default MyHoldPlotLists;


import React, { useEffect, useMemo, useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import { motion, AnimatePresence } from "framer-motion";
import useApiRequest from "../../../../../Hooks/apiReq";
import { useGetDropDownDataOFPLOT } from "../../../../../Hooks/PlotDRop";
import Tooltip from "../../../componets/ToolTip/ToolTip";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { BsInfoCircle } from "react-icons/bs";
import { Pagination } from "../../../componets/Pagination/Pagination";
import Loader from "../../../../../CommonComponets/Loader";
import { convertToINRFormat } from "../../../../../Utils/INRConvert";
import SelectBoxWithSeach from "../../../../../Shared/SelectBoxWithSearch";

const MyHoldPlotLists = () => {
  //-----------All states and function on onChange---------------
  const [lastFilters, setLastFilters] = useState(null);
  const [filteredData, setFilteredData] = useState([]);
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const [currentPage, setCurrentPage] = useState(1);
  const [openToolTip, setOpenToolTip] = useState("");
  const [sitesData, setSitesData] = useState([]);
  const [plot, setPlot] = useState({
    site: "",
    propertyNumber: "",
    available: false,
    booked: false,
    sold: false,
    hold: false,
    Block: "",
  });
  const { dropData: ddlBlockData } = useGetDropDownDataOFPLOT("ddlBlock", plot?.site);
  // console.log("ddlBlockData", ddlBlockData);
  const handleChange = (e) => {
    setPlot((prev) => ({ ...prev, Block: "" }));
    const { id, value, checked } = e.target;
    if ((id !== "site") && id !== "propertyNumber" && id !== "Block") {
      setPlot((prev) => ({ ...prev, [id]: checked === true ? true : false }));
    }
    else {
      setPlot((prev) => ({ ...prev, [id]: value }));
    }
  };
  // console.log("plot", plot);
  //-----------dropdown data for plot finder---------------

  const { dropData: ddlProjectData, loading: ddlProjectLoading } =
    useGetDropDownDataOFPLOT("ddlProject");

  const options = ddlProjectData?.map((item) => ({
    Id: item?.Id,
    Name: item?.Name,
  }));



  // console.log(options)
  //-----------find plot api request---------------

  const { error, loading, response, sendApiRequest } = useApiRequest();
  let currentFilters;
  const handleSubmitDetails = () => {
    currentFilters = {
      site: plot.site,
      Block: plot?.Block,
      propertyNumber: plot.propertyNumber,
      status: [
        plot.available == true ? "N" : "",
        plot.booked == true ? "Y" : "",
        plot.hold == true ? "H" : "",
        plot.sold == true ? "S" : "",
      ]
        .filter(Boolean)
        .join(","),
    };
    if (!currentFilters.site) {
      toast.error("Site is required", {
        toastId: "plot"
      });
      return;
    }
    if (JSON.stringify(currentFilters) === JSON.stringify(lastFilters)) {
      toast.info("No changes in filters. Data already fetched.", {
        toastId: "plot"
      });
      return;
    }
    setCurrentPage(1);
    // If filters have changed, fetch new data
    const filterData = response?.HoldPlotList?.filter((plot) => {
      const matchesSite = currentFilters.site ? plot.Project === ddlProjectData.find(p => p.Id === currentFilters.site)?.Name : true;
      const matchesBlock = currentFilters.Block ? plot.Block === ddlBlockData.find(b => b.Id === currentFilters.Block)?.Name : true;
      const matchesPropertyNumber = currentFilters.propertyNumber ? plot.PlotNo.toLowerCase().includes(currentFilters.propertyNumber.toLowerCase()) : true;
      // return matchesSite || matchesBlock || matchesPropertyNumber;
      return matchesSite && matchesBlock && matchesPropertyNumber;
    })
    setFilteredData(filterData)

    return
    sendApiRequest(
      "POST",
      "/GetHoldPlotList",
      {
        // ProjectID: currentFilters.site,
        AutoId: loggedInUser?.AutoID,
        BlockID: "",
        strPlotNo: currentFilters.propertyNumber,
        ynBookedStatus: currentFilters.status,
        numArea: "",
        numMinArea: "",
        numMaxArea: "",
        BookingType: "",
        DeviceType: "Web",
        AppVersion: loggedInUser?.AppVersion,
        LoginToken: loggedInUser?.LoginToken,
        PlotID: ""
      },
      {
        onSuccess: (res) => {
          console.log(res);
        },
      }
    );
    setLastFilters(currentFilters);
  };
  //-----------reset data----------
  const handleReset = () => {
    setFilteredData(response?.HoldPlotList || []);
    setPlot({
      site: "",
      propertyNumber: "",
      available: false,
      booked: false,
      sold: false,
      hold: false,
    });
    setLastFilters(null); // Clear last filter state

  };
  const { previousPlots, preLength } =
    JSON.parse(sessionStorage.getItem("PreviousFilter")) || {};
  const plotsPerPage = 100;
  const indexOfLastPlot = currentPage * plotsPerPage;
  const indexOfFirstPlot = indexOfLastPlot - plotsPerPage;
  let currentPlots = [];
  currentPlots = (response || previousPlots)?.PlotList?.slice(
    indexOfFirstPlot,
    indexOfLastPlot
  );
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const [HoldPlot, setHolldPlot] = useState({});
  const handleCloseModal = (p) => {
    setHolldPlot(p);
    setOpenModal((pre) => !pre);
  };
  const handleResponce = () => {
    sessionStorage.setItem(
      "PreviousFilter",
      JSON.stringify({
        previousPlots: response || previousPlots,
        preLength: response?.PlotList?.length || preLength,
      })
    );
  };
  // ✅ New logic: Auto-load previous filters if returning from HoldPlot
  useEffect(() => {
    sendApiRequest(
      "POST",
      "/GetHoldPlotList",
      {
        ProjectID: "",
        AutoId: loggedInUser?.AutoID,
        BlockID: "",
        strPlotNo: "",
        ynBookedStatus: "",
        numArea: "",
        numMinArea: "",
        numMaxArea: "",
        BookingType: "",
        DeviceType: "Web",
        AppVersion: loggedInUser?.AppVersion,
        LoginToken: loggedInUser?.LoginToken,
      },
      {
        onSuccess: (res) => {
          console.log("res", res);
          setFilteredData(res?.Response?.HoldPlotList || []);
          console.log(res)
          currentFilters = {
            site: plot.site,
            Block: plot?.Block,
            propertyNumber: plot.propertyNumber,
            status: [
              plot.available == true ? "N" : "",
              plot.booked == true ? "Y" : "",
              plot.hold == true ? "H" : "",
              plot.sold == true ? "S" : "",
            ]
              .filter(Boolean)
              .join(","),
          };
        },
      }
    );
  }, []);
  //-----------set site data when ddlProjectData and plotsData change---------------
  useEffect(() => {
    if (ddlProjectData && response?.HoldPlotList) {
      const filteredData = response?.HoldPlotList
        .map(item => ddlProjectData.find(it => it?.Name === item?.Project))
        .filter(Boolean)
        .filter((value, index, self) =>
          index === self.findIndex(v => v.Name === value.Name)
        )
      setSitesData(filteredData)
    }
  }, [response, ddlProjectData])
  return (
    <>
      <div className="content">
        <div className="row d-flex justify-content-center">
          <div className="container-fluid">
            <div>
              <div className="h4">Hold Plot List</div>

              {/* Filters with animation */}
              <motion.div
                className="row g-3 mb-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="col-sm-4 col-md-3">
                  <SelectBoxWithSeach
                    id="site"
                    label="Select Site"
                    options={sitesData}
                    value={plot?.site || 0}
                    onChange={handleChange}
                    required={true}
                  />
                </div>
                <div className="col-sm-4 col-md-3">
                  <SelectBoxWithSeach
                    id="Block"
                    label="Select Block"
                    options={ddlBlockData}
                    value={plot?.Block || 0}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-sm-4 col-md-3">
                  <InputBox
                    id="propertyNumber"
                    type="text"
                    placeholder="Property number"
                    label="Property No."
                    onChange={handleChange}
                    value={plot?.propertyNumber}
                  />
                </div>

                <div className="col-sm-4 col-md-3">
                  <div className="d-flex column-gap-2 justify-content-evenly">
                    <button
                      onClick={handleSubmitDetails}
                      className="btn bg-light-subtle text-success border w-50 py-3"
                    >
                      Submit
                    </button>
                    <button
                      onClick={handleReset}
                      className="btn bg-light-subtle text-danger border w-50"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Table */}
              <motion.div
                className="card"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table">
                      <thead className="thead-light">
                        <tr>
                          <th style={{ width: "5%", textAlign: "left" }}>Sr. No.</th>
                          <th style={{ width: "20%" }}>Plot</th>
                          <th style={{ width: "30%" }}>Charge Detail</th>
                          <th style={{ width: "20%" }}>Cost</th>
                          <th style={{ width: "20%" }}>Hold Detail</th>
                          <th style={{ width: "5%", textAlign: "right" }}>
                            Remaining Days
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <AnimatePresence>
                          {filteredData?.length > 0 ? (
                            filteredData.map((plot, index) => (
                              <motion.tr
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                              >
                                <td style={{ textAlign: "left" }}>{index + 1}.</td>
                                <td>
                                  <span className="d-block">
                                    <strong className="fw-bolder">{plot?.PlotNo}</strong>
                                  </span>
                                  <span className="d-block">
                                    <strong>Dimension: </strong>
                                    {plot?.PlotSize}
                                  </span>
                                  <span className="d-block">
                                    <strong>Area: </strong>
                                    {plot?.Area} SQFT
                                  </span>
                                  <span className="d-block">
                                    <strong>Rate: </strong>
                                    {plot?.RatePerSQFT} Per SQFT.
                                  </span>
                                </td>
                                <td>
                                  <span className="d-block">
                                    <strong>PLC: </strong>--
                                  </span>
                                  <span className="d-block">
                                    <strong>Other Charges: </strong>--
                                  </span>
                                </td>
                                <td>
                                  <span className="d-block">
                                    <strong>Base Cost: </strong>
                                    <span className="text-success">
                                      {convertToINRFormat(plot?.PlotBaseCost)}
                                    </span>
                                  </span>
                                  <span className="d-block">
                                    <strong>PLC Charges: </strong>--
                                  </span>
                                  <span className="d-block">
                                    <strong>Other Charges: </strong>--
                                  </span>
                                  <span className="d-block">
                                    <strong>Total: </strong>
                                    {convertToINRFormat(plot?.TotalPlotCost)}
                                  </span>
                                </td>
                                <td>
                                  <span className="d-block">
                                    <strong>Hold Amount: </strong>
                                    {convertToINRFormat(plot?.HoldingAmount)}
                                  </span>
                                  <span className="d-block">
                                    <strong>Hold On: </strong>
                                    {plot?.HoldOn}
                                  </span>
                                </td>
                                <td>
                                  <span className="d-block">
                                    <strong>Remaining Days: </strong>
                                    {plot?.DaysRemaining}
                                  </span>
                                </td>
                              </motion.tr>
                            ))
                          ) : (
                            !loading && (
                              <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4 }}
                              >
                                <td colSpan="6" style={{ textAlign: "center", color: "red" }}>
                                  No Record Found 🙂
                                </td>
                              </motion.tr>
                            )
                          )}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {(loading || ddlProjectLoading) && <Loader />}
      </div>










    </>
  );
};

export default MyHoldPlotLists;
