
// import React, { useRef, useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { BsPeopleFill } from "react-icons/bs";
// import { Link } from "react-router-dom";
// import useWindowWidth from "../../../../../../Hooks/useWindow";
// import { convertToINRFormat } from "../../../../../../Utils/INRConvert";
// import "./SponsorDirect.css";

// const SponsorDirect = ({ rootdata, childdata, handleClick, renderRecursiveTable, expandedData, depth = 1 }) => {
//   const width = useWindowWidth();

//   return (
//     <div className="sponsor-tree themeColor position-relative">
//       {rootdata && <RootCard rootdata={rootdata} />}
//       {childdata && childdata.length > 1 ? (
//         <ChildList
//           childdata={childdata}
//           expandedData={expandedData}
//           handleClick={handleClick}
//           renderRecursiveTable={renderRecursiveTable}
//           depth={depth}
//           width={width}
//         />
//       ) : (
//         <p className="text-center text-danger my-3">No Team Record Found 🙂</p>
//       )}
//     </div>
//   );
// };

// export default SponsorDirect;

// /* ----- Sub components ----- */

// const RootCard = ({ rootdata }) => {
//   const rootRef = useRef(null);
//   const [rootPos, setRootPos] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     if (rootRef.current) {
//       const rect = rootRef.current.getBoundingClientRect();
//       setRootPos({ x: rect.left + rect.width / 2, y: rect.bottom });
//     }
//   }, [rootRef.current]);
//   return (
//     <motion.div
//       ref={rootRef}
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.35 }}
//       className="root-card  border-bottom-0    position-relative mb-2"
//     >
//       <div className="list-group-item  d-flex flex-wrap justify-content-between align-items-center root-content">
//         <div className="root-left">
//           <h6 className="mb-1 fw-bold headingColor">
//             {rootdata.assoName} <span className="muted">#{rootdata.strAssociateCode}</span>
//           </h6>
//           <div className="rank-badge">
//             <small>Rank</small> <span className="badge bg-dark ms-1">{rootdata.Level}</span>
//           </div>
//         </div>

//         <div className="root-stats d-flex gap-3 align-items-center">
//           <div className="stat">
//             <small className="stat-label">Self</small>
//             <div className="stat-value">{convertToINRFormat(rootdata?.SelfBusiness)}</div>
//           </div>
//           <div className="stat">
//             <small className="stat-label">Team</small>
//             <div className="stat-value">{convertToINRFormat(rootdata?.TotalBusiness - rootdata?.SelfBusiness)}</div>
//           </div>
//           <div className="stat">
//             <small className="stat-label">Total</small>
//             <div className="stat-value">{convertToINRFormat(rootdata?.TotalBusiness)}</div>
//           </div>
//           <div className="team-count d-flex align-items-center">
//             <BsPeopleFill className={rootdata?.TeamCount === 0 ? "text-danger" : "text-success"} />
//             <span className={rootdata?.TeamCount === 0 ? "text-danger ms-1" : "text-success ms-1"}>{rootdata?.TeamCount}</span>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const ChildList = ({ childdata, expandedData, handleClick, renderRecursiveTable, depth, width }) => {
//   const containerRef = useRef(null);
//   const [lines, setLines] = useState([]);
//   useEffect(() => {
//     if (!containerRef.current) return;
//     const newLines = [];
//     const parent = containerRef.current.previousSibling; // root-card
//     const parentRect = parent?.getBoundingClientRect();

//     childdata.slice(1).forEach((child, index) => {
//       const childEl = containerRef.current.children[index];
//       if (childEl && parentRect) {
//         const childRect = childEl.getBoundingClientRect();
//         newLines.push({
//           x1: parentRect.left + parentRect.width / 2,
//           y1: parentRect.bottom,
//           x2: childRect.left + 20, // small offset for left padding
//           y2: childRect.top + 10 // center of child-item
//         });
//       }
//     });
//     setLines(newLines);
//   }, [childdata]);

