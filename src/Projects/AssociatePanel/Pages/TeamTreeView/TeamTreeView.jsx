// import React, { useContext, useEffect, useState } from "react";
// // import { userContext } from "../../Store/UserContext";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import ApiEncryptDecrypt from "../../../../Utils/Encryption";
// import axiosInstance from "../../../../Utils/axiosInstance";
// import Loader from "../../../../CommonComponets/Loader";
// import useApiRequest from "../../../../Hooks/apiReq";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// const Key = import.meta.env.VITE_Encryption_Decryption_Key;
// import { HiOutlineArrowLeftOnRectangle } from "react-icons/hi2";
// import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
// const TeamTeeeView = () => {
//     const [levelStack, setLevelStack] = useState([]);
//     const isUserLogging = JSON.parse(sessionStorage.getItem("loggedInUser"))
//     const [assoCodeStack, setAssoCodeStack] = useState([
//         { assoCode: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AssociateCode || "", assoName: JSON.parse(sessionStorage.getItem("loggedInUser"))?.DisplayName || "" },
//     ]);
//     const [currentTree, setCurrentTree] = useState([]);
//     const [expandedTreeData, setExpandedTreeData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const navigate = useNavigate();
//     const {
//         loading: apiLoading,
//         response: treeViewResponse,
//         sendApiRequest,
//     } = useApiRequest();
//     const getAssoTeam = async () => {
//         try {
//             setLoading(true);
//             const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
//             if (isUserLogging && user) {
//                 const data = {
//                     AssoId: user.AutoID,
//                     LoginToken: user.LoginToken,
//                     AppVersion: user.AppVersion,
//                     DeviceType: "Web",
//                     loggedinAssoPkID: user.AutoID,
//                 };
//                 const encryptedData = await ApiEncryptDecrypt.encryptString(Key, JSON.stringify(data));
//                 const result = await axiosInstance.post("/GetTeamTreeView", { Body: encryptedData });
//                 const decrypted = await ApiEncryptDecrypt.decryptString(Key, result.data.body);
//                 const obj = JSON.parse(decrypted);
//                 if ([1, 2, 3].includes(obj.Status) && !obj.Response) toast.error(obj.Message);
//                 if (obj.Status === 3) navigate("/login");
//                 if (obj.Status === 0) {
//                     setCurrentTree(obj.Response?.LevelTeamViewData || []);
//                     setLevelStack([]);
//                     setAssoCodeStack([{ assoCode: user.AssociateCode, assoName: user?.DisplayName }]);
//                 }
//             }
//         } catch (err) {
//             toast.error("Something went wrong");
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleViewDetails = (id, assoCode, assoName) => {
//         // console.log(assoName)
//         const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
//         const cached = expandedTreeData[id];
//         if (cached?.data) {
//             setLevelStack((prev) => [...prev, currentTree]);
//             setAssoCodeStack((prev) => [...prev, { assoCode: assoCode, assoName: assoName }]);
//             setCurrentTree(cached.data);
//         } else {
//             sendApiRequest("POST", "/GetTeamTreeView", {
//                 AssoId: id,
//                 loggedinAssoPkID: user?.AutoID,
//                 DeviceType: "Web",
//                 AppVersion: user.AppVersion,
//                 LoginToken: user?.LoginToken,
//             }, "", true);
//         }
//     };

//     useEffect(() => {
//         getAssoTeam();
//     }, []);
//     useEffect(() => {
//         if (treeViewResponse && treeViewResponse?.LevelTeamViewData?.length) {
//             const parentID = treeViewResponse.LevelTeamViewData[0]?.assoAutoID;
//             const parentCode = treeViewResponse.LevelTeamViewData[0]?.strAssociateCode;
//             const parentName = treeViewResponse.LevelTeamViewData[0]?.assoName;
//             setExpandedTreeData((prev) => ({
//                 ...prev,
//                 [parentID]: {
//                     loading: false,
//                     data: treeViewResponse.LevelTeamViewData,
//                 },
//             }));
//             setLevelStack((prev) => [...prev, currentTree]);
//             setAssoCodeStack((prev) => [...prev, { assoCode: parentCode, assoName: parentName }]);
//             setCurrentTree(treeViewResponse.LevelTeamViewData);
//         }
//     }, [treeViewResponse]);
//     const handlePop = () => {
//         setLevelStack((prev) => {
//             const updated = [...prev];
//             const last = updated.pop();
//             // console.log(last)
//             if (last) setCurrentTree(last);
//             else getAssoTeam();
//             return updated;
//         });
//         setAssoCodeStack((prev) => prev.slice(0, -1));
//     };
//     const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
//     // console.log("assoCodeStack", assoCodeStack)
//     return (
//         <>
//             <main class="main" id="top">
//                 <div className="content">
//                     <div class="row">
//                         <div class="col-lg-12">
//                             <div className="mb-4 text-center">
//                                 <h4>
//                                     Stronger together, growing forever!
//                                     <br />
//                                     <b className="text-success">Hi {loggedInUser?.DisplayName}, Visualize, empower your team effortlessly.</b>
//                                 </h4>
//                                 {assoCodeStack.length > 1 &&
//                                     <div className="d-flex gap-3 align-items-center justify-content-center  mt-3">
//                                         <HiOutlineArrowLeftOnRectangle className="" onClick={handlePop} size={30} />
//                                         <small className="fs-8">

//                                             <div className="d-inline-flex align-items-start">
//                                                 [
//                                                 <div className="d-inline-flex flex-wrap">
//                                                     {assoCodeStack?.map((item, idx) => (
//                                                         <div key={idx} className=" d-flex align-items-center" >
//                                                             <div className="d-inline-block text-start mx-2">
//                                                                 <span className="d-block m-0 p-0">{item.assoCode}</span>
//                                                                 <span className="d-block  m-0 p-0" style={{ fontSize: "12px" }}>{item.assoName}</span>
//                                                             </div>
//                                                             {idx !== assoCodeStack.length - 1 && "→"}
//                                                         </div>
//                                                     ))}
//                                                 </div>
//                                                 ]
//                                             </div>
//                                             {/* [{assoCodeStack?.map(item => `${item.assoCode}/${item.assoName}`).join(" → ")}] */}
//                                         </small>
//                                     </div>
//                                 }
//                             </div>
//                             {currentTree?.length > 0 && (
//                                 <div className="card shadow-sm mb-5">
//                                     <div className="card-body">
//                                         <div className="tree-main">
//                                             <div className="tree-view">
//                                                 <div className="profile-tree">
//                                                     <PreviewImage style={{ width: "150px", borderRadius: "50%", height: "150px" }} imgwithUrl={currentTree[0].Imageicon} />

//                                                     <span>
//                                                         {currentTree[0].assoName}
//                                                         <small>
//                                                             Rank: {currentTree[0].Level} | ID: {currentTree[0].strAssociateCode}
//                                                         </small>
//                                                     </span>
//                                                     <table
//                                                         className="tree-bz-details-header tree-bz-details2">
//                                                         <tbody>
//                                                             <tr>
//                                                                 <th>S.B</th>
//                                                                 <th>T.B</th>
//                                                                 {/* <th>T.C</th> */}
//                                                                 <th>Total</th>
//                                                             </tr>
//                                                             <tr>
//                                                                 <td>{convertToINRFormat(currentTree[0].SelfBusiness)}</td>
//                                                                 <td>{convertToINRFormat(currentTree[0].TotalBusiness - currentTree[0].SelfBusiness)}</td>
//                                                                 {/* <td>{convertToINRFormat(currentTree[0].TeamCount)}</td> */}
//                                                                 <td>{convertToINRFormat(currentTree[0].TotalBusiness)}</td>
//                                                             </tr>
//                                                         </tbody>
//                                                     </table>
//                                                 </div>
//                                                 <div className="tree">
//                                                     <ul>
//                                                         {currentTree.slice(1).map((member, index) => (
//                                                             <li key={index}>
//                                                                 <div style={member.TeamCount > 0 ? {
//                                                                     border: "dashed 1px #3ee720",
//                                                                 } : { border: "dashed 1px #c7c7c7" }} className="tree-team-count">{member.TeamCount}</div>
//                                                                 <div
//                                                                     className="tree-img"
//                                                                     style={member.TeamCount > 0 ? {
//                                                                         backgroundImage: `url(${member?.Imageicon})`,
//                                                                         backgroundSize: "cover",
//                                                                         cursor: "pointer"
//                                                                     } : {
//                                                                         backgroundImage: `url(${member?.Imageicon})`,
//                                                                         backgroundSize: "cover",
//                                                                     }}
//                                                                     onClick={() =>
//                                                                         member.TeamCount > 0 &&
//                                                                         handleViewDetails(member.assoAutoID, member.strAssociateCode, member?.assoName)
//                                                                     }
//                                                                 ></div>
//                                                                 {/* <PreviewImage className="tree-img" imgwithUrl={member?.Imageicon} /> */}
//                                                                 <div className="rank">
//                                                                     <span>
//                                                                         {member.assoName}
//                                                                         <small className="mx-1" style={member.TeamCount > 0 ? {
//                                                                             cursor: "pointer"
//                                                                         } : { color: "#2e2e2e" }} onClick={() =>
//                                                                             member.TeamCount > 0 &&
//                                                                             handleViewDetails(member.assoAutoID, member.strAssociateCode, member?.assoName)
//                                                                         }>{member.strAssociateCode}</small>
//                                                                         <i>{member.Level}</i>
//                                                                     </span>
//                                                                     <table className={`${member.TeamCount > 0 ? "tree-bz-details" : "tree-bz-details1"}`}
//                                                                     >
//                                                                         <tbody>
//                                                                             <tr>
//                                                                                 <th>S.B</th>
//                                                                                 <th>T.B</th>
//                                                                                 <th>Total</th>
//                                                                             </tr>
//                                                                             <tr>
//                                                                                 <td>{convertToINRFormat(member.SelfBusiness)}</td>
//                                                                                 <td>{convertToINRFormat(member.TotalBusiness - member.SelfBusiness)}</td>
//                                                                                 <td>{convertToINRFormat(member.TotalBusiness)}</td>
//                                                                             </tr>
//                                                                         </tbody>
//                                                                     </table>
//                                                                 </div>
//                                                             </li>
//                                                         ))}
//                                                         {currentTree.length === 1 && (
//                                                             <div className="text-center mt-3">
//                                                                 <p className="fs-5 text-danger">No Record Found :)</p>
//                                                                 <button className="btn btn-primary" onClick={getAssoTeam}>
//                                                                     Refresh
//                                                                 </button>
//                                                             </div>
//                                                         )}
//                                                     </ul>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </main>
//             {(loading || apiLoading) && <Loader />}
//         </>
//     );
// };
// export default TeamTeeeView;

import React, { useContext, useEffect, useState } from "react";
// import { userContext } from "../../Store/UserContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ApiEncryptDecrypt from "../../../../Utils/Encryption";
import axiosInstance from "../../../../Utils/axiosInstance";
import Loader from "../../../../CommonComponets/Loader";
import useApiRequest from "../../../../Hooks/apiReq";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
const Key = import.meta.env.VITE_Encryption_Decryption_Key;
import { HiOutlineArrowLeftOnRectangle } from "react-icons/hi2";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
const TeamTeeeView = () => {
    const [levelStack, setLevelStack] = useState([]);
    const isUserLogging = JSON.parse(sessionStorage.getItem("loggedInUser"))
    const [assoCodeStack, setAssoCodeStack] = useState([
        { assoCode: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AssociateCode || "", assoName: JSON.parse(sessionStorage.getItem("loggedInUser"))?.DisplayName || "" },
    ]);
    const [currentTree, setCurrentTree] = useState([]);
    const [expandedTreeData, setExpandedTreeData] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const {
        loading: apiLoading,
        response: treeViewResponse,
        sendApiRequest,
    } = useApiRequest();
    const getAssoTeam = async () => {
        try {
            setLoading(true);
            const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
            if (isUserLogging && user) {
                const data = {
                    AssoId: user.AutoID,
                    LoginToken: user.LoginToken,
                    AppVersion: user.AppVersion,
                    DeviceType: "Web",
                    loggedinAssoPkID: user.AutoID,
                };
                const encryptedData = await ApiEncryptDecrypt.encryptString(Key, JSON.stringify(data));
                const result = await axiosInstance.post("/GetTeamTreeView", { Body: encryptedData });
                const decrypted = await ApiEncryptDecrypt.decryptString(Key, result.data.body);
                const obj = JSON.parse(decrypted);
                if ([1, 2, 3].includes(obj.Status) && !obj.Response) toast.error(obj.Message);
                if (obj.Status === 3) navigate("/login");
                if (obj.Status === 0) {
                    setCurrentTree(obj.Response?.LevelTeamViewData || []);
                    setLevelStack([]);
                    setAssoCodeStack([{ assoCode: user.AssociateCode, assoName: user?.DisplayName }]);
                }
            }
        } catch (err) {
            toast.error("Something went wrong");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = (id, assoCode, assoName) => {
        // console.log(assoName)
        const user = JSON.parse(sessionStorage.getItem("loggedInUser"));
        const cached = expandedTreeData[id];
        if (cached?.data) {
            setLevelStack((prev) => [...prev, currentTree]);
            setAssoCodeStack((prev) => [...prev, { assoCode: assoCode, assoName: assoName }]);
            setCurrentTree(cached.data);
        } else {
            sendApiRequest("POST", "/GetTeamTreeView", {
                AssoId: id,
                loggedinAssoPkID: user?.AutoID,
                DeviceType: "Web",
                AppVersion: user.AppVersion,
                LoginToken: user?.LoginToken,
            }, "", true);
        }
    };

    useEffect(() => {
        getAssoTeam();
    }, []);
    useEffect(() => {
        if (treeViewResponse && treeViewResponse?.LevelTeamViewData?.length) {
            const parentID = treeViewResponse.LevelTeamViewData[0]?.assoAutoID;
            const parentCode = treeViewResponse.LevelTeamViewData[0]?.strAssociateCode;
            const parentName = treeViewResponse.LevelTeamViewData[0]?.assoName;
            setExpandedTreeData((prev) => ({
                ...prev,
                [parentID]: {
                    loading: false,
                    data: treeViewResponse.LevelTeamViewData,
                },
            }));
            setLevelStack((prev) => [...prev, currentTree]);
            setAssoCodeStack((prev) => [...prev, { assoCode: parentCode, assoName: parentName }]);
            setCurrentTree(treeViewResponse.LevelTeamViewData);
        }
    }, [treeViewResponse]);
    const handlePop = () => {
        setLevelStack((prev) => {
            const updated = [...prev];
            const last = updated.pop();
            // console.log(last)
            if (last) setCurrentTree(last);
            else getAssoTeam();
            return updated;
        });
        setAssoCodeStack((prev) => prev.slice(0, -1));
    };
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    // console.log("assoCodeStack", assoCodeStack)
    return (
        <>
            <main class="main" id="top">
                <div className="content">
                    <div class="row">
                        <div class="col-lg-12">
                            <div className="mb-4 text-center">
                                <h4>
                                    Stronger together, growing forever!
                                    <br />
                                    <b className="text-success">Hi {loggedInUser?.DisplayName}, Visualize, empower your team effortlessly.</b>
                                </h4>
                                {assoCodeStack.length > 1 &&
                                    <div className="d-flex gap-3 align-items-center justify-content-center  mt-3">
                                        <HiOutlineArrowLeftOnRectangle className="" onClick={handlePop} size={30} />
                                        <small className="fs-8">

                                            <div className="d-inline-flex align-items-start">
                                                [
                                                <div className="d-inline-flex flex-wrap">
                                                    {assoCodeStack?.map((item, idx) => (
                                                        <div key={idx} className=" d-flex align-items-center" >
                                                            <div className="d-inline-block text-start mx-2">
                                                                <span className="d-block m-0 p-0">{item.assoCode}</span>
                                                                <span className="d-block  m-0 p-0" style={{ fontSize: "12px" }}>{item.assoName}</span>
                                                            </div>
                                                            {idx !== assoCodeStack.length - 1 && "→"}
                                                        </div>
                                                    ))}
                                                </div>
                                                ]
                                            </div>
                                            {/* [{assoCodeStack?.map(item => `${item.assoCode}/${item.assoName}`).join(" → ")}] */}
                                        </small>
                                    </div>
                                }
                            </div>
                            {currentTree?.length > 0 && (
                                <div className="card shadow-sm mb-5">
                                    <div className="card-body">
                                        <div className="tree-main">
                                            <div className="tree-view">
                                                <div className="profile-tree">
                                                    <PreviewImage style={{ width: "150px", borderRadius: "50%", height: "150px" }} imgwithUrl={currentTree[0].Imageicon} />

                                                    <span className="headingColor">
                                                        {currentTree[0].assoName}
                                                        <small>
                                                            Rank: {currentTree[0].Level} | ID: {currentTree[0].strAssociateCode}
                                                        </small>
                                                    </span>
                                                    <table
                                                        className="tree-bz-details-header tree-bz-details2">
                                                        <tbody>
                                                            <tr>
                                                                <th>S.B</th>
                                                                <th>T.B</th>
                                                                {/* <th>T.C</th> */}
                                                                <th>Total</th>
                                                            </tr>
                                                            <tr>
                                                                <td className="text-color">{convertToINRFormat(currentTree[0].SelfBusiness)}</td>
                                                                <td className="text-color">{convertToINRFormat(currentTree[0].TotalBusiness - currentTree[0].SelfBusiness)}</td>
                                                                {/* <td>{convertToINRFormat(currentTree[0].TeamCount)}</td> */}
                                                                <td className="text-color">{convertToINRFormat(currentTree[0].TotalBusiness)}</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <div className="tree">
                                                    <ul>
                                                        {currentTree.slice(1).map((member, index) => (
                                                            <li key={index}>
                                                                <div style={member.TeamCount > 0 ? {
                                                                    border: "dashed 1px #3ee720",
                                                                } : { border: "dashed 1px #c7c7c7" }} className="tree-team-count text-dark">{member.TeamCount}</div>
                                                                <div
                                                                    className="tree-img"
                                                                    style={member.TeamCount > 0 ? {
                                                                        backgroundImage: `url(${member?.Imageicon})`,
                                                                        backgroundSize: "cover",
                                                                        cursor: "pointer"
                                                                    } : {
                                                                        backgroundImage: `url(${member?.Imageicon})`,
                                                                        backgroundSize: "cover",
                                                                    }}
                                                                    onClick={() =>
                                                                        member.TeamCount > 0 &&
                                                                        handleViewDetails(member.assoAutoID, member.strAssociateCode, member?.assoName)
                                                                    }
                                                                ></div>
                                                                {/* <PreviewImage className="tree-img" imgwithUrl={member?.Imageicon} /> */}
                                                                <div className="rank">
                                                                    <span className="headingColor">
                                                                        {member.assoName}
                                                                        <small className="mx-1" style={member.TeamCount > 0 ? {
                                                                            cursor: "pointer"
                                                                        } : { color: "#2e2e2e" }} onClick={() =>
                                                                            member.TeamCount > 0 &&
                                                                            handleViewDetails(member.assoAutoID, member.strAssociateCode, member?.assoName)
                                                                        }>{member.strAssociateCode}</small>
                                                                        <i>{member.Level}</i>
                                                                    </span>
                                                                    <table className={`${member.TeamCount > 0 ? "tree-bz-details" : "tree-bz-details1"}`}
                                                                    >
                                                                        <tbody>
                                                                            <tr>
                                                                                <th>S.B</th>
                                                                                <th>T.B</th>
                                                                                <th>Total</th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td>{convertToINRFormat(member.SelfBusiness)}</td>
                                                                                <td>{convertToINRFormat(member.TotalBusiness - member.SelfBusiness)}</td>
                                                                                <td>{convertToINRFormat(member.TotalBusiness)}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </li>
                                                        ))}
                                                        {currentTree.length === 1 && (
                                                            <div className="text-center mt-3">
                                                                <p className="fs-5 text-danger">No Record Found :)</p>
                                                                <button className="btn btn-primary" onClick={getAssoTeam}>
                                                                    Refresh
                                                                </button>
                                                            </div>
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            {(loading || apiLoading) && <Loader />}
        </>
    );
};
export default TeamTeeeView;

