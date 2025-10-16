import React, { useEffect } from 'react'
import NoUploaded from '../../../../../assets/img/no-images.jpg';
import AadharSec from './KycSectionComponets/AadharSec';
import PanSec from './KycSectionComponets/PanSec';
import NomineeSec from './KycSectionComponets/NomineeSec';
import BankSec from './KycSectionComponets/BankSec';
import GstSec from './KycSectionComponets/GstSec';
import ReraSec from './KycSectionComponets/ReraSec';
import { fetchKycDetails } from '../../../../../Redux/Slices/kycSlice';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../../../../CommonComponets/Loader';
const KYCSection = () => {
    const dispatch = useDispatch();
    const { kycDetails, loading } = useSelector((state) => state.kyc);

    const FetchKYCDetails = () => {
        dispatch(fetchKycDetails());
    }
    useEffect(() => {
        FetchKYCDetails()
    }, []);
    console.log(kycDetails)
    const getStatusInfo = (status) => {
        switch (status) {
            case 'A':
                return 'Approved'
            case 'P':
                return 'Pending'
            case 'R':
                return 'Rejected'
            default:
                return 'Not Uploaded'
        }
    };

    const sections = [
        {
            title: 'Aadhar Info',
            documentNumber: kycDetails?.AdharNo,
            status: getStatusInfo(kycDetails?.AadharKYCstatus),
            remark: kycDetails?.AadharRemark,
            backImage:
                [kycDetails?.AdharFrontFile ? kycDetails?.AdharFrontFile : NoUploaded, kycDetails?.AdharBackFile ? kycDetails?.AdharBackFile : NoUploaded],
            imageKey: 'aadhar',
        },
        {
            title: 'Pan Info',
            value: kycDetails?.PanNo,
            statusInfo: getStatusInfo(kycDetails?.PanKYCstatus),
            remark: kycDetails?.PanRemark,
            images: kycDetails?.PanFile ? kycDetails?.PanFile : "",
            imageKey: 'pan',
        },
        {
            title: 'Bank Info',
            value: null,
            statusInfo: getStatusInfo(kycDetails?.BankKYCstatus),
            remark: kycDetails?.BankRemark,
            images: kycDetails?.BankFile ? kycDetails?.BankFile : "",
            imageKey: 'bank',
            infoList: [
                { label: 'Account Type', value: kycDetails?.AccountType },
                { label: 'Account Holder Name', value: kycDetails?.AccountHolderName },
                { label: 'Account No', value: kycDetails?.AccountNo },
                { label: 'IFSC code', value: kycDetails?.IFSCcode },
                { label: 'Bank Name', value: kycDetails?.BankName },
                { label: 'File Type', value: kycDetails?.BankFileType },
            ],
        },
        {
            title: 'Nominee Info',
            value: null,
            statusInfo: getStatusInfo(kycDetails?.NomineeKYCstatus),
            remark: kycDetails?.NomineeRemark,
            images: kycDetails?.NomineeFile
                ? kycDetails?.NomineeFile.split(',').filter(Boolean)
                : [],
            imageKey: 'nominee',
            infoList: [
                { label: 'Nominee', value: kycDetails?.NomineeName },
                { label: 'Age', value: kycDetails?.NomineeAge },
                { label: 'Relation', value: kycDetails?.Relation },
            ],
        },
        {
            title: 'GST Info',
            statusInfo: getStatusInfo(kycDetails?.GSTKYCstatus),
            images: kycDetails?.GSTFile ? kycDetails?.GSTFile : NoUploaded,
            remark: kycDetails?.GSTRemark,
            infoList: [{ label: 'GST No', value: kycDetails?.GstNo }]
        },
        {
            title: 'RERA Info',
            statusInfo: getStatusInfo(kycDetails?.RERAKYCstatus),
            images: kycDetails?.RERACertificate ? kycDetails?.RERACertificate : NoUploaded,
            remark: kycDetails?.RERARemark,
            infoList: [{ label: 'RERA Number', value: kycDetails?.RERANo }]
        },

    ];

    return (
        <>
            <div class="" id="MyKYC" role="tabpanel" aria-labelledby="contact-tab">
                <div class="d-flex justify-content-between">
                    <div>
                        <h5 class="mb-4">My Personal KYC Details</h5>
                    </div>
                </div>
                <div class="row">
                    <AadharSec {...sections[0]}
                        FetchKYCDetails={FetchKYCDetails} />
                    <PanSec panData={{
                        panNumber: sections[1]?.value,
                        fileUrl: sections[1]?.images, // or some image url
                        remarks: sections[1]?.remark,
                        status: sections[1]?.statusInfo,// or "Pending", "Approved"
                        title: sections[1]?.title

                    }} FetchKYCDetails={FetchKYCDetails} />
                    <BankSec
                        data={sections[2]}
                        FetchKYCDetails={FetchKYCDetails}
                    />
                    <NomineeSec
                        data={sections[3]}
                        FetchKYCDetails={FetchKYCDetails}
                    />
                    <GstSec
                        data={sections[4]}
                        FetchKYCDetails={FetchKYCDetails}

                    />
                    <ReraSec
                        data={sections[5]}
                        FetchKYCDetails={FetchKYCDetails}
                    />
                    <div class="col-xxl-6 col-md-6 mb-3">
                        <div class="progress-project-box">
                            <div class={`list-box ${kycDetails?.IsAdharPanLinked === "Y" ? "title-line-success" : "title-line-danger"}  title-line-info2`}>
                                <div class="header-top">
                                    <h6 class="fs-7">Is Aadhar & Pan Linked</h6>
                                    <span class={`badge ${kycDetails?.IsAdharPanLinked === "Y" ? "text-bg-success" : " text-bg-danger"}`}>{kycDetails?.IsAdharPanLinked == "Y" ? "Linked" : "Not Linked"}</span>
                                </div>
                                <div class="project-body">
                                    <div class="common-f-start">
                                        <div class="row">
                                            <div class="col-sm-12">
                                                <div class="bank-info">
                                                    <ul>
                                                        <li>
                                                            <strong>Aadhar Number : </strong> {kycDetails?.AdharNo}
                                                        </li>
                                                        <li>
                                                            <strong>PanNo : </strong> {kycDetails?.PanNo}
                                                        </li>

                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loading && <Loader />}
        </>
    )
}

