// import React, { useEffect, useState } from "react";
// import TitleSection from "../../../../Shared/TitleSection/TitleSection";
// import useApiRequest from "../../../../Hooks/apiReq";
// import Loader from "../../../../CommonComponets/Loader";
// import { convertToINRFormat } from "../../../../Utils/INRConvert";
// import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
// import { Link } from "react-router-dom";

// const BusinessCard = ({ sponsor }) => (
//     <div className="card border-0 shadow-sm mb-3 rounded-3">
//         <div className="card-body d-flex align-items-center">
//             {/* Avatar */}
//             <div className="me-3">
//                 {sponsor.ProfileImage ? (
//                     <PreviewImage
//                         imgwithUrl={sponsor.ProfileImage}
//                         style={{
//                             width: "60px",
//                             height: "60px",
//                             "border-radius": "50%",
//                         }}
//                     />
//                 ) : (
//                     <div
//                         className="rounded-circle d-flex align-items-center justify-content-center border border-2 text-muted"
//                         style={{ width: "60px", height: "60px", fontSize: "11px" }}
//                     >
//                         No Image
//                     </div>
//                 )}
//             </div>
//             {/* Details */}
//             <div className="flex-grow-1">
//                 <h6 className="mb-1 fw-bold text-dark">
//                     <span className="fs-8"> {sponsor.AssociateName}</span>{" "}
//                     {/* <span className="text-primary small fs-9">#{sponsor.AssociateCode}</span> */}
//                     <span className="text-primary small fs-9">
//                         <span
//                         // to={`/customers/customer-details`}
//                         // state={{ customerId: sponsor?.AssociateId }}
//                         >
//                             #{sponsor?.AssociateCode}
//                         </span>
//                     </span>
//                 </h6>
//                 <small className="text-muted">
//                     <strong>Rank</strong>:{" "}
//                     <span className="badge bg-dark text-white fs-9">{sponsor.Level}</span>
//                 </small>
//             </div>
//             {/* Stats Right Side */}
//             <div className="text-end">
//                 <div className="fw-bold text-success fs-8">
//                     Total:{" "}
//                     {convertToINRFormat(
//                         parseInt(sponsor.SelfBusiness) +
//                         parseInt(sponsor.TeamBusiness) +
//                         parseInt(Number(sponsor?.VirtualBusiness ?? 0))
//                     )}
//                 </div>
//                 <div className="small fs-8">
//                     <strong>Self</strong>:{" "}
//                     {convertToINRFormat(
//                         parseInt(Number(sponsor?.SelfBusiness) + Number(sponsor?.VirtualBusiness))
//                     )}{" "}
//                     (<strong>Receipt</strong>: {convertToINRFormat(parseInt(sponsor.SelfBusiness))} {Number(sponsor?.VirtualBusiness ?? 0) > 0 && ("||" + " ")}

//                     {Number(sponsor?.VirtualBusiness ?? 0) > 0 && <strong>VPS</strong> + ":"}{""}
//                     {Number(sponsor?.VirtualBusiness ?? 0) > 0 && convertToINRFormat(parseInt(Number(sponsor?.VirtualBusiness ?? 0)))})
//                 </div>
//                 <div className="small text-primary fs-8">
//                     Team: {convertToINRFormat(parseInt(sponsor.TeamBusiness))}
//                 </div>
//             </div>
//         </div>
//     </div>
// );

// const MyBusiness = () => {
//     const { error, loading, recallRequest, response: MyBisinessRes, sendApiRequest } = useApiRequest();
//     const [response, setResponse] = useState(null);
//     const getAssoBussiness = async () => {
//         try {
//             const getLoggedInUser = JSON.parse(
//                 sessionStorage.getItem("loggedInUser")
//             );
//             if (getLoggedInUser) {
//                 const data = {
//                     AutoId: getLoggedInUser.AutoID,
//                     LoginToken: getLoggedInUser.LoginToken,
//                     AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
//                     DeviceType: "Web",
//                 };
//                 sendApiRequest("POST", "/GetAssociateBussiness", data, {
//                     onSuccess: (res) => {
//                         console.log(res);
//                         setResponse(res?.Response)
//                     }
//                 })
//             }
//         } catch (error) {
//             toast.error("Something went wrong");
//             console.log(error);
//         } finally {