//   return (
//     <div className="position-relative" style={{ marginLeft: "10px" }}>
//       <svg className="position-absolute w-100 h-100" style={{ top: 0, left: 0, pointerEvents: "none" }}>
//         {lines.map((line, idx) => (
//           <line
//             key={idx}
//             x1={line.x1}
//             y1={line.y1}
//             x2={line.x2}
//             y2={line.y2}
//             stroke="rgba(0,0,0,0.1)"
//             strokeWidth="2"
//           />
//         ))}
//       </svg>
//       <ul ref={containerRef} className="list-group child-list position-relative">
//         {childdata.slice(1).map((it) => {
//           const expanded = expandedData[it?.assoAutoID]?.visible;
//           const hasTeam = it.TeamCount > 0;
//           return (
//             <motion.li
//               key={it?.assoAutoID}
//               initial={{ opacity: 0, y: 6 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.22 }}
//               className="list-group-item d-flex flex-wrap justify-content-between align-items-center child-item"
//               style={{ paddingRight: 0 }}
//             >
//               <div className={`child-left ${width > 1080 ? "w-25" : "w-100"}`}>
//                 <div className="name-line">
//                   <span className="fw-semibold textColor">{it.assoName} </span>
//                   <strong
//                     style={{ cursor: hasTeam ? "pointer" : "default" }}
//                     onClick={() => hasTeam && handleClick(it.assoAutoID)}
//                     className="code"
//                   >
//                     {hasTeam ? <Link className="link-like">{it.strAssociateCode}</Link> : <span className="muted">{it.strAssociateCode}</span>}
//                   </strong>
//                 </div>
//                 <small className="d-block fs-9">
//                   <strong>Rank:</strong> <span className="badge bg-dark ms-1">{it.Level}</span>
//                 </small>
//               </div>

//               <div className={`child-mid textColor fs-9 ${width > 1080 ? "w-50" : "w-100"}`}>
//                 <strong>Business:</strong> {convertToINRFormat(it.TotalBusiness)} (
//                 <strong>SB:</strong> {convertToINRFormat(it.SelfBusiness)}, <strong>TB:</strong> {convertToINRFormat(it.TotalBusiness - it.SelfBusiness)})
//               </div>

//               <div className="child-right">
//                 <span className={`badge team-badge ${!hasTeam ? "no-team" : "has-team"}`}>
//                   <BsPeopleFill className="me-1" /> {it.TeamCount}
//                 </span>
//               </div>

//               <AnimatePresence>
//                 {expanded && expandedData[it.assoAutoID]?.data && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     transition={{ duration: 0.28 }}
//                     className="ms-md-1 me-0 ps-md-1 pe-0 mt-2 w-100 nested-wrapper"
//                     style={{
//                       marginRight: "0",
//                       paddingRight: "0"
//                     }}
//                   >
//                     {renderRecursiveTable("", expandedData[it.assoAutoID]?.data, depth + 1)}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.li>
//           );
//         })}
//       </ul>
//     </div >
//   );
// };



import { convertToINRFormat } from "../../../../../../Utils/INRConvert";
import { BsPeopleFill, BsChevronDown, BsChevronUp } from "react-icons/bs";
import { Link } from "react-router-dom";
import useWindowWidth from "../../../../../../Hooks/useWindow";

// --- Component Definition ---