export default KYCSection
// import React from 'react';
// import aadharImg from '../../../../../assets/img/aadhar.png';
// import panImg from '../../../../../assets/img/pen.png';
// import bankImg from '../../../../../assets/img/bank.png';
// import nomineeImg from '../../../../../assets/img/nominee.png';
// import gstImg from '../../../../../assets/img/gst.png';
// import reraImg from '../../../../../assets/img/rera.png';

// const imageMap = {
//     aadhar: aadharImg,
//     pan: panImg,
//     bank: bankImg,
//     nominee: nomineeImg,
//     gst: gstImg,
//     rera: reraImg,
// };

// const sections = [
//     {
//         title: 'Aadhar Number',
//         status: 'Approved',
//         statusClass: 'success',
//         value: '123412341234',
//         images: ['aadhar', 'aadhar'],
//         infoTitle: 'Aadhar Info',
//     },
//     {
//         title: 'Pan Number',
//         status: 'Padding',
//         statusClass: 'info',
//         value: '123412341234',
//         images: ['pan'],
//         infoTitle: 'Pan Info',
//     },
//     {
//         title: 'Bank Info',
//         status: 'Rejected',
//         statusClass: 'warning',
//         value: null,
//         images: ['bank'],
//         infoList: [
//             { label: 'Account Type', value: 'Saving' },
//             { label: 'Account Holder Name', value: 'Mr. Compan' },
//             { label: 'Account No', value: '123412341234' },
//             { label: 'IFSC code', value: 'SBIN0000200' },
//             { label: 'Bank Name', value: 'State Bank of India' },
//             { label: 'File Type', value: 'Cheque File' },
//         ],
//     },
//     {
//         title: 'Nominee Info',
//         status: 'Approved',
//         statusClass: 'success',
//         value: null,
//         images: ['nominee', 'nominee'],
//         infoList: [
//             { label: 'Nominee', value: 'ABCD' },
//             { label: 'Age', value: '23' },
//             { label: 'Relation', value: 'Father' },
//         ],
//     },
//     {
//         title: 'GST No.',
//         status: 'Padding',
//         statusClass: 'info',
//         value: '09AAGCR0608G1ZJ',
//         images: ['gst'],
//         infoTitle: 'GST Info',
//     },
//     {
//         title: 'RERA Number',
//         status: 'Rejected',
//         statusClass: 'warning',
//         value: 'ABCD12345EF',
//         images: ['rera'],
//         infoTitle: 'RERA Info',
//     },
//     {
//         title: 'Is Aadhar & Pan Linked',
//         status: 'Approved',
//         statusClass: 'success',
//         link: true,
//     },
// ];

