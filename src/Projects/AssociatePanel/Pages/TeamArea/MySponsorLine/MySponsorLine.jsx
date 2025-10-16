
// import React, { useEffect, useState } from "react";
// import SponsorDeirect from "./SponsorDeirect/SponsorDeirect";
// import useApiRequest from "../../../../../Hooks/apiReq";
// import Loader from "../../../../../CommonComponets/Loader";
// import "./MySponsorLine.css";
// import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
// import InputBox from "../../../../../Shared/InputBox";

// const MySponsorLine = () => {
//   const MAX_DEPTH = 30;
//   const [expandedData, setExpandedData] = useState({});
//   const [val, setVal] = useState("");
//   const [responsedata, setResponsedata] = useState();
//   const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//   const { loading, response, sendApiRequest: SendApiRequiest } = useApiRequest();
//   const { loading: loadingChild, response: responseChild, sendApiRequest: SendApiRequiestChild } = useApiRequest();
//   useEffect(() => {
//     fetchSponsorLine();
//   }, []);

//   const fetchSponsorLine = () => {
//     SendApiRequiest("POST", "/GetSponsorLine", {
//       AssoId: loggedInUser?.AutoID,
//       loggedinAssoPkID: loggedInUser?.AutoID,
//       DeviceType: "Web",
//       AppVersion: loggedInUser?.AppVersion,
//       LoginToken: loggedInUser?.LoginToken,
//     });
//   };
//   useEffect(() => {
//     setResponsedata(response);
//   }, [response]);

//   const handleSearch = (val) => {
//     if (val.trim()) {
//       const filterdata = response?.LevelTeamViewData?.filter((item) =>
//         item?.strAssociateCode?.toLowerCase().includes(val.toLowerCase())
//       );
//       setResponsedata({ LevelTeamViewData: filterdata });
//     } else {
//       setResponsedata({ LevelTeamViewData: response?.LevelTeamViewData })
//     }
//   };

//   const handleClick = (associateCode, depth = 1) => {
//     setExpandedData((prev) => {
//       const existing = prev[associateCode];
//       if (existing?.data) {
//         return {
//           ...prev,
//           [associateCode]: { ...existing, visible: !existing.visible },
//         };
//       } else {
//         SendApiRequiestChild("POST", "/GetSponsorLine", {
//           AssoId: associateCode,
//           loggedinAssoPkID: loggedInUser?.AutoID,
//           DeviceType: "Web",
//           AppVersion: loggedInUser?.AppVersion,
//           LoginToken: loggedInUser?.LoginToken,
//         });
//         return {
//           ...prev,
//           [associateCode]: { visible: true, loading: true, data: null, depth },
//         };
//       }
//     });
//   };
//   useEffect(() => {
//     if (responseChild?.LevelTeamViewData?.length) {
//       const parentCode = responseChild.LevelTeamViewData[0]?.assoAutoID;
//       if (parentCode) {
//         setExpandedData((prev) => ({
//           ...prev,
//           [parentCode]: {
//             ...prev[parentCode],
//             loading: false,
//             data: responseChild.LevelTeamViewData,
//           },
//         }));
//       }
//     }
//   }, [responseChild]);
//   const renderRecursiveTable = (rData, childData, depth = 1) =>
//     depth < MAX_DEPTH && (
//       <SponsorDeirect
//         rootdata={rData}
//         childdata={childData}
//         handleClick={handleClick}
//         expandedData={expandedData}
//         renderRecursiveTable={renderRecursiveTable}
//         depth={depth}
//       />
//     );
//   return (
//     <div className="content my-sponsor-line">
//       <div className="row">
//         <div className="col-md-4 col-12">
//           <TitleSection text="My Sponsor Line" />
//         </div>
//         <div className="col-md-6 my-2 my-md-0">
//           <InputBox
//             id="subject"
//             type="search"
//             onChange={(e) => handleSearch(e.target.value)}
//             placeholder="Search by Associate Code..."
//             label="Search by Associate Code..."
//           />
//         </div>
//       </div>
//       <div className="card shadow-sm my-3 p-2">
//         <div className="table-responsive modern-table">
//           {renderRecursiveTable(
//             responsedata?.LevelTeamViewData?.[0],
//             responsedata?.LevelTeamViewData
//           )}
//         </div>
//       </div>
//       {(loading || loadingChild) && <Loader />}
//     </div>
//   );
// };