const SponsorDirect = ({
  rootdata,
  childdata,
  handleClick,
  renderRecursiveTable,
  expandedData,
  depth,
}) => {
  const width = useWindowWidth();

  // Helper to determine if the child list (excluding the root) has items

  const hasChildList = childdata && childdata.length > 1;

  // --- Utility Components for Clarity ---

  // Displays a single metric with a label
  const MetricItem = ({ label, value }) => (
    <div className="d-flex flex-column align-items-center align-items-md-start">
      <small className="text-color fw-normal text-uppercase" style={{ fontSize: '0.7rem', }}>
        {label}
      </small>
      <div className="fw-bold " style={{ fontSize: '1rem', color: "var(--themeColor)" }}>
        {convertToINRFormat(value)}
      </div>
    </div>
  );

  // Displays the Team Count with icon and color
  const TeamCountBadge = ({ count }) => {
    const isZero = count === 0;
    const textColor = isZero ? "text-danger" : "text-success";

    return (
      <div className="d-flex align-items-center gap-1">
        <BsPeopleFill className={textColor} />
        <span className={`fw-bolder ${textColor}`}>{count}</span>
      </div>
    );
  };

  // --- Root Item Card (No Major Change - It was already a decent card) ---

  const RootItemCard = () => (
    <div style={{ boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px" }} className=" p-2  mb-5 rounded-3  bg-white">
      <div className="card-body p-4 d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center">
        {/* Left Section: Name and Level */}
        <div className=" d-flex align-items-start   mb-md-0">
          <span
            className={` me-1 p-1 rounded-circle  bg-secondary text-white  opacity-25`}
            style={{
              minWidth: '24px',
              minHeight: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s',
            }}
            title={"Collapse Team"}
          >
            <BsChevronDown size={12} />
          </span>
          <div className="mb-3 mb-lg-0">
            <h4 className="mb-1 fw-bolder headingColor">
              {rootdata.assoName}
            </h4>
            <span className="badge bg-primary text-white rounded-pill ms-0 me-2 py-2 px-3">
              ID: {rootdata.strAssociateCode}
            </span>
            <span className="badge bg-secondary-subtle text-secondary rounded-pill py-2 px-3">
              Level {rootdata.Level}
            </span>
          </div>
        </div>

        {/* Right Section: Business & Team Count Metrics */}
        <div className="d-flex flex-wrap gap-4 gap-xl-5 mt-2 mt-md-0 text-sm">
          <MetricItem label="Self Business" value={rootdata?.SelfBusiness} />
          <MetricItem
            label="Team Business"
            value={rootdata?.TotalBusiness - rootdata?.SelfBusiness}
          />
          <MetricItem label="Total Business" value={rootdata?.TotalBusiness} />
          <div className="d-flex flex-column align-items-center justify-content-center">
            <small className="text-color fw-normal text-uppercase" style={{ fontSize: '0.7rem' }}>Team Count</small>
            <TeamCountBadge count={rootdata?.TeamCount} />
          </div>
        </div>
      </div>
    </div>
  );

  // --- Child Item List (Major Professional Redesign) ---

  const ChildItem = ({ item }) => {
    const expanded = expandedData[item?.assoAutoID]?.visible;
    const canExpand = item?.TeamCount > 0;

    // Toggle button/icon: Positioned clearly at the start
    const ToggleButton = () => (
      <span
        className={` me-3 p-1 rounded-circle ${canExpand ? 'cursor-pointer text-white bg-success' : 'bg-secondary text-white  opacity-25'}`}
        onClick={() => canExpand && handleClick(item.assoAutoID)}
        style={{
          minWidth: '24px',
          minHeight: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background-color 0.2s',
        }}
        title={canExpand ? (expanded ? "Collapse Team" : "Expand Team") : "No Team"}
      >
        {canExpand ? expanded ? <BsChevronUp size={12} /> : <BsChevronDown size={12} /> : <BsChevronUp size={12} />}
      </span>
    );
    // Business summary formatting
    const totalBusiness = convertToINRFormat(item.TotalBusiness);
    const selfBusiness = convertToINRFormat(item.SelfBusiness);
    const teamBusiness = convertToINRFormat(item.TotalBusiness - item.SelfBusiness);
    // Conditional border color for active/expanded state
    const activeBorderStyle = {
      // 5px thick, success (green) border on active/expanded
      borderLeft: expanded ? '5px solid var(--bs-success)' : `5px solid #f8f9fa`, // Light grey when inactive
      transition: 'border-left 0.3s',
      scrollbarWidth: "thin",
      minWidth: "300px"
    };
    return (
      <li
        key={item?.assoAutoID}
        // Professional Card Styling: bg-white, larger shadow, rounded, generous padding
        className={width <= 768 ? `list-group-item bg-white overflow-x-scroll   rounded-0 mb-1 ps-sm-1 ps-1 border-0 shadow-sm` : `list-group-item bg-white overflow-x-scroll w-100    rounded-0 mb-1 p-3 pe-0 border-0 shadow-sm`}
        style={width <= 768 ? activeBorderStyle : { scrollbarWidth: "none" }}
      >
        <div className="d-flex  flex-column flex-md-row justify-content-between align-items-start align-items-md-center w-100">
          {/* 1. Left Section: Icon, Name & ID */}
          <div className={`d-flex align-items-start   mb-md-0 ${width > 1080 ? "w-25" : "w-100"}`}>
            {<ToggleButton />}
            <div className='flex-grow-1'>
              <div className={canExpand ? "fw-semibold text-success" : "fw-semibold "} style={{ fontSize: '0.95rem', color: "var(--themeColor)" }}>
                {item?.assoName}
              </div>
              <span style={{ color: "var(--themeColor)" }} className=' badge  bg-primary-subtle fw-normal ms-1'>
                #{item.strAssociateCode}
              </span>
              <small className="text-dark badge  bg-secondary-subtle " style={{ fontSize: '0.75rem' }}>
                Rank: {rootdata.Level}
              </small>
            </div>
          </div>
          {/* 2. Right Section: Business & Team Count */}
          <div className={`d-flex flex-wrap align-items-center justify-content-sm-start justify-content-center column-gap-4 ${width > 1080 ? "w-50 " : "w-100 mt-2"}`}>
            {/* Total Business */}
            <div className=" " style={{ fontSize: '0.85rem' }}>
              <strong className='text-color'>Total Business:</strong>
              <span className="text-success fw-bold ms-1">{totalBusiness}</span>
              <span className="headingColor">    (<strong className='text-color'> SB:</strong> {selfBusiness}, <strong className='text-color'>TB:</strong> {teamBusiness})</span>
            </div>
            {/* Split Business */}
            <div className="text-color" style={{ fontSize: '0.8rem' }}></div>
            {/* Team Count (pushed to the right) */}
          </div>
          <div className={`d-flex flex-wrap align-items-center justify-content-sm-start justify-content-center gap-4 ${width > 1080 ? "w-25" : "w-100 mt-2"}`}>
            <span className="">
              <TeamCountBadge count={item.TeamCount} />
            </span>
          </div>
        </div>
        {/* Recursive List Area */}
        {
          expanded && expandedData[item.assoAutoID]?.data && (
            // Added more padding and a slight background to the nested area for visual distinction
            <div className="mt-3 w-100 ps-3 pt-0 pb-0 pe-0 rounded-2 rounded-end-0 rounded-bottom-0 bg-light-subtle border-top">
              {renderRecursiveTable(
                "",
                expandedData[item.assoAutoID]?.data,
                depth + 1
              )}
            </div>
          )
        }
      </li >
    );
  };

  // --- Main Render ---

  return (
    <div className="sponsor-direct-container p-0">
      {/* 1. Root Item */}
      {rootdata && <RootItemCard />}

      {/* 2. Child List / Recursive Section */}
      {hasChildList ? (
        <div className="list-group-flush">
          <ul className="list-group">
            {childdata.slice(1).map((it) => (
              <ChildItem key={it?.assoAutoID} item={it} />
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-center text-muted p-4 border rounded-3 bg-light">
          No Direct Team Members Found 🙂
        </p>
      )}
    </div>
  );
};

export default SponsorDirect;