//         }
//     };
//     useEffect(() => {
//         getAssoBussiness();
//     }, []);
//     return (
//         <>
//             <div className="content">
//                 <div className="row g-2 mb-4 px-4">
//                     <div className="col-auto">
//                         <TitleSection text={"My Business"} />
//                     </div>
//                 </div>
//                 <div className="container-fluid py-4">
//                     {response && (
//                         <>
//                             {/* Profile Section */}
//                             <div className="card shadow-lg border-0 mb-4 rounded-3 bg-light">
//                                 <div className="card-body d-flex align-items-center ">
//                                     {/* <img
//                                         src={response.ProfileImage}
//                                         className="rounded-circle border border-3 border-secondary me-3"
//                                         alt="profile"
//                                         width="90"
//                                         height="90"
//                                     /> */}
//                                     <PreviewImage
//                                         imgwithUrl={response.ProfileImage}
//                                     />
//                                     <div className="flex-grow-1 ms-2">
//                                         <h4 className="fw-bold mb-1 text-dark">
//                                             {response.AssociateName}{" "}
//                                             <span className="text-primary small fs-8">
//                                                 {response.AssociateCode}
//                                             </span>
//                                         </h4>
//                                         <p className="mb-1 text-muted">
//                                             Current Rank:{" "}
//                                             <span className="badge bg-dark text-white">
//                                                 {response.Level}
//                                             </span>
//                                         </p>
//                                         <div className="row">
//                                             <div className="col-md-4">
//                                                 <span className="fw-bold text-success">
//                                                     Total:{" "}
//                                                     {convertToINRFormat(
//                                                         parseInt(response.SelfBusiness) +
//                                                         parseInt(response.TeamBusiness) +
//                                                         parseInt(Number(response?.VirtualBusiness ?? 0))
//                                                     )}
//                                                 </span>
//                                             </div>
//                                             <div className="col-md-4">
//                                                 <strong> Self</strong>:{" "}
//                                                 {convertToINRFormat(
//                                                     parseInt(Number(response.SelfBusiness) + Number(response?.VirtualBusiness))
//                                                 )}{" "}
//                                                 <span className="text-muted">
//                                                     (<strong>Receipt</strong>: {convertToINRFormat(parseInt(response.SelfBusiness))}
//                                                     {Number(response?.VirtualBusiness ?? 0) > 0 && <strong>VPS</strong>}:{Number(response?.VirtualBusiness ?? 0) > 0 && convertToINRFormat(parseInt(Number(response?.VirtualBusiness ?? 0)))})
//                                                 </span>
//                                             </div>
//                                             <div className="col-md-4 text-primary">
//                                                 Team: {convertToINRFormat(parseInt(response.TeamBusiness))}
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                             {/* Team Business Cards */}
//                             {response.AssoMyBusinessTeamData &&
//                                 response.AssoMyBusinessTeamData.map((it, idx) => (
//                                     <BusinessCard sponsor={it} key={idx} />
//                                 ))}
//                         </>
//                     )}
//                     {!response && !loading && (
//                         <div className="text-center fs-4">No Record Found 🙂</div>
//                     )}
//                 </div>
//             </div>
//             {loading && <Loader />}
//         </>
//     );
// };

// export default MyBusiness;

import React, { useEffect, useState } from "react";
import TitleSection from "../../../../Shared/TitleSection/TitleSection";
import useApiRequest from "../../../../Hooks/apiReq";
import Loader from "../../../../CommonComponets/Loader";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";

const BusinessCard = ({ sponsor }) => (
    <div className="card border-0 border-bottom border-dark border-2  mb-3 rounded-3">
        <div className="card-body">
            {/* Avatar */}
            <div className="d-flex  align-items-center justify-content-between flex-wrap">
                <div className="d-flex  align-items-center">
                    {sponsor.ProfileImage ? (
                        <PreviewImage
                            imgwithUrl={sponsor.ProfileImage}
                            style={{
                                width: "60px",
                                height: "60px",
                                "border-radius": "50%",
                            }}
                        />
                    ) : (
                        <div
                            className="rounded-circle d-flex align-items-center justify-content-center border border-2 text-muted"
                            style={{ width: "60px", height: "60px", fontSize: "11px" }}
                        >
                            No Image
                        </div>
                    )}
                    <div className=" d-flex flex-column ms-2 ">
                        <div className="mb-1 fw-bold headingColor">
                            <span className="fs-8"> {sponsor.AssociateName}</span>{" "}
                            {/* <span className="text-primary small fs-9">#{sponsor.AssociateCode}</span> */}
                            <span className="text-primary badge bg-primary-subtle small fs-9">
                                <span
                                // to={`/customers/customer-details`}
                                // state={{ customerId: sponsor?.AssociateId }}

                                >
                                    #{sponsor?.AssociateCode}
                                </span>
                            </span>
                        </div>
                        <small className="textColor">
                            <strong>Rank</strong>:{" "}
                            <span className="badge bg-dark text-white fs-9">{sponsor.Level}</span>
                        </small>
                    </div>
                </div>
                {/* Details */}
                {/* Stats Right Side */}
                <div className="  ">
                    <div className="fw-bold badge bg-success-subtle text-success fs-9">
                        Total:{" "}
                        {convertToINRFormat(
                            parseInt(sponsor.SelfBusiness) +
                            parseInt(sponsor.TeamBusiness) +
                            parseInt(Number(sponsor?.VirtualBusiness ?? 0))
                        )}
                    </div>
                    <div style={{ marginLeft: "5px" }} className="small badge bg-primary-subtle text-primary fs-9  ">
                        Team: {convertToINRFormat(parseInt(sponsor.TeamBusiness))}
                    </div>

                    <div className="small fs-8">
                        <strong>Self</strong>:{" "}
                        {convertToINRFormat(
                            parseInt(
                                Number(sponsor?.SelfBusiness) + Number(sponsor?.VirtualBusiness)
                            )
                        )}{" "}
                        (<strong>Receipt</strong>:{" "}
                        {convertToINRFormat(parseInt(sponsor.SelfBusiness))}{" "}
                        {Number(sponsor?.VirtualBusiness ?? 0) > 0 && "||" + " "}
                        {Number(sponsor?.VirtualBusiness ?? 0) > 0 &&
                            <strong>VPS</strong> + ":"}
                        {""}
                        {Number(sponsor?.VirtualBusiness ?? 0) > 0 &&
                            convertToINRFormat(parseInt(Number(sponsor?.VirtualBusiness ?? 0)))}
                        )
                    </div>

                </div>
            </div>
        </div>
    </div>
);