// export default MySponsorLine;



// MySponsorLine.jsx
import React, { useEffect, useState } from "react";
import SponsorDirect from "./SponsorDeirect/SponsorDeirect";
import useApiRequest from "../../../../../Hooks/apiReq";
import Loader from "../../../../../CommonComponets/Loader";
import "./MySponsorLine.css";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import InputBox from "../../../../../Shared/InputBox";

const MySponsorLine = () => {
  const MAX_DEPTH = 30;
  const [expandedData, setExpandedData] = useState({});
  const [responsedata, setResponsedata] = useState();
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const { loading, response, sendApiRequest: SendApiRequiest } = useApiRequest();
  const { loading: loadingChild, response: responseChild, sendApiRequest: SendApiRequiestChild } = useApiRequest();

  useEffect(() => {
    fetchSponsorLine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchSponsorLine = () => {
    SendApiRequiest("POST", "/GetSponsorLine", {
      AssoId: loggedInUser?.AutoID,
      loggedinAssoPkID: loggedInUser?.AutoID,
      DeviceType: "Web",
      AppVersion: loggedInUser?.AppVersion,
      LoginToken: loggedInUser?.LoginToken,
    });
  };

  useEffect(() => {
    setResponsedata(response);
  }, [response]);

  const handleSearch = (q) => {
    const val = (q || "").trim();
    if (val) {
      const filterdata = response?.LevelTeamViewData?.filter((item) =>
        String(item?.strAssociateCode || "").toLowerCase().includes(val.toLowerCase())
      );
      setResponsedata({ LevelTeamViewData: filterdata });
    } else {
      setResponsedata({ LevelTeamViewData: response?.LevelTeamViewData });
    }
  };

  const handleClick = (associateCode, depth = 1) => {
    setExpandedData((prev) => {
      const existing = prev[associateCode];
      if (existing?.data) {
        // just toggle visibility
        return {
          ...prev,
          [associateCode]: { ...existing, visible: !existing.visible },
        };
      } else {
        // fetch child on demand
        SendApiRequiestChild("POST", "/GetSponsorLine", {
          AssoId: associateCode,
          loggedinAssoPkID: loggedInUser?.AutoID,
          DeviceType: "Web",
          AppVersion: loggedInUser?.AppVersion,
          LoginToken: loggedInUser?.LoginToken,
        });
        return {
          ...prev,
          [associateCode]: { visible: true, loading: true, data: null, depth },
        };
      }
    });
  };

  useEffect(() => {
    if (responseChild?.LevelTeamViewData?.length) {
      const parentCode = responseChild.LevelTeamViewData[0]?.assoAutoID;
      if (parentCode) {
        setExpandedData((prev) => ({
          ...prev,
          [parentCode]: {
            ...prev[parentCode],
            loading: false,
            data: responseChild.LevelTeamViewData,
          },
        }));
      }
    }
  }, [responseChild]);

  const renderRecursiveTable = (rData, childData, depth = 1) =>
    depth < MAX_DEPTH ? (
      <SponsorDirect
        rootdata={rData}
        childdata={childData}
        handleClick={handleClick}
        expandedData={expandedData}
        renderRecursiveTable={renderRecursiveTable}
        depth={depth}
      />
    ) : null;

  return (
    <div className="content my-sponsor-line">
      <div className="row align-items-center">
        <div className="col-md-4 col-12">
          <TitleSection text="My Sponsor Line" />
        </div>
        <div className="col-md-6 my-2 my-md-0">
          <InputBox
            id="subject"
            type="search"
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search by Associate Code..."
            label="Search by Associate Code..."
          />
        </div>
      </div>

      <div className="card shadow-sm my-3 p-2 sponsor-card">
        <div className="table-responsive modern-table">
          {responsedata?.LevelTeamViewData?.length ? (
            renderRecursiveTable(
              responsedata?.LevelTeamViewData?.[0],
              responsedata?.LevelTeamViewData
            )
          ) : (!loading &&
            <div className="p-4 text-center text-muted">No Data Found</div>
          )}
        </div>
      </div>

      {(loading || loadingChild) && <Loader />}
    </div>
  );
};

export default MySponsorLine;