// const KYCSection = () => {
//     return (
//         <div className="" id="MyKYC" role="tabpanel" aria-labelledby="contact-tab">
//             <div className="d-flex justify-content-between mb-4">
//                 <h5>My Personal KYC Details</h5>
//             </div>
//             <div className="row">
//                 {sections.map((section, index) => (
//                     <div key={index} className="col-xxl-6 col-md-6 mb-3">
//                         <div className="progress-project-box">
//                             <div className={`list-box title-line-${section.statusClass}`}>
//                                 <div className="header-top">
//                                     <span className={`badge text-bg-${section.statusClass}`}>{section.status}</span>
//                                     {section.title && (
//                                         <p className="mb-0 c-o-light">
//                                             <strong>{section.title}:</strong> {section.value}
//                                         </p>
//                                     )}
//                                 </div>
//                                 <div className="project-body">
//                                     <div className="common-f-start">
//                                         {section.images && section.images.length > 1 ? (
//                                             <div className="row">
//                                                 <div className="col-sm-4">
//                                                     <div className="row">
//                                                         {section.images.map((imgKey, i) => (
//                                                             <div key={i} className="col-lg-6 text-center">
//                                                                 <img className="img-fluid" src={imageMap[imgKey]} alt="" />
//                                                                 <a href="#" className="badge badge-ttpl badge-ttpl-info mt-2">
//                                                                     <span className="fas fa-upload me-2"></span>Upload
//                                                                 </a>
//                                                             </div>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-sm-8">
//                                                     {section.infoTitle && <h6 className="fs-7 mt-5">{section.infoTitle}</h6>}
//                                                     {section.infoList && (
//                                                         <ul className="nominee-info">
//                                                             {section.infoList.map((item, idx) => (
//                                                                 <li key={idx}>
//                                                                     <strong>{item.label} : </strong> {item.value}
//                                                                 </li>
//                                                             ))}
//                                                         </ul>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         ) : section.images && section.images.length === 1 ? (
//                                             <>
//                                                 <div className="upload-images text-center">
//                                                     <img className="img-fluid" src={imageMap[section.images[0]]} alt="" />
//                                                     <a href="#" className="badge badge-ttpl badge-ttpl-info mt-2">
//                                                         <span className="fas fa-upload me-2"></span>Upload
//                                                     </a>
//                                                 </div>
//                                                 {section.infoTitle && (
//                                                     <div className="bank-info mt-5">
//                                                         <h6 className="fs-7">{section.infoTitle}</h6>
//                                                     </div>
//                                                 )}
//                                             </>
//                                         ) : (
//                                             section.link && (
//                                                 <div>
//                                                     <h6 className="fs-7">
//                                                         <a href="#">Is Aadhar & Pan Linked</a>
//                                                     </h6>
//                                                 </div>
//                                             )
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default KYCSection;