const MyBusiness = () => {
    const {
        error,
        loading,
        recallRequest,
        response: MyBisinessRes,
        sendApiRequest,
    } = useApiRequest();
    const [response, setResponse] = useState(null);
    const getAssoBussiness = async () => {
        try {
            const getLoggedInUser = JSON.parse(
                sessionStorage.getItem("loggedInUser")
            );
            if (getLoggedInUser) {
                const data = {
                    AutoId: getLoggedInUser.AutoID,
                    LoginToken: getLoggedInUser.LoginToken,
                    AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))
                        ?.AppVersion,
                    DeviceType: "Web",
                };
                sendApiRequest("POST", "/GetAssociateBussiness", data, {
                    onSuccess: (res) => {
                        setResponse(res?.Response);
                    },
                });
            }
        } catch (error) {
            toast.error("Something went wrong");
            console.log(error);
        } finally {
        }
    };
    useEffect(() => {
        getAssoBussiness();
    }, []);
    return (
        <>
            <div className="content">
                <div className="row g-2 mb-4 px-4">
                    <div className="col-auto">
                        <TitleSection text={"My Business"} />
                    </div>
                </div>
                <div className="container-fluid py-4 px-0">
                    {response && (
                        <>
                            {/* Profile Section */}
                            <div className="card shadow-md p-2 border-0 bg-white  border-start border-end border-success border-3 mb-4 rounded-3 ">
                                <div className="card-body   ">
                                    <div className="row">
                                        <div className="col-md-6 col-12">
                                            <div className="d-flex gap-1">
                                                <PreviewImage imgwithUrl={response.ProfileImage} />
                                                <div className=" d-flex flex-column column-gap-1">
                                                    <span>  {response.AssociateName}{" "}</span>
                                                    <span className="">
                                                        <strong className="text-primary badge bg-primary-subtle small fs-9">#{response.AssociateCode}</strong>
                                                    </span>
                                                    <span>
                                                        Current Rank:{" "}
                                                        <strong className="badge bg-dark text-white">{response.Level}</strong>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 col-12 text-sm-end  mt-1">
                                            <span className="fw-bold badge bg-success-subtle text-success">
                                                Total:{" "}
                                                {convertToINRFormat(
                                                    parseInt(response.SelfBusiness) +
                                                    parseInt(response.TeamBusiness) +
                                                    parseInt(Number(response?.VirtualBusiness ?? 0))
                                                )}
                                            </span>
                                            <span className=" fs-9 badge bg-primary-subtle text-primary me-2">
                                                Team:{" "}
                                                {convertToINRFormat(parseInt(response.TeamBusiness))}
                                            </span>
                                            <div className="">
                                                <span className="text-muted text-color">
                                                    <strong> Self</strong>:{" "}
                                                    {convertToINRFormat(
                                                        parseInt(
                                                            Number(response.SelfBusiness) +
                                                            Number(response?.VirtualBusiness)
                                                        )
                                                    )}
                                                    (<strong>Receipt</strong>:{" "}
                                                    {convertToINRFormat(parseInt(response.SelfBusiness))}
                                                    &nbsp;,
                                                    {Number(response?.VirtualBusiness ?? 0) > 0 && (
                                                        <strong>VPS</strong>
                                                    )}
                                                    :
                                                    {Number(response?.VirtualBusiness ?? 0) > 0 &&
                                                        convertToINRFormat(
                                                            parseInt(Number(response?.VirtualBusiness ?? 0))
                                                        )}
                                                    )
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Team Business Cards */}
                            {response.AssoMyBusinessTeamData &&
                                response.AssoMyBusinessTeamData.map((it, idx) => (
                                    <div className="mt-2 mt-md-0">
                                        <BusinessCard sponsor={it} key={idx} />
                                    </div>
                                ))}
                        </>
                    )}
                    {!response && !loading && (
                        <div className="text-center fs-4">No Record Found 🙂</div>
                    )}
                </div>
            </div>
            {loading && <Loader />}
        </>
    );
};

export default MyBusiness;
